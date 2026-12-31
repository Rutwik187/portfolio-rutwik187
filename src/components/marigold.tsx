import { cn } from "@/lib/utils"

/** Four rings of petals, from the outside in, on a 100 unit square. */
const RINGS = [
  "M91 50A9.1 9.1 0 0 1 86.9 67.8A9.1 9.1 0 0 1 75.6 82.1A9.1 9.1 0 0 1 59.1 90A9.1 9.1 0 0 1 40.9 90A9.1 9.1 0 0 1 24.4 82.1A9.1 9.1 0 0 1 13.1 67.8A9.1 9.1 0 0 1 9 50A9.1 9.1 0 0 1 13.1 32.2A9.1 9.1 0 0 1 24.4 17.9A9.1 9.1 0 0 1 40.9 10A9.1 9.1 0 0 1 59.1 10A9.1 9.1 0 0 1 75.6 17.9A9.1 9.1 0 0 1 86.9 32.2A9.1 9.1 0 0 1 91 50Z",
  "M79.9 58A8 8 0 0 1 71.9 71.9A8 8 0 0 1 58 79.9A8 8 0 0 1 42 79.9A8 8 0 0 1 28.1 71.9A8 8 0 0 1 20.1 58A8 8 0 0 1 20.1 42A8 8 0 0 1 28.1 28.1A8 8 0 0 1 42 20.1A8 8 0 0 1 58 20.1A8 8 0 0 1 71.9 28.1A8 8 0 0 1 79.9 42A8 8 0 0 1 79.9 58Z",
  "M70.8 52.9A7.2 7.2 0 0 1 64.1 65.6A7.2 7.2 0 0 1 50.7 71A7.2 7.2 0 0 1 37.1 66.5A7.2 7.2 0 0 1 29.5 54.4A7.2 7.2 0 0 1 31.5 40.1A7.2 7.2 0 0 1 42.1 30.5A7.2 7.2 0 0 1 56.5 30A7.2 7.2 0 0 1 67.8 38.9A7.2 7.2 0 0 1 70.8 52.9Z",
  "M59.3 56.8A5.7 5.7 0 0 1 48.8 61.4A5.7 5.7 0 0 1 39.5 54.7A5.7 5.7 0 0 1 40.7 43.2A5.7 5.7 0 0 1 51.2 38.6A5.7 5.7 0 0 1 60.5 45.3A5.7 5.7 0 0 1 59.3 56.8Z",
]

/**
 * A marigold, the flower of every doorway in Pune, and the site's one
 * ornament. The petals alternate between two inks; `line` cuts them apart.
 */
export function Marigold({
  className,
  line = "var(--oxblood)",
  petals = ["var(--marigold)", "var(--flame)"],
  ...props
}: React.ComponentProps<"svg"> & {
  line?: string
  petals?: [string, string]
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn("overflow-visible", className)}
      {...props}
    >
      {RINGS.map((d, i) => (
        <path
          key={d}
          d={d}
          fill={petals[i % 2]}
          stroke={line}
          strokeWidth="2.2"
        />
      ))}
      <circle cx="50" cy="50" r="4.6" fill={line} />
    </svg>
  )
}

/** One ring of petals and an open centre, on a 100 unit square. */
export const MARIGOLD_DOT =
  "M88.4 56.8A13.3 13.3 0 0 1 75.1 79.9A13.3 13.3 0 0 1 50 89A13.3 13.3 0 0 1 24.9 79.9A13.3 13.3 0 0 1 11.6 56.8A13.3 13.3 0 0 1 16.2 30.5A13.3 13.3 0 0 1 36.7 13.4A13.3 13.3 0 0 1 63.3 13.4A13.3 13.3 0 0 1 83.8 30.5A13.3 13.3 0 0 1 88.4 56.8ZM68 50A7.8 7.8 0 0 1 61.2 64.1A7.8 7.8 0 0 1 46 67.5A7.8 7.8 0 0 1 33.8 57.8A7.8 7.8 0 0 1 33.8 42.2A7.8 7.8 0 0 1 46 32.5A7.8 7.8 0 0 1 61.2 35.9A7.8 7.8 0 0 1 68 50Z"

/** The same flower for small sizes. */
export function MarigoldDot(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden fill="currentColor" {...props}>
      <path fillRule="evenodd" d={MARIGOLD_DOT} />
    </svg>
  )
}
