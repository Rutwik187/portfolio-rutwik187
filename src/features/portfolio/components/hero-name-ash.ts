import {
  AshField,
  fitCanvas,
  random,
  readAshColors,
  watchTheme,
  type AshTone,
} from "@/lib/ash"

/** Room around the name for grains to fly in and out, in ems. */
const BLEED = 0.4
/** Spacing of the points sampled from the letters, in CSS pixels. */
const STEP = 3
const CELL = 24

type Point = { x: number; y: number }

/**
 * Runs the ash on the hero name: grains gather onto the edge that the
 * reveal mask is uncovering, and on a mouse the letters under a hole that
 * follows the pointer break into ash. Returns a cleanup function.
 *
 * The letters' shapes come from drawing the same text on a hidden canvas,
 * stretched to the width of each real line. It is close, not exact, which
 * is all a cloud of grains needs.
 */
export function startNameAsh(
  heading: HTMLHeadingElement,
  canvas: HTMLCanvasElement
) {
  const ash = new AshField(900)
  let ctx: CanvasRenderingContext2D | null = null
  let colors = readAshColors(heading)
  let fontSize = 100
  let pad = 40
  let width = 0
  let height = 0
  let points: Point[] = []
  let grid = new Map<number, Point[]>()
  let frame = 0
  let last = 0
  let destroyed = false

  const hole = { x: 0, y: 0, r: 0, target: 0, px: 0, py: 0, moved: 0 }

  const reveal = heading
    .getAnimations()
    .find(
      (animation) =>
        animation instanceof CSSAnimation &&
        animation.animationName === "name-reveal"
    )

  const layout = () => {
    const box = heading.getBoundingClientRect()
    fontSize = parseFloat(getComputedStyle(heading).fontSize) || 100
    pad = fontSize * BLEED
    width = box.width + pad * 2
    height = box.height + pad * 2
    canvas.style.left = `${-pad}px`
    canvas.style.top = `${-pad}px`
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx = fitCanvas(canvas, width, height)
    sampleLetters(box)
  }

  const sampleLetters = (box: DOMRect) => {
    const w = Math.ceil(box.width)
    const h = Math.ceil(box.height)
    const scratch = document.createElement("canvas")
    scratch.width = w
    scratch.height = h
    const sctx = scratch.getContext("2d", { willReadFrequently: true })
    if (!sctx || w === 0 || h === 0) return

    for (const line of Array.from(heading.children)) {
      const text = line.textContent ?? ""
      const range = document.createRange()
      range.selectNodeContents(line)
      const rect = range.getBoundingClientRect()
      const style = getComputedStyle(line)
      sctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      sctx.letterSpacing = style.letterSpacing
      sctx.textBaseline = "alphabetic"
      const metrics = sctx.measureText(text)
      const scaleX = metrics.width > 0 ? rect.width / metrics.width : 1
      // The range box spans the font's ascent and descent; centre on it.
      const glyphs =
        metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent
      const baseline =
        rect.top -
        box.top +
        (rect.height - glyphs) / 2 +
        metrics.fontBoundingBoxAscent
      sctx.setTransform(scaleX, 0, 0, 1, rect.left - box.left, 0)
      sctx.fillText(text, 0, baseline)
    }

    const { data } = sctx.getImageData(0, 0, w, h)
    points = []
    grid = new Map()
    for (let y = 0; y < h; y += STEP) {
      for (let x = 0; x < w; x += STEP) {
        if ((data[(y * w + x) * 4 + 3] ?? 0) < 140) continue
        const point = { x: x + pad, y: y + pad }
        points.push(point)
        const key = cellKey(point.x, point.y)
        const cell = grid.get(key)
        if (cell) cell.push(point)
        else grid.set(key, [point])
      }
    }
  }

  const tone = (): AshTone => (Math.random() < 0.68 ? 0 : 1)

  /**
   * Grains fly in to the letters at the edge being uncovered, and a few
   * sparks lift off the letters that just formed. The edge moves fast, so
   * grains fly for a short time and aim just ahead of it.
   */
  const gatherAtEdge = (progress: number) => {
    const edge = pad + (width - pad * 2) * progress
    for (let i = 0; i < 70; i++) {
      const point = points[(Math.random() * points.length) | 0]
      if (!point) continue
      const offset = point.x - edge
      if (offset > -fontSize * 0.12 && offset < fontSize * 0.55) {
        ash.gatherTo(
          point.x + random(fontSize * 0.15, fontSize * 0.7),
          point.y + random(-fontSize * 0.35, fontSize * 0.35),
          point.x,
          point.y,
          random(0.16, 0.34),
          random(1.2, 2.6),
          tone()
        )
      } else if (
        offset <= 0 &&
        offset > -fontSize * 0.5 &&
        Math.random() < 0.25
      ) {
        ash.drift(
          point.x,
          point.y,
          random(-10, 30),
          random(-50, -10),
          random(0.5, 1.1),
          random(1, 2.2),
          0
        )
      }
    }
  }

  /** The letters inside the hole shed grains away from the pointer. */
  const shedFromHole = (dt: number) => {
    if (hole.r < 3) return
    const count = Math.min(40, Math.round(hole.r * 0.9 * dt * 60))
    const near = pointsNear(hole.x, hole.y, hole.r)
    if (near.length === 0) return
    const pushX = Math.max(-1, Math.min(1, hole.moved * 0.02))
    for (let i = 0; i < count; i++) {
      const point = near[(Math.random() * near.length) | 0]
      if (!point) continue
      const dx = point.x - hole.x
      const dy = point.y - hole.y
      const distance = Math.hypot(dx, dy) || 1
      const speed = random(25, 85)
      ash.drift(
        point.x,
        point.y,
        (dx / distance) * speed + pushX * 40,
        (dy / distance) * speed - random(10, 35),
        random(0.7, 1.6),
        random(1, 2.6),
        tone()
      )
    }
  }

  const pointsNear = (x: number, y: number, r: number) => {
    const found: Point[] = []
    const r2 = r * r
    for (
      let cx = Math.floor((x - r) / CELL);
      cx <= Math.floor((x + r) / CELL);
      cx++
    ) {
      for (
        let cy = Math.floor((y - r) / CELL);
        cy <= Math.floor((y + r) / CELL);
        cy++
      ) {
        for (const point of grid.get(cx * 4096 + cy) ?? []) {
          if ((point.x - x) ** 2 + (point.y - y) ** 2 <= r2) found.push(point)
        }
      }
    }
    return found
  }

  const setHole = () => {
    heading.style.setProperty("--name-hole-x", `${hole.x - pad}px`)
    heading.style.setProperty("--name-hole-y", `${hole.y - pad}px`)
    heading.style.setProperty("--name-hole-r", `${hole.r.toFixed(1)}px`)
  }

  const tick = (now: number) => {
    frame = 0
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now

    const revealing = reveal?.playState === "running"
    if (revealing) {
      const value = parseFloat(
        getComputedStyle(heading).getPropertyValue("--name-reveal")
      )
      if (Number.isFinite(value)) gatherAtEdge(Math.min(1, value / 100))
    }

    // The hole opens with pointer speed and closes when the pointer rests.
    hole.moved *= Math.exp(-dt * 10)
    hole.target = Math.min(
      fontSize * 0.42,
      hole.moved > 1 ? fontSize * 0.16 + hole.moved * 0.5 : 0
    )
    hole.r +=
      (hole.target - hole.r) *
      (1 - Math.exp(-dt * (hole.target > hole.r ? 14 : 5)))
    if (hole.r < 0.5) hole.r = 0
    setHole()
    shedFromHole(dt)

    ash.step(dt, 18)
    if (ctx) {
      ctx.clearRect(0, 0, width, height)
      ash.draw(ctx, colors)
    }

    if (revealing || hole.r > 0 || hole.moved > 1 || ash.count > 0) {
      frame = requestAnimationFrame(tick)
    }
  }

  const wake = () => {
    if (frame || destroyed) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    const box = heading.getBoundingClientRect()
    const x = event.clientX - box.left + pad
    const y = event.clientY - box.top + pad
    if (hole.px || hole.py) hole.moved += Math.hypot(x - hole.px, y - hole.py)
    hole.px = x
    hole.py = y
    hole.x = x
    hole.y = y
    wake()
  }

  const onPointerLeave = () => {
    hole.px = 0
    hole.py = 0
  }

  // A tap on a touch screen breaks the letters there once.
  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse") return
    const box = heading.getBoundingClientRect()
    hole.x = event.clientX - box.left + pad
    hole.y = event.clientY - box.top + pad
    hole.moved = 60
    wake()
  }

  document.fonts.ready.then(() => {
    if (destroyed) return
    layout()
    wake()
  })

  const resizeObserver = new ResizeObserver(() => layout())
  resizeObserver.observe(heading)
  const stopWatchingTheme = watchTheme(() => {
    colors = readAshColors(heading)
  })
  heading.addEventListener("pointermove", onPointerMove)
  heading.addEventListener("pointerleave", onPointerLeave)
  heading.addEventListener("pointerdown", onPointerDown)

  return () => {
    destroyed = true
    cancelAnimationFrame(frame)
    resizeObserver.disconnect()
    stopWatchingTheme()
    heading.removeEventListener("pointermove", onPointerMove)
    heading.removeEventListener("pointerleave", onPointerLeave)
    heading.removeEventListener("pointerdown", onPointerDown)
    heading.style.removeProperty("--name-hole-r")
  }
}

function cellKey(x: number, y: number) {
  return Math.floor(x / CELL) * 4096 + Math.floor(y / CELL)
}
