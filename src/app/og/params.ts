export function clampParam(
  value: string | null,
  maxLength: number,
  fallback = ""
) {
  if (!value) {
    return fallback
  }
  const trimmed = value.trim()
  return trimmed.length > maxLength
    ? `${trimmed.slice(0, maxLength - 1)}…`
    : trimmed
}

/**
 * The colours of a share card. Satori has no CSS variables, so these repeat
 * the day colours in globals.css.
 */
export const CARD_COLORS = {
  paper: "#efeeeb",
  ink: "#141312",
  muted: "#5d5952",
  sun: "#fd5403",
}

/** Breaks a title into lines of nearly the same length. */
export function titleLines(title: string) {
  const words = title.split(/\s+/)
  const count = Math.min(
    words.length,
    title.length > 32 ? 4 : title.length > 24 ? 3 : title.length > 12 ? 2 : 1
  )
  let best = [title]
  const longest = (lines: string[]) =>
    Math.max(...lines.map((line) => line.length))

  function place(rest: string[], lines: string[]) {
    if (lines.length === count - 1) {
      const all = [...lines, rest.join(" ")]
      if (longest(all) < longest(best)) best = all
      return
    }
    for (let i = 1; i < rest.length; i++) {
      place(rest.slice(i), [...lines, rest.slice(0, i).join(" ")])
    }
  }
  place(words, [])
  return best
}
