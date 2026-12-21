"use client"

import { use, useId, useMemo, useState } from "react"
import dynamic from "next/dynamic"
import { formatNumber } from "@/utils/format"
import { format, parseISO } from "date-fns"
import { LoaderIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import type { Activity } from "@/components/kit/contribution-graph"
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
  useContributionGraph,
} from "@/components/kit/contribution-graph"
import { SOCIAL } from "@/features/portfolio/data/social-links"

// The 3D city loads its scene only when a visitor asks for it.
const ContributionSkyline = dynamic(
  () => import("./skyline").then((mod) => mod.ContributionSkyline),
  { ssr: false, loading: () => <GitHubContributionFallback /> }
)

type GraphView = "3d" | "flat"

export function GitHubContributionGraph({
  contributions,
}: {
  contributions: Promise<Activity[]>
}) {
  const data = use(contributions)
  const [view, setView] = useState<GraphView>("flat")
  // One selected day, the same in both layouts: the latest by default.
  const [selected, setSelected] = useState(Math.max(data.length - 1, 0))
  const headingId = useId()
  const dayLineId = useId()
  const indexByDate = useMemo(
    () => new Map(data.map((activity, index) => [activity.date, index])),
    [data]
  )
  if (data.length === 0) {
    return null
  }

  const day = data[Math.min(selected, data.length - 1)]

  /** Arrows move a day up or down a column, and a week left or right. */
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = {
      ArrowUp: -1,
      ArrowDown: 1,
      ArrowLeft: -7,
      ArrowRight: 7,
    }
    let next: number | null = null
    if (event.key in step) next = selected + step[event.key]
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = data.length - 1
    if (next === null) return
    event.preventDefault()
    setSelected(Math.min(data.length - 1, Math.max(0, next)))
  }

  const block = ({
    activity,
    dayIndex,
    weekIndex,
  }: {
    activity: Activity
    dayIndex: number
    weekIndex: number
  }) => (
    <ContributionGraphBlock
      activity={activity}
      dayIndex={dayIndex}
      weekIndex={weekIndex}
      className={cn(
        "cursor-pointer",
        activity.date === day.date &&
          "stroke-foreground stroke-[2px] [paint-order:stroke]"
      )}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse")
          setSelected(indexByDate.get(activity.date) ?? selected)
      }}
      onClick={() => setSelected(indexByDate.get(activity.date) ?? selected)}
    />
  )

  return (
    <figure aria-labelledby={headingId} className="border-t border-rule pt-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 id={headingId} className="type-display text-xl sm:text-title">
          GitHub contributions
        </h3>
        <ViewSwitch view={view} onChange={setView} />
      </div>
      <ContributionGraph
        className="w-full gap-4"
        data={data}
        blockSize={20}
        blockMargin={4}
        blockRadius={3}
        aria-label="GitHub Contributions Graph"
      >
        {view === "3d" ? (
          <ContributionSkyline onUnsupported={() => setView("flat")} />
        ) : (
          // One keyboard stop for the whole year; the day line below says
          // which day is selected, for every layout.
          <div
            role="group"
            tabIndex={0}
            aria-label="Contributions by day. Arrow keys move between days."
            aria-describedby={dayLineId}
            onKeyDown={onKeyDown}
            className="rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <ContributionGraphCalendar
              className="*:h-auto *:w-full **:data-[slot=month-labels]:text-muted-foreground max-lg:hidden"
              title="GitHub Contributions"
              aria-hidden
            >
              {block}
            </ContributionGraphCalendar>

            <CompactCalendar>{block}</CompactCalendar>
          </div>
        )}

        {view === "flat" && <ActivitySummary day={day} dayLineId={dayLineId} />}

        <ContributionGraphFooter className="items-center gap-y-3 text-sm text-muted-foreground">
          <ContributionGraphTotalCount>
            {({ totalCount }) => (
              <p className="text-pretty tabular-nums">
                {formatNumber(totalCount)} contributions,{" "}
                {format(parseISO(data[0].date), "d MMM yyyy")} to{" "}
                {format(parseISO(data[data.length - 1].date), "d MMM yyyy")}.
                Source:{" "}
                <a
                  href={SOCIAL.github.href}
                  className="link-underline"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
                .
              </p>
            )}
          </ContributionGraphTotalCount>

          <ContributionGraphLegend aria-hidden />
        </ContributionGraphFooter>
      </ContributionGraph>
    </figure>
  )
}

function CompactCalendar({
  children,
}: Pick<React.ComponentProps<typeof ContributionGraphCalendar>, "children">) {
  const { weeks } = useContributionGraph()
  const bands = useMemo(() => {
    const columns = Math.ceil(weeks.length / 2)
    return [weeks.slice(0, columns), weeks.slice(columns)]
      .filter((band) => band.length)
      .map((band) => ({
        // Keep weekdays aligned and cells square even if the last row is shorter.
        width: ((band.length * 20 - 4) / (columns * 20 - 4)) * 100,
        activities: band.flat().filter((day): day is Activity => !!day),
      }))
  }, [weeks])

  return (
    <div className="space-y-4 lg:hidden" aria-hidden>
      {bands.map(({ activities, width }) => (
        <ContributionGraph
          key={activities[0].date}
          className="w-full"
          style={{ width: `${width}%` }}
          data={activities}
          blockSize={16}
          blockMargin={4}
          blockRadius={3}
          fontSize={20}
        >
          <ContributionGraphCalendar className="*:h-auto *:w-full **:data-[slot=month-labels]:text-muted-foreground sm:**:data-[slot=month-labels]:text-xs">
            {children}
          </ContributionGraphCalendar>
        </ContributionGraph>
      ))}
    </div>
  )
}

function ActivitySummary({
  day,
  dayLineId,
}: {
  day: Activity
  dayLineId: string
}) {
  const { weeks, width, blockSize, blockMargin } = useContributionGraph()
  const totals = useMemo(
    () =>
      weeks.map((week) =>
        week.reduce((sum, day) => sum + (day?.count ?? 0), 0)
      ),
    [weeks]
  )
  const peak = Math.max(1, ...totals)
  const selectedWeek = weeks.findIndex((week) =>
    week.some((activity) => activity?.date === day.date)
  )

  return (
    <>
      <svg
        aria-hidden
        className="hidden h-16 w-full border-t border-rule pt-3 lg:block"
        viewBox={`0 0 ${width} 48`}
        preserveAspectRatio="none"
      >
        {totals.map((count, index) => {
          const height = (count / peak) * 48
          return (
            <rect
              key={index}
              x={index * (blockSize + blockMargin)}
              y={48 - height}
              width={blockSize}
              height={height}
              rx={3}
              className={
                index === selectedWeek ? "fill-brand" : "fill-brand/35"
              }
            />
          )
        })}
      </svg>
      <p
        id={dayLineId}
        role="status"
        className="flex justify-between type-label text-foreground tabular-nums"
      >
        <span>
          {day.count} contribution{day.count === 1 ? "" : "s"} on{" "}
          {format(parseISO(day.date), "EEE d MMM yyyy")}
        </span>
        <span className="hidden lg:inline">
          <span className="text-muted-foreground">Week total</span>{" "}
          {totals[selectedWeek]}
        </span>
      </p>
    </>
  )
}

/** Switches the graph between the 3D city and the flat grid. */
function ViewSwitch({
  view,
  onChange,
}: {
  view: GraphView
  onChange: (view: GraphView) => void
}) {
  return (
    <div
      role="group"
      aria-label="Graph view"
      className="flex items-center rounded-full border border-rule p-0.5 font-mono text-xs"
    >
      {(["flat", "3d"] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={view === option}
          className={cn(
            "extend-touch-target cursor-pointer rounded-full px-2.5 py-1 transition-colors",
            view === option
              ? "bg-paper-3 text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
          onClick={() => onChange(option)}
        >
          {option === "3d" ? "3D skyline" : "Flat"}
        </button>
      ))}
    </div>
  )
}

export function GitHubContributionFallback() {
  return (
    <div className="flex h-45 w-full items-center justify-center">
      <LoaderIcon className="animate-spin text-muted-foreground" />
    </div>
  )
}
