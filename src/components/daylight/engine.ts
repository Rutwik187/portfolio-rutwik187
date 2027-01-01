import { setSky, type Ground, type Opening } from "./sky"

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const mix = (from: number, to: number, t: number) => from + (to - from) * t
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

/** The box of the flying sun in CSS pixels. It is scaled from there. */
export const FLIER_SIZE = 600

type Turn = {
  turn: HTMLElement
  before: HTMLElement
  after: HTMLElement
  top: number
  bottom: number
  /** How far the page scrolls while the stage stands still. */
  travel: number
  progress: number
  to: Ground
  layer: DOMRect
  /** The sun of the turn. The next ground opens from its middle. */
  sun?: DOMRect
}

type Place = { sun: HTMLElement; box: DOMRect }

type Scene = {
  top: number
  suns: HTMLElement[]
  /** Where the sun arrives, and where it leaves. They differ in a list. */
  first: Place
  last: Place
  /**
   * How the sun gets here. By default it flies along the margin. `straight`:
   * it falls right to its place. `still`: it hangs in the sky, and only the
   * page moves. That needs room beside the text, so a phone has the default.
   */
  route?: string
}

/**
 * Runs the day over a page. Three things follow the scroll:
 *
 * 1. Turns: a pinned screen (`data-turn`) where a circle opens out of the sun
 *    and shows the next ground (`data-after`) over the old one (`data-before`).
 * 2. The sky: one ground behind every section, so no section has an edge.
 * 3. The sun: each scene (`data-scene`) has a place for it (`data-sun`). One
 *    flier carries it from place to place, and is hidden while it rests.
 */
export function startDaylight(flier: HTMLElement) {
  const root = document.documentElement
  const moon = flier.querySelector<HTMLElement>("[data-moon]")
  let frame = 0
  let wasDark = root.classList.contains("dark")
  /** The last turn that has begun, as it stood in the last frame. */
  let begun: Turn | undefined

  function readTurns(isDark: boolean): Turn[] {
    return [...document.querySelectorAll<HTMLElement>("[data-turn]")].flatMap(
      (turn) => {
        const stage = turn.querySelector<HTMLElement>("[data-stage]")
        const before = stage?.querySelector<HTMLElement>("[data-before]")
        const after = stage?.querySelector<HTMLElement>("[data-after]")
        if (!stage || !before || !after) return []
        const { top, bottom, height } = turn.getBoundingClientRect()
        const travel = height - stage.offsetHeight
        return {
          turn,
          before,
          after,
          top,
          bottom,
          travel,
          progress: travel > 1 ? clamp(-top / travel) : Number(top <= 0),
          to: isDark ? "night" : (turn.dataset.turn as Ground),
          layer: after.getBoundingClientRect(),
          sun: (
            after.querySelector("[data-sun]") ??
            stage.querySelector("[data-sun]")
          )?.getBoundingClientRect(),
        }
      }
    )
  }

  function readScenes(): Scene[] {
    return [...document.querySelectorAll<HTMLElement>("[data-scene]")].flatMap(
      (scene) => {
        const suns = [...scene.querySelectorAll<HTMLElement>("[data-sun]")]
        const shown = suns
          .filter((sun) => sun.getClientRects().length > 0)
          .map((sun) => ({ sun, box: sun.getBoundingClientRect() }))
        if (shown.length === 0) return []
        // Each layer of a turn has its own place: the sun first, then the moon.
        const next = scene.querySelector("[data-after]")
        const isOpen = next?.hasAttribute("data-done")
        const last = shown[shown.length - 1]
        return {
          top: scene.getBoundingClientRect().top,
          suns,
          first: isOpen ? last : shown[0],
          last: next && !isOpen ? shown[0] : last,
          route: scene.dataset.route,
        }
      }
    )
  }

  function openTurns(turns: Turn[], height: number, isDark: boolean) {
    let ground: Ground = isDark ? "night" : "day"
    let opening: Opening | undefined

    for (const { turn, before, after, progress, to, layer, sun } of turns) {
      turn.style.setProperty("--progress", progress.toFixed(4))
      // The next ground is not on the page in this theme. The old one may still
      // be hidden from the theme before.
      if (layer.width === 0) {
        before.style.opacity = ""
        after.removeAttribute("data-done")
        continue
      }

      // Nothing opens when the page is on that ground already.
      const open = ground === to ? 1 : ease(clamp((progress - 0.04) / 0.78))
      const isDone = open >= 1
      const x = sun ? sun.left + sun.width / 2 : layer.width / 2
      const y = sun ? sun.top + sun.height / 2 : height / 2
      const farthest = Math.hypot(
        Math.max(x - layer.left, layer.right - x),
        Math.max(y - layer.top, layer.bottom - y)
      )
      const radius = open * (farthest + 2)

      after.style.clipPath = isDone
        ? "none"
        : `circle(${radius.toFixed(1)}px at ${(x - layer.left).toFixed(1)}px ${(y - layer.top).toFixed(1)}px)`
      after.toggleAttribute("data-done", isDone)
      // Not `visibility`, because screen readers would lose the headings in it.
      before.style.opacity = isDone ? "0" : ""

      if (isDone) ground = to
      else if (open > 0) opening = { x, y, radius, to }
    }

    root.dataset.sky = ground
    setSky({ ground, opening })
  }

  function carrySun(scenes: Scene[], width: number, height: number) {
    let resting = 0
    let flight: { from: Scene; to: Scene; t: number } | undefined
    /** How far up the next scene has come since its flight began. */
    let risen = 0
    const isStill = ({ route }: Scene) => route === "still" && width > height
    for (let i = scenes.length - 1; i > 0; i--) {
      // A short scene has to be reached before the next one begins.
      const room = (scenes[i + 1]?.top ?? Infinity) - scenes[i].top
      const way = isStill(scenes[i]) ? 0.87 : 0.81
      risen = height * 0.87 - scenes[i].top
      const t = clamp(risen / Math.min(height * way, room))
      if (t <= 0) continue
      if (t >= 1) resting = i
      else flight = { from: scenes[i - 1], to: scenes[i], t }
      break
    }

    scenes.forEach((scene, i) => {
      const isLit = flight
        ? scene === flight.from || scene === flight.to
        : i === resting
      scene.suns.forEach((sun) => {
        const isFlying =
          sun === flight?.from.last.sun || sun === flight?.to.first.sun
        sun.toggleAttribute("data-away", !isLit || isFlying)
      })
    })

    if (!flight) {
      flier.style.visibility = "hidden"
      return
    }
    const { sun: from, box: a } = flight.from.last
    const { sun: to, box: b } = flight.to.first
    const t = ease(flight.t)
    const hangs = isStill(flight.to)
    // On its way the sun is a small dot in the margin, so it hides no text.
    const away = hangs ? 0 : Math.sin(Math.PI * t) ** 0.6
    const margin = Math.min(64, Math.max(20, 0.034 * width))
    const dot = Math.min(
      Math.max(a.width, b.width),
      Math.max(28, 0.92 * margin)
    )
    const size = Math.exp(
      mix(mix(Math.log(a.width), Math.log(b.width), t), Math.log(dot), away)
    )
    const start = a.left + a.width / 2
    const end = b.left + b.width / 2
    // The margin beside the new place, or the near one if that is central.
    const isCentral = Math.abs(end - width / 2) < 0.1 * width
    const isRight = (isCentral ? start : end) > width / 2
    const side = isRight ? width - margin / 2 : margin / 2
    const x = mix(
      mix(start, end, t),
      side,
      flight.to.route === "straight" ? 0 : away
    )
    const old = a.top + a.height / 2
    const next = b.top + b.height / 2
    const y = hangs
      ? // From where it hung when the page began to move to where it will rest.
        mix(old + risen, next - flight.to.top, t)
      : // A place far up the page would make the sun fall too fast, so it waits
        // just above the screen.
        mix(Math.max(old, -0.3 * height), next, t)
    flier.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(size / FLIER_SIZE).toFixed(4)})`
    flier.style.visibility = "visible"
    if (moon) {
      const night = mix(
        Number(from.dataset.sun === "moon"),
        Number(to.dataset.sun === "moon"),
        flight.t
      )
      // A dot is too small for craters.
      const isLarge = clamp((size - dot) / (2 * dot))
      moon.style.opacity = (clamp(night * 2.2 - 0.9) * isLarge).toFixed(3)
    }
  }

  function update() {
    frame = 0
    const width = root.clientWidth
    const height = window.innerHeight
    const isDark = root.classList.contains("dark")
    // Read every box first and write after that, so the layout runs only once.
    const turns = readTurns(isDark)
    const scenes = readScenes()
    begun = turns.findLast(({ top }) => top <= 0)
    openTurns(turns, height, isDark)
    carrySun(scenes, width, height)
  }

  function schedule() {
    frame ||= requestAnimationFrame(update)
  }

  /**
   * By night the turns are short or gone, so a change of theme moves all that
   * follows them. This takes the page back to the same moment of the turn, or
   * to the same distance behind it.
   */
  function keepPlace() {
    const isDark = root.classList.contains("dark")
    if (isDark === wasDark) return
    wasDark = isDark
    const old = begun
    const now = readTurns(isDark).find(({ turn }) => turn === old?.turn)
    if (!old || !now) return
    // A screen that could not turn before starts at the beginning of its turn.
    const isNew =
      old.travel <= 1 && now.travel > 1 && old.bottom > window.innerHeight / 2
    const progress = isNew ? 0 : old.progress
    window.scrollBy({
      top:
        progress < 1
          ? now.top + progress * now.travel
          : now.bottom - old.bottom,
      behavior: "instant",
    })
  }

  /** Brings the layer of a focused control on screen, for the keyboard. */
  function showFocused({ target }: FocusEvent) {
    if (!(target instanceof Element) || !target.matches(":focus-visible"))
      return
    const layer = target.closest<HTMLElement>("[data-before], [data-after]")
    const turn = layer?.closest<HTMLElement>("[data-turn]")
    const stage = layer?.parentElement
    if (!layer || !turn || !stage) return
    const isAfter = layer.hasAttribute("data-after")
    const isDone = Boolean(turn.querySelector("[data-after][data-done]"))
    if (isAfter === isDone) return
    const travel = turn.offsetHeight - stage.offsetHeight
    window.scrollTo({
      top:
        window.scrollY +
        turn.getBoundingClientRect().top +
        (isAfter ? travel : 0),
      behavior: "instant",
    })
    // On a small screen the stage can be longer than the window.
    target.scrollIntoView({ block: "nearest", behavior: "instant" })
  }

  /** Puts every layer and sun back as the style sheet has them. */
  function restore() {
    for (const turn of document.querySelectorAll<HTMLElement>("[data-turn]"))
      turn.style.removeProperty("--progress")
    for (const layer of document.querySelectorAll<HTMLElement>(
      "[data-turn] :is([data-before], [data-after])"
    )) {
      layer.style.removeProperty("clip-path")
      layer.style.removeProperty("opacity")
      layer.removeAttribute("data-done")
    }
    for (const sun of document.querySelectorAll("[data-sun]"))
      sun.removeAttribute("data-away")
    flier.style.removeProperty("visibility")
    delete root.dataset.sky
    setSky(undefined)
  }

  update()
  // The first run marks the turns. The second one knows them.
  schedule()
  window.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule)
  document.addEventListener("focusin", showFocused)
  // Later sections stream in and change the height, and the theme swaps both.
  const size = new ResizeObserver(schedule)
  size.observe(document.body)
  const theme = new MutationObserver(() => {
    keepPlace()
    schedule()
  })
  theme.observe(root, { attributeFilter: ["class"] })

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener("scroll", schedule)
    window.removeEventListener("resize", schedule)
    document.removeEventListener("focusin", showFocused)
    size.disconnect()
    theme.disconnect()
    restore()
  }
}
