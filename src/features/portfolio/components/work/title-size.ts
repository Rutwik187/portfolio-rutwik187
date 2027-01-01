/** A rough length of a name in em, so the stylesheet can fill a line with it. */
export function lengthOf(text: string) {
  const sum = [...text].reduce((total, letter) => {
    if (/[iltfrjI ]/.test(letter)) return total + 0.3
    if (/[mwMWQ]/.test(letter)) return total + 0.8
    return total + (/[A-Z]/.test(letter) ? 0.65 : 0.56)
  }, 0)
  return Number((sum * 1.05).toFixed(2))
}

/** A name in one or two lines, as even as its words allow. */
export function linesOf(title: string) {
  const words = title.split(" ")
  const ways = words.map((_, i) =>
    [words.slice(0, i), words.slice(i)]
      .map((line) => line.join(" "))
      .filter(Boolean)
  )
  const longest = (lines: string[]) => Math.max(...lines.map(lengthOf))
  return ways.reduce((best, way) => (longest(way) < longest(best) ? way : best))
}
