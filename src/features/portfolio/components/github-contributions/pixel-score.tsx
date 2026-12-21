import { formatNumber } from "@/utils/format"

// Five-bit rows keep the digits on the same pixel grid as the site mark.
const glyphs: Record<string, number[]> = {
  "0": [14, 27, 27, 27, 27, 27, 14],
  "1": [4, 12, 28, 12, 12, 12, 30],
  "2": [30, 3, 3, 14, 24, 24, 31],
  "3": [30, 3, 3, 14, 3, 3, 30],
  "4": [6, 14, 30, 22, 31, 6, 6],
  "5": [31, 24, 24, 30, 3, 3, 30],
  "6": [14, 24, 24, 30, 27, 27, 14],
  "7": [31, 3, 6, 6, 12, 12, 12],
  "8": [14, 27, 27, 14, 27, 27, 14],
  "9": [14, 27, 27, 15, 3, 3, 14],
  ",": [0, 0, 0, 0, 0, 24, 24, 16],
}

export function PixelScore({ total }: { total: number }) {
  const score = formatNumber(total)
  let width = 0
  const digits: string[] = []
  for (const char of score) {
    const left = width
    width += char === "," ? 3 : 6
    digits.push(
      glyphs[char]
        .map((row, y) =>
          Array.from({ length: 5 }, (_, x) =>
            row & (16 >> x) ? `M${left + x} ${y}h.92v.92h-.92Z` : ""
          ).join("")
        )
        .join("")
    )
  }
  return (
    <h4>
      <span className="sr-only">{score} </span>
      <svg
        aria-hidden
        viewBox={`0 0 ${width - 1} 8`}
        className="w-full max-w-80 fill-brand"
      >
        <path d={digits.join("")} />
      </svg>
      <span className="type-display text-xl">Total contributions</span>
    </h4>
  )
}
