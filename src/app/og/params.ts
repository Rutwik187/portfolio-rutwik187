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
 * the day colours of the same blocks in globals.css.
 */
export const CARD_COLORS = {
  poster: { paper: "#f4500f", ink: "#1f060b", accent: "#fff4e6" },
  flame: { paper: "#f4500f", ink: "#1f060b", accent: "#fff4e6" },
  marigold: { paper: "#ffb224", ink: "#1f060b", accent: "#f4500f" },
  blush: { paper: "#ffcdb4", ink: "#1f060b", accent: "#f4500f" },
  wine: { paper: "#3b0a14", ink: "#fff4e6", accent: "#ff6526" },
  ink: { paper: "#1f060b", ink: "#fff4e6", accent: "#ff6526" },
}

export type CardField = keyof typeof CARD_COLORS

export function cardField(value: string | null): CardField {
  return value && Object.hasOwn(CARD_COLORS, value)
    ? (value as CardField)
    : "poster"
}

/** Breaks a title into lines of nearly the same length, like a poster. */
export function posterLines(title: string) {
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
