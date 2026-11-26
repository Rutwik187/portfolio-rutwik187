"use client"

import { use, useId, useMemo, useState } from "react"
import dynamic from "next/dynamic"
import { formatNumber } from "@/utils/format"
import { format, getDay, parseISO } from "date-fns"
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
} from "@/components/kit/contribution-graph"
import { SOCIAL } from "@/features/portfolio/data/social-links"

// The 3D city loads its scene only when a visitor asks for it.
const ContributionSkyline = dynamic(
  () => import("./skyline").then((mod) => mod.ContributionSkyline),
  { ssr: false, loading: () => <GitHubContributionFallback /> }
)

type GraphView = "3d" | "flat"

/** Split at the start of a calendar week so every band uses the same rows. */
function splitCalendar(data: Activity[], bandCount: number) {
  if (data.length === 0) return []
  const startDay = getDay(parseISO(data[0].date))
  const weeks = Math.ceil((startDay + data.length) / 7)
  const bandLength = Math.ceil(weeks / bandCount) * 7
  return Array.from({ length: bandCount }, (_, index) =>
    data.slice(
      Math.max(0, index * bandLength - startDay),
      (index + 1) * bandLength - startDay
    )
  ).filter((band) => band.length > 0)
}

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
  const phoneBands = useMemo(() => splitCalendar(data, 4), [data])
  const tabletBands = useMemo(() => splitCalendar(data, 2), [data])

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

  const renderBand = (band: Activity[]) => (
    <ContributionGraph
      key={band[0].date}
      data={band}
      blockSize={16}
      blockMargin={4}
      blockRadius={3}
    >
      <ContributionGraphCalendar className="*:h-auto *:max-w-full **:data-[slot=month-labels]:text-muted-foreground">
        {block}
      </ContributionGraphCalendar>
    </ContributionGraph>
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

            <div className="space-y-3 sm:hidden" aria-hidden>
              {phoneBands.map(renderBand)}
            </div>
            <div className="hidden space-y-4 sm:block lg:hidden" aria-hidden>
              {tabletBands.map(renderBand)}
            </div>
          </div>
        )}

        {view === "flat" && (
          <p
            id={dayLineId}
            role="status"
            className="type-label text-foreground tabular-nums"
          >
            {day.count} contribution{day.count === 1 ? "" : "s"} on{" "}
            {format(parseISO(day.date), "EEE d MMM yyyy")}
          </p>
        )}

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
