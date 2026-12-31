"use client"

import { use, useId, useMemo, useState } from "react"
import { formatNumber } from "@/utils/format"
import { format, parseISO } from "date-fns"
import {
  ArrowUpRight,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  Orbit,
} from "lucide-react"

import { cn } from "@/lib/utils"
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
import styles from "./github.module.css"
import { getHighlights } from "./highlights"
import { ContributionOrbit } from "./orbit"
import { ContributionSkyline, SkylineBackdrop } from "./skyline"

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
        <div className={styles.head}>
          <div>
            <SectionHead
              id={headingId}
              href="#github"
              title="GitHub activity"
            />
            <p className={styles.meta}>
              View my work on GitHub <ProfileLink />
            </p>
          </div>
        </div>
        <div className="relative mt-5 aspect-3/1 min-h-40">
          <SkylineBackdrop />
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
      <div className={styles.head}>
        <div>
          <SectionHead id={headingId} href="#github" title="GitHub activity" />
          <p className={styles.meta}>
            <ProfileLink />
            <span>
              {format(parseISO(data[0].date), "d MMM yyyy")} –{" "}
              {format(parseISO(data[data.length - 1].date), "d MMM yyyy")}
            </span>
          </p>
        </div>
        <ViewSwitch
          view={view}
          onChange={setView}
          supportsSkyline={supportsSkyline}
        />
      </div>
      <ContributionGraph
        className="w-full gap-0"
        data={data}
        blockSize={20}
        blockMargin={4}
        blockRadius={0}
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
              className="outline-none focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring"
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
                <div className={styles.calendar}>
                  <ContributionGraphCalendar
                    className="*:h-auto *:w-full **:data-[slot=month-labels]:text-muted-foreground max-lg:hidden"
                    title="GitHub contributions"
                    aria-hidden
                  >
                    {block}
                  </ContributionGraphCalendar>
                  <CompactCalendar>{block}</CompactCalendar>
                </div>
              )}
            </div>

            <div className={styles.day}>
              <div className={styles.step}>
                <button
                  type="button"
                  aria-label="Previous day"
                  disabled={selected === 0}
                  onClick={() => setSelected(selected - 1)}
                >
                  <ChevronLeft />
                </button>
                <p id={dayLineId} role="status">
                  {format(parseISO(day.date), "EEE, d MMM yyyy")}{" "}
                  <strong>
                    {day.count} contribution{day.count === 1 ? "" : "s"}
                  </strong>
                </p>
                <button
                  type="button"
                  aria-label="Next day"
                  disabled={selected === data.length - 1}
                  onClick={() => setSelected(selected + 1)}
                >
                  <ChevronRight />
                </button>
              </div>
              {view === "flat" && (
                <ContributionGraphLegend className="text-base" aria-hidden />
              )}
              {view === "3d" && (
                <span className={styles.hint}>
                  <span className="md:hidden">
                    Swipe to explore. One building per day.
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
      className={styles.profile}
    >
      @{SOCIAL.github.handle} <ArrowUpRight aria-hidden />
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
    { label: "Contributions", value: formatNumber(totalCount) },
    { label: "Active days", value: formatNumber(activeDays) },
    {
      label: "Longest streak",
      value: longest,
      unit: longest === 1 ? "day" : "days",
    },
    {
      label: "Busiest day",
      value: data[peak].count,
      unit: totalCount
        ? `on ${format(parseISO(data[peak].date), "d MMM")}`
        : "",
    },
  ]
  return (
    <dl className={styles.year}>
      {records.map(({ label, value, unit }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value}
            {unit && <span>{unit}</span>}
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
          blockRadius={0}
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
    <div role="group" aria-label="Graph view" className={styles.views}>
      {VIEWS.filter(({ value }) => value !== "3d" || supportsSkyline).map(
        ({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={view === value}
            onClick={() => onChange(value)}
          >
            <Icon className="max-[23rem]:hidden" aria-hidden />
            {label}
          </button>
        )
      )}
    </div>
  )
}
