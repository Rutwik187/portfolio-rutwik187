/** What the page stands on right now. The engine writes it, the header reads it. */

export type Ground = "day" | "night"

/** A circle that opens the next ground, in viewport coordinates. */
export type Opening = { x: number; y: number; radius: number; to: Ground }

type Sky = { ground: Ground; opening?: Opening }

let sky: Sky | undefined
const readers = new Set<() => void>()

export function setSky(next: Sky | undefined) {
  sky = next
  readers.forEach((read) => read())
}

export function watchSky(read: () => void) {
  readers.add(read)
  return () => {
    readers.delete(read)
  }
}

/** True while a circle is on its way over the screen. */
export function isSkyOpening() {
  return Boolean(sky?.opening)
}

/** The ground at one point of the screen, or nothing on a page without a sky. */
export function groundAt(x: number, y: number): Ground | undefined {
  const opening = sky?.opening
  if (opening && Math.hypot(x - opening.x, y - opening.y) < opening.radius)
    return opening.to
  return sky?.ground
}
