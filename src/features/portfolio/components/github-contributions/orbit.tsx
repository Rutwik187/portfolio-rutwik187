import { useMemo, useRef, useState } from "react"
import { formatNumber } from "@/utils/format"
import { format, parseISO } from "date-fns"
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Flame,
  Trophy,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { useContributionGraph } from "@/components/kit/contribution-graph"

import { getHighlights } from "./highlights"
import { ActivityPlanet, PixelScore } from "./pixel-score"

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
  const { data, weeks, totalCount } = useContributionGraph()
  const dial = useRef<HTMLDivElement>(null)
  const [highlight, setHighlight] = useState<string | null>(null)
  function selectDay(index: number) {
    setHighlight(null)
    onSelect(index)
  }
  const day = data[selected]
  const step = 360 / weeks.length
  const offset = weeks[0].findIndex(Boolean)
  const { months, activeDays, peak, longest, streakEnd, bestMonth } = useMemo(
    () => getHighlights(data),
    [data]
  )
  const dateAt = (index: number) => parseISO(data[index].date)
  const records = [
    {
      icon: CalendarDays,
      title: "Busiest day",
      detail: format(dateAt(peak), "d MMM yyyy"),
      value: formatNumber(data[peak].count),
      index: peak,
      start: peak,
      end: peak,
      count: data[peak].count,
    },
    {
      icon: Flame,
      title: "Longest streak",
      detail: longest
        ? format(dateAt(streakEnd - longest + 1), "d MMM") +
          " – " +
          format(dateAt(streakEnd), "d MMM")
        : "",
      value: longest + " " + (longest === 1 ? "day" : "days"),
      index: streakEnd,
      start: streakEnd - longest + 1,
      end: streakEnd,
      count: longest,
    },
    {
      icon: Trophy,
      title: "Top month",
      detail: format(dateAt(bestMonth.start), "MMMM yyyy"),
      value: formatNumber(bestMonth.total),
      index: bestMonth.peak,
      start: bestMonth.start,
      end: bestMonth.end,
      count: bestMonth.total,
    },
  ]
  const record = records.find((item) => item.title === highlight)
  const count = record?.count ?? day.count
  const unit = record?.title === "Longest streak" ? "day" : "contribution"
  const date = parseISO(day.date)
  const label = `${count} ${unit}${count === 1 ? "" : "s"}, ${record?.detail ?? format(date, "EEE d MMM yyyy")}`
  return (
    <div className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
      <div>
        <div
          ref={dial}
          role="group"
          tabIndex={0}
          aria-label="Contributions by day. Arrow keys move between days."
          onKeyDown={(event) => {
            onKeyDown(event)
            if (event.defaultPrevented) setHighlight(null)
          }}
          className="mx-auto max-w-120 scroll-mt-20 rounded-full outline-none focus-visible:outline-2 focus-visible:outline-ring"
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
                        record
                          ? index >= record.start && index <= record.end
                            ? "stroke-brand"
                            : "stroke-rule"
                          : index === selected
                            ? "stroke-foreground"
                            : colors[activity.level]
                      )}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") selectDay(index)
                      }}
                      onClick={() => selectDay(index)}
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
                {(record?.title ?? format(date, "EEE")).toUpperCase()}
              </text>
              <text
                y="5"
                className={cn(
                  "type-display",
                  count >= 1000 ? "text-4xl" : "text-5xl"
                )}
              >
                {formatNumber(count)}
              </text>
              <text y="24" className="fill-muted-foreground text-sm">
                {unit}
                {count === 1 ? "" : "s"}
              </text>
              <text y="48" className="font-mono text-xs">
                {record?.detail ?? format(date, "d MMM yyyy")}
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
            onClick={() => selectDay(selected - 1)}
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
            onClick={() => selectDay(selected + 1)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-rule hover:bg-paper-3 disabled:opacity-30"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
      <div className="mx-auto w-full max-w-md">
        <div className="flex items-center justify-between gap-3">
          <div>
            <PixelScore total={totalCount} />
            <p className="mt-1 text-sm text-muted-foreground">
              Active on{" "}
              <span className="font-mono text-foreground">{activeDays}</span> of{" "}
              {data.length} days
            </p>
          </div>
          <ActivityPlanet activeDays={activeDays} days={data.length} />
        </div>
        {totalCount > 0 && (
          <div className="mt-6 divide-y divide-rule border-y border-rule">
            {records.map(({ icon: Icon, title, detail, value, index }) => (
              <button
                type="button"
                key={title}
                aria-pressed={highlight === title}
                onClick={() => {
                  setHighlight(highlight === title ? null : title)
                  onSelect(index)
                  dial.current?.scrollIntoView({ block: "nearest" })
                }}
                className="group flex w-full cursor-pointer items-center gap-3 py-3 text-left transition-colors hover:text-brand aria-pressed:text-brand sm:gap-4"
              >
                <Icon aria-hidden className="size-5 text-brand" />
                <span className="flex-1">
                  <span className="block text-sm font-medium">{title}</span>
                  <span className="block font-mono text-xs text-muted-foreground">
                    {detail}
                  </span>
                </span>
                <span className="type-display text-xl tabular-nums">
                  {value}
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-4 text-muted-foreground group-hover:text-brand"
                />
                <span className="sr-only">Highlight on the orbit</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
