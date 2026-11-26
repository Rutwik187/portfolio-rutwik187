/**
 * Ash: tiny grains of saffron and grey that drift off a shape or gather into
 * one. Shared by the hero name and the saffron line on each case. It is a
 * plain 2D canvas with a few hundred squares, so it costs almost nothing,
 * and callers only run it while something is moving.
 */

export type AshTone = 0 | 1

type Grain = {
  x: number
  y: number
  vx: number
  vy: number
  age: number
  life: number
  size: number
  tone: AshTone
  /** A gathering grain flies from (x0, y0) to (tx, ty) and lands. */
  gather: boolean
  x0: number
  y0: number
  tx: number
  ty: number
}

export class AshField {
  private grains: Grain[] = []
  private time = 0

  constructor(private readonly max = 700) {}

  get count() {
    return this.grains.length
  }

  /** A grain that leaves (x, y) and fades as it drifts away. */
  drift(
    x: number,
    y: number,
    vx: number,
    vy: number,
    life: number,
    size: number,
    tone: AshTone
  ) {
    if (this.grains.length >= this.max) return
    this.grains.push({
      x,
      y,
      vx,
      vy,
      age: 0,
      life,
      size,
      tone,
      gather: false,
      x0: x,
      y0: y,
      tx: x,
      ty: y,
    })
  }

  /** A grain that starts loose at (x0, y0) and settles onto (tx, ty). */
  gatherTo(
    x0: number,
    y0: number,
    tx: number,
    ty: number,
    life: number,
    size: number,
    tone: AshTone
  ) {
    if (this.grains.length >= this.max) return
    this.grains.push({
      x: x0,
      y: y0,
      vx: 0,
      vy: 0,
      age: 0,
      life,
      size,
      tone,
      gather: true,
      x0,
      y0,
      tx,
      ty,
    })
  }

  step(dt: number, lift = 14) {
    this.time += dt
    const t = this.time
    let alive = 0
    for (const g of this.grains) {
      g.age += dt
      if (g.age >= g.life) continue
      if (g.gather) {
        const k = easeOutCubic(g.age / g.life)
        // A slight curl on the way in, so grains swirl rather than slide.
        const curl = Math.sin(k * Math.PI) * 10
        g.x = g.x0 + (g.tx - g.x0) * k
        g.y = g.y0 + (g.ty - g.y0) * k - curl
      } else {
        // Warm air: grains rise a little and wander on a slow wave.
        g.vx += Math.sin(g.y * 0.045 + t * 2.1) * 9 * dt
        g.vy += (Math.cos(g.x * 0.04 + t * 1.7) * 9 - lift) * dt
        g.vx *= 1 - 0.6 * dt
        g.vy *= 1 - 0.6 * dt
        g.x += g.vx * dt
        g.y += g.vy * dt
      }
      this.grains[alive++] = g
    }
    this.grains.length = alive
  }

  /**
   * Draws every grain. `fade(x)` lets a caller thin grains out towards an
   * edge, such as the far side of a screenshot.
   */
  draw(
    ctx: CanvasRenderingContext2D,
    colors: readonly [string, string],
    fade?: (x: number, y: number) => number
  ) {
    for (const tone of [1, 0] as const) {
      ctx.fillStyle = colors[tone]
      for (const g of this.grains) {
        if (g.tone !== tone) continue
        const p = g.age / g.life
        // Drifting grains fade out; gathering grains fade in, then land.
        let alpha = g.gather ? Math.sin(p * Math.PI) : (1 - p) ** 1.4
        if (fade) alpha *= fade(g.x, g.y)
        if (alpha <= 0.02) continue
        const size = g.gather ? g.size : g.size * (1 - p * 0.5)
        ctx.globalAlpha = alpha
        ctx.fillRect(g.x - size / 2, g.y - size / 2, size, size)
      }
    }
    ctx.globalAlpha = 1
  }

  clear() {
    this.grains.length = 0
  }
}

/** Sizes a canvas for its box at a capped pixel ratio; returns its context. */
export function fitCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.max(1, Math.round(width * dpr))
  canvas.height = Math.max(1, Math.round(height * dpr))
  const ctx = canvas.getContext("2d")
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  return ctx
}

/** The two ash colours, saffron and grey, from the page's tokens. */
export function readAshColors(element: Element): [string, string] {
  const style = getComputedStyle(element)
  return [
    style.getPropertyValue("--name-light").trim() || "#f59e0b",
    style.getPropertyValue("--muted-foreground").trim() || "#888",
  ]
}

/** Calls back when the theme class on <html> changes. */
export function watchTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "style", "data-theme"],
  })
  return () => observer.disconnect()
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function random(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function easeOutCubic(x: number) {
  return 1 - (1 - x) ** 3
}
