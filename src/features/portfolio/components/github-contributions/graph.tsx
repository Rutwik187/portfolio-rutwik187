"use client"

import { use, useId, useMemo, useState } from "react"
import Image from "next/image"
import panorama from "@/assets/landscapes/valley.webp"
import { formatNumber } from "@/utils/format"
import { format, parseISO } from "date-fns"
import {
  ArrowUpRight,
  Boxes,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Flame,
  GitCommitHorizontal,
  Grid3X3,
  LoaderIcon,
  Orbit,
  Trophy,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { GitHubIcon } from "@/components/icons"
import type { Activity } from "@/components/kit/contribution-graph"
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphLegend,
  useContributionGraph,
} from "@/components/kit/contribution-graph"
import { SOCIAL } from "@/features/portfolio/data/social-links"

import { SectionHead } from "../section-head"
import { getHighlights } from "./highlights"
import { ContributionOrbit } from "./orbit"
import { ContributionSkyline } from "./skyline"
import styles from "./skyline.module.css"

const VIEWS = [
  { value: "3d", label: "Skyline", icon: Boxes },
  { value: "flat", label: "Calendar", icon: Grid3X3 },
  { value: "orbit", label: "Orbit", icon: Orbit },
] as const

type GraphView = (typeof VIEWS)[number]["value"]

export function GitHubContributionGraph({
  contributions,
}: {
  contributions: Promise<Activity[]>
}) {
  const data = use(contributions)
  const [view, setView] = useState<GraphView>("3d")
  const [supportsSkyline, setSupportsSkyline] = useState(true)
  // One selected day, shared by all three views: the latest by default.
  const [selected, setSelected] = useState(Math.max(data.length - 1, 0))
  const headingId = useId()
  const dayLineId = useId()
  const indexByDate = useMemo(
    () => new Map(data.map((activity, index) => [activity.date, index])),
    [data]
  )
  if (data.length === 0)
    return (
      <>
        <SectionHead id={headingId} href="#github" title="GitHub activity" />
        <p className="flex flex-wrap items-center gap-2 pt-6 text-sm">
          <GitHubIcon className="size-5" aria-hidden />
          View my work on GitHub <ProfileLink />
        </p>
        <div className="relative mt-5 aspect-4/1 min-h-40">
          <Image
            src={panorama}
            alt=""
            fill
            unoptimized
            className={styles.backdrop}
          />
        </div>
      </>
    )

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
    <figure aria-labelledby={headingId} className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <SectionHead id={headingId} href="#github" title="GitHub activity" />
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-ink">
            <ProfileLink />
            <span>
              {format(parseISO(data[0].date), "d MMM yyyy")} –{" "}
              {format(parseISO(data[data.length - 1].date), "d MMM yyyy")}
            </span>
          </div>
        </div>
        <ViewSwitch
          view={view}
          onChange={setView}
          supportsSkyline={supportsSkyline}
        />
      </div>
      <ContributionGraph
        className="mt-5 w-full gap-5"
        data={data}
        blockSize={20}
        blockMargin={4}
        blockRadius={3}
        aria-label="GitHub contributions"
      >
        {view === "orbit" ? (
          <ContributionOrbit
            selected={selected}
            onSelect={setSelected}
            onKeyDown={onKeyDown}
          />
        ) : (
          <>
            <div
              role="group"
              tabIndex={0}
              aria-label="Contributions by day. Up and down move by day, left and right by week."
              aria-describedby={dayLineId}
              onKeyDown={onKeyDown}
              className="rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {view === "3d" ? (
                <ContributionSkyline
                  day={day}
                  onSelect={(date) =>
                    setSelected(indexByDate.get(date) ?? selected)
                  }
                  onUnsupported={() => {
                    setSupportsSkyline(false)
                    setView("flat")
                  }}
                />
              ) : (
                <>
                  <ContributionGraphCalendar
                    className="*:h-auto *:w-full **:data-[slot=month-labels]:text-muted-foreground max-lg:hidden"
                    title="GitHub contributions"
                    aria-hidden
                  >
                    {block}
                  </ContributionGraphCalendar>
                  <CompactCalendar>{block}</CompactCalendar>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-between">
              <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
                <button
                  type="button"
                  aria-label="Previous day"
                  disabled={selected === 0}
                  onClick={() => setSelected(selected - 1)}
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-rule-2 hover:bg-paper-3 disabled:opacity-30"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <p
                  id={dayLineId}
                  role="status"
                  className="flex flex-col items-center text-sm tabular-nums sm:w-76 sm:flex-row sm:justify-center sm:gap-3"
                >
                  <span className="font-mono text-xs text-muted-ink">
                    {format(parseISO(day.date), "EEE, d MMM yyyy")}
                  </span>
                  <span className="font-medium">
                    {day.count} contribution{day.count === 1 ? "" : "s"}
                  </span>
                </p>
                <button
                  type="button"
                  aria-label="Next day"
                  disabled={selected === data.length - 1}
                  onClick={() => setSelected(selected + 1)}
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-rule-2 hover:bg-paper-3 disabled:opacity-30"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
              {view === "flat" && (
                <ContributionGraphLegend
                  className="mx-auto text-xs sm:mr-0"
                  aria-hidden
                />
              )}
              {view === "3d" && (
                <span className="text-xs text-muted-ink md:text-sm">
                  <span className="md:hidden">
                    Swipe to explore · One building per day
                  </span>
                  <span className="hidden md:inline">
                    One building per day. Taller means more contributions.
                  </span>
                </span>
              )}
            </div>
            <YearStats />
          </>
        )}
      </ContributionGraph>
    </figure>
  )
}

function ProfileLink() {
  return (
    <a
      href={SOCIAL.github.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 font-medium text-ink hover:underline hover:underline-offset-4"
    >
      @{SOCIAL.github.handle} <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  )
}

function YearStats() {
  const { data, totalCount } = useContributionGraph()
  const { activeDays, longest, peak } = useMemo(
    () => getHighlights(data),
    [data]
  )
  const records = [
    {
      icon: GitCommitHorizontal,
      label: "Contributions",
      value: formatNumber(totalCount),
    },
    {
      icon: CalendarDays,
      label: "Active days",
      value: formatNumber(activeDays),
    },
    {
      icon: Flame,
      label: "Longest streak",
      value: longest,
      unit: longest === 1 ? "day" : "days",
    },
    {
      icon: Trophy,
      label: "Busiest day",
      value: data[peak].count,
      unit: totalCount ? format(parseISO(data[peak].date), "d MMM") : "",
    },
  ]
  return (
    <dl className="mt-2 grid grid-cols-2 gap-y-6 border-t border-rule-2 pt-6 sm:grid-cols-4">
      {records.map(({ icon: Icon, label, value, unit }) => (
        <div
          key={label}
          className="even:border-l even:border-rule-2 even:pl-5 sm:not-first:border-l sm:not-first:border-rule-2 sm:not-first:pl-[3.5vw]"
        >
          <dt className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-muted-ink md:text-[0.9375rem]">
            <Icon
              className="size-4 text-brand-strong md:size-5"
              strokeWidth={1.8}
              aria-hidden
            />
            {label}
          </dt>
          <dd className="mt-1.5 flex items-baseline gap-2 type-display text-3xl tabular-nums md:text-4xl lg:text-5xl">
            {value}
            {unit && (
              <span className="font-mono text-xs font-normal tracking-normal text-muted-ink md:text-sm">
                {unit}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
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

function ViewSwitch({
  view,
  onChange,
  supportsSkyline,
}: {
  supportsSkyline: boolean
  view: GraphView
  onChange: (view: GraphView) => void
}) {
  return (
    <div
      role="group"
      aria-label="Graph view"
      className="flex items-center rounded-full border border-rule-2 p-1 text-sm max-sm:w-full"
    >
      {VIEWS.filter(({ value }) => value !== "3d" || supportsSkyline).map(
        ({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={view === value}
            className={cn(
              "flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 font-medium transition-colors sm:px-4",
              view === value
                ? "bg-ink text-paper"
                : "text-muted-ink hover:text-ink"
            )}
            onClick={() => onChange(value)}
          >
            <Icon
              className="size-4 max-[23rem]:hidden"
              strokeWidth={1.7}
              aria-hidden
            />
            {label}
          </button>
        )
      )}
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
