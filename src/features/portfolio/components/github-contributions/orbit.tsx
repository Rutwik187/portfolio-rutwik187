import { useMemo, useRef, useState } from "react"
import { formatNumber } from "@/utils/format"
import { format, parseISO } from "date-fns"
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Flame,
  Trophy,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { useContributionGraph } from "@/components/kit/contribution-graph"

import styles from "./github.module.css"
import { getHighlights } from "./highlights"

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
    <div className={styles.orbit}>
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
          className="mx-auto max-w-180 scroll-mt-20 rounded-full outline-none focus-visible:outline-3 focus-visible:outline-ring"
        >
          <svg
            viewBox="-200 -200 400 400"
            className="block w-full select-none"
            aria-hidden
          >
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
                    "text-[0.8125rem] font-semibold",
                    selected >= start && selected <= end
                      ? "fill-brand-strong"
                      : "fill-foreground"
                  )}
                >
                  {format(parseISO(data[start].date), "MMM")}
                </text>
              )
            })}
            <g
              textAnchor="middle"
              className="pointer-events-none fill-foreground"
            >
              <text y="-38" className="fill-brand-strong text-sm font-semibold">
                {record?.title ?? format(date, "EEEE")}
              </text>
              <text
                y="10"
                className={cn(
                  "type-display",
                  count >= 1000 ? "text-5xl" : "text-6xl"
                )}
              >
                {formatNumber(count)}
              </text>
              <text y="30" className="text-sm font-semibold">
                {unit}
                {count === 1 ? "" : "s"}
              </text>
              <text y="50" className="fill-muted-foreground text-[0.8125rem]">
                {record?.detail ?? format(date, "d MMM yyyy")}
              </text>
            </g>
          </svg>
          <span role="status" className="sr-only">
            {label}
          </span>
        </div>
        <div className={`mt-4 justify-center ${styles.step}`}>
          <button
            type="button"
            aria-label="Previous day"
            disabled={selected === 0}
            onClick={() => selectDay(selected - 1)}
          >
            <ChevronLeft />
          </button>
          <span className={styles.hint}>One spoke per week</span>
          <button
            type="button"
            aria-label="Next day"
            disabled={selected === data.length - 1}
            onClick={() => selectDay(selected + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div>
        <h4>
          <span className="block type-poster">{formatNumber(totalCount)}</span>
          <span className="mt-4 block text-xl font-semibold">
            contributions in a year
          </span>
        </h4>
        <p className="mt-1 text-lg text-muted-foreground">
          Active on {activeDays} of {data.length} days
        </p>
        {totalCount > 0 && (
          <div className={`mt-8 ${styles.records}`}>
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
              >
                <Icon aria-hidden className="size-6 shrink-0" />
                <span className="flex-1">
                  <span className="block text-lg/tight font-semibold">
                    {title}
                  </span>
                  <span className="block text-base text-muted-foreground">
                    {detail}
                  </span>
                </span>
                <span className="type-display text-3xl tabular-nums">
                  {value}
                </span>
                <span className="sr-only">Highlight on the orbit</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
