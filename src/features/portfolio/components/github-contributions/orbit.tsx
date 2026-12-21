import { useMemo } from "react"
import { format, parseISO } from "date-fns"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { useContributionGraph } from "@/components/kit/contribution-graph"

const colors = [
  "stroke-rule",
  "stroke-brand/30",
  "stroke-brand/55",
  "stroke-brand/80",
  "stroke-brand-2",
]

export function ContributionOrbit({
  selected,
  onSelect,
  onKeyDown,
}: {
  selected: number
  onSelect: (index: number) => void
  onKeyDown: React.KeyboardEventHandler<HTMLDivElement>
}) {
  const { data, weeks } = useContributionGraph()
  const day = data[selected]
  const step = 360 / weeks.length
  const offset = weeks[0].findIndex(Boolean)
  const months = useMemo(() => {
    const groups = new Map<
      string,
      { start: number; end: number; total: number; peak: number }
    >()
    data.forEach(({ date, count }, index) => {
      const key = date.slice(0, 7)
      const group = groups.get(key) ?? {
        start: index,
        end: index,
        total: 0,
        peak: index,
      }
      group.total += count
      group.end = index
      if (count > data[group.peak].count) group.peak = index
      groups.set(key, group)
    })
    return Array.from(groups.values())
  }, [data])
  const max = Math.max(1, ...months.map((m) => m.total))
  const date = parseISO(day.date)
  const label = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${format(date, "EEE d MMM yyyy")}`
  return (
    <div className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
      <div>
        <div
          role="group"
          tabIndex={0}
          aria-label="Contributions by day. Arrow keys move between days."
          onKeyDown={onKeyDown}
          className="mx-auto max-w-120 rounded-full outline-none focus-visible:outline-2 focus-visible:outline-ring"
        >
          <svg
            viewBox="-200 -200 400 400"
            className="block w-full select-none"
            aria-hidden
          >
            <circle r="79" className="fill-none stroke-rule" />
            {weeks.map((week, w) => (
              <g key={w} transform={`rotate(${step * (w + 0.5)})`}>
                <path d="M0 -172v5" className="stroke-muted-foreground/50" />
                {week.map((activity, d) => {
                  if (!activity) return null
                  const index = w * 7 + d - offset
                  const radius = 90 + d * 11.7
                  // Leave a constant gap between spokes at every radius.
                  const halfAngle = Math.PI / weeks.length - 1.15 / radius
                  const x = radius * Math.sin(halfAngle)
                  const y = -radius * Math.cos(halfAngle)
                  return (
                    <path
                      key={activity.date}
                      data-date={activity.date}
                      d={`M ${-x} ${y} A ${radius} ${radius} 0 0 1 ${x} ${y}`}
                      fill="none"
                      strokeWidth={9.5}
                      className={cn(
                        "cursor-pointer",
                        index === selected
                          ? "stroke-foreground"
                          : colors[activity.level]
                      )}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") onSelect(index)
                      }}
                      onClick={() => onSelect(index)}
                    />
                  )
                })}
              </g>
            ))}
            {months.map(({ start, end }) => {
              if (end - start < 12) return null
              const angle = step * ((offset + (start + end) / 2 + 0.5) / 7)
              return (
                <text
                  key={start}
                  transform={`rotate(${angle}) translate(0 -184) rotate(${-angle})`}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className={cn(
                    "font-mono text-xs",
                    selected >= start && selected <= end
                      ? "fill-brand"
                      : "fill-muted-foreground"
                  )}
                >
                  {format(parseISO(data[start].date), "MMM")}
                </text>
              )
            })}
            <g
              textAnchor="middle"
              className="pointer-events-none fill-foreground tabular-nums"
            >
              <text y="-40" className="fill-brand font-mono text-xs">
                {format(date, "EEE").toUpperCase()}
              </text>
              <text y="5" className="type-display text-5xl">
                {day.count}
              </text>
              <text y="24" className="fill-muted-foreground text-sm">
                contribution{day.count === 1 ? "" : "s"}
              </text>
              <text y="48" className="font-mono text-xs">
                {format(date, "d MMM yyyy")}
              </text>
            </g>
          </svg>
          <span role="status" className="sr-only">
            {label}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous day"
            disabled={selected === 0}
            onClick={() => onSelect(selected - 1)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-rule hover:bg-paper-3 disabled:opacity-30"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="type-label text-muted-foreground">
            One spoke per week
          </span>
          <button
            type="button"
            aria-label="Next day"
            disabled={selected === data.length - 1}
            onClick={() => onSelect(selected + 1)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-rule hover:bg-paper-3 disabled:opacity-30"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
      <div className="hidden md:block">
        <h4 className="type-display text-xl">Monthly contributions</h4>
        <p className="mb-4 text-sm text-muted-foreground">
          Select a month to see its busiest day.
        </p>
        {months.map(({ start, end, total, peak }) => {
          const active = selected >= start && selected <= end
          const month = format(parseISO(data[start].date), "MMM yy")
          return (
            <button
              key={start}
              type="button"
              onClick={() => onSelect(peak)}
              className={cn(
                "group grid w-full cursor-pointer grid-cols-[4rem_1fr_3rem] items-center gap-3 py-1.5 text-left font-mono text-sm tabular-nums hover:text-brand",
                active ? "text-brand" : "text-muted-foreground"
              )}
            >
              {month}
              <span className="h-3 bg-rule/50">
                <span
                  className={cn(
                    "block h-full group-hover:bg-brand",
                    active ? "bg-brand" : "bg-brand/45"
                  )}
                  style={{ width: `${(100 * total) / max}%` }}
                />
              </span>
              <span className="text-right">{total}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
