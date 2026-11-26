import { addQueryParams } from "@/utils/url"

import { UTM_PARAMS } from "@/config/site"
import { cn } from "@/lib/utils"

import type { Experience } from "../../types/experiences"
import { ExperiencePositionItem } from "./experience-position-item"

/**
 * One company on the date spine: the years on the left, a square on the
 * spine (saffron for the current role), the company and its roles on the
 * right.
 */
export function ExperienceItem({ experience }: { experience: Experience }) {
  const starts = experience.positions.map((p) => p.employmentPeriod.start)
  const ends = experience.positions.map((p) => p.employmentPeriod.end)
  const start = starts.at(-1) ?? ""
  const end = ends.some((value) => !value) ? "now" : ends[0]

  return (
    <SpineEntry
      id={`experience-${experience.id}`}
      dates={`${yearOf(start)} – ${end === "now" ? "now" : yearOf(end ?? "")}`}
      isCurrent={experience.isCurrentEmployer}
    >
      <h3 className="type-display text-display-s">
        {experience.companyWebsite ? (
          <a
            className="underline-offset-4 hover:underline"
            href={addQueryParams(experience.companyWebsite, UTM_PARAMS)}
            target="_blank"
            rel="noopener"
          >
            {experience.companyName}
          </a>
        ) : (
          experience.companyName
        )}
      </h3>

      {experience.location && experience.locationType && (
        <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">
          {experience.location} · {experience.locationType}
        </p>
      )}

      <div className="mt-6 space-y-8">
        {experience.positions.map((position) => (
          <ExperiencePositionItem key={position.id} position={position} />
        ))}
      </div>
    </SpineEntry>
  )
}

/** A row on the date spine. Shared by roles and education. */
export function SpineEntry({
  id,
  dates,
  label,
  isCurrent,
  isLast,
  children,
}: {
  id: string
  dates: string
  label?: string
  isCurrent?: boolean
  /** The spine ends at the last entry's square. */
  isLast?: boolean
  children: React.ReactNode
}) {
  return (
    <li
      id={id}
      className="grid scroll-mt-24 gap-y-2 md:grid-cols-8 md:gap-x-(--gap-columns) lg:grid-cols-12"
    >
      <p className="type-label text-muted-foreground tabular-nums md:col-span-2 md:pt-3 md:text-right lg:col-span-3">
        {label && <span className="block text-brand-strong">{label}</span>}
        {dates}
        {isCurrent && <span className="sr-only"> (current role)</span>}
      </p>
      <div
        className={cn(
          "relative pl-5 md:col-span-6 md:pl-10 lg:col-span-8",
          !isLast && "pb-10 md:pb-14 lg:pb-16"
        )}
      >
        <span
          className={cn(
            "absolute top-0 left-0 w-px bg-rule-2",
            isLast ? "h-5" : "bottom-0"
          )}
          aria-hidden
        />
        <span
          className={cn(
            "absolute top-4 left-0 size-2.5 -translate-x-1/2 ring-4 ring-background",
            isCurrent ? "bg-brand" : "bg-rule-2"
          )}
          aria-hidden
        />
        {children}
      </div>
    </li>
  )
}

function yearOf(value: string) {
  return value.split(".").at(-1) ?? value
}
