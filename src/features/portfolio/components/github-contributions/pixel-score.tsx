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
            row & (16 >> x)
              ? `M${left + x + 0.5} ${y + 0.08}a.42 .42 0 1 1 0 .84a.42 .42 0 1 1 0 -.84`
              : ""
          ).join("")
        )
        .join("")
    )
  }
  return (
    <h4 className="flex flex-col gap-2">
      <span className="text-sm font-medium">Total contributions</span>
      <span className="sr-only">{score}</span>
      <svg
        aria-hidden
        viewBox={`0 0 ${width - 1} 8`}
        className="h-10 max-w-full self-start fill-brand sm:h-12"
      >
        <path d={digits.join("")} />
      </svg>
    </h4>
  )
}

export function ActivityPlanet({
  activeDays,
  days,
}: {
  activeDays: number
  days: number
}) {
  const percent = Math.round((activeDays / days) * 100)
  return (
    <svg
      viewBox="-64 -52 128 104"
      role="img"
      aria-label={`Active on ${percent}% of days`}
      className="w-24 shrink-0 sm:w-32"
    >
      <g fill="none" strokeWidth="1.3">
        <ellipse
          rx="63"
          ry="13"
          transform="rotate(-24)"
          className="stroke-brand/50"
        />
        <circle r="39" className="fill-background stroke-rule" />
        {Array.from({ length: 40 }, (_, i) => (
          <path
            key={i}
            d="M0 -30v-6"
            transform={`rotate(${i * 9})`}
            strokeWidth="2.5"
            className={
              i < Math.round((activeDays / days) * 40)
                ? "stroke-brand"
                : "stroke-rule"
            }
          />
        ))}
        <path
          d="M-63 0A63 13 0 0 0 -35 10.81M35 10.81A63 13 0 0 0 63 0"
          transform="rotate(-24)"
          className="stroke-brand"
        />
      </g>
      <circle cx="52" cy="-29" r="3" className="fill-brand" />
      <path
        d="M-49 -38l1.6 5.4L-42 -31l-5.4 1.6L-49 -24l-1.6-5.4L-56 -31l5.4-1.6ZM40 28l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z"
        className="fill-brand"
      />
      <text
        textAnchor="middle"
        y="4"
        className="fill-foreground font-mono text-lg font-semibold"
      >
        {percent}%
      </text>
    </svg>
  )
}
