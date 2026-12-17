import { PlusIcon } from "lucide-react"

import { Tag } from "@/components/ui/tag"
import { Markdown } from "@/components/markdown"
import type { ExperiencePosition } from "@/features/portfolio/types/experiences"

export function ExperiencePositionItem({
  company,
  position,
  location,
}: {
  company: string
  position: ExperiencePosition
  location?: string
}) {
  const { start, end } = position.employmentPeriod
  return (
    <details className="group/role section-rule" open={position.isExpanded}>
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-6 md:grid-cols-[30%_1fr_auto_auto] lg:py-7 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3 font-display text-2xl font-[660] tracking-[-0.04em] lg:text-[1.75rem]">
          {company}
          {!end && (
            <span className="size-2 rounded-full bg-brand" aria-hidden />
          )}
        </span>
        <span className="text-base font-medium tracking-tight text-ink-2 md:text-lg">
          {position.title}
        </span>
        <span className="font-mono text-[0.8125rem] text-muted-foreground sm:text-sm">
          {formatMonth(start)} – {end ? formatMonth(end) : "Present"}
        </span>
        <span className="col-start-2 row-span-3 row-start-1 ml-3 grid size-9 place-items-center rounded-full border border-rule-2 transition-colors group-hover/role:border-ink md:col-start-auto md:row-auto lg:ml-10">
          <PlusIcon
            aria-hidden
            className="size-4 transition-transform group-open/role:rotate-45 motion-reduce:transition-none"
          />
        </span>
      </summary>
      <div className="grid gap-x-4 gap-y-3 pb-8 md:grid-cols-[30%_1fr]">
        <p className="text-sm text-muted-foreground">{location}</p>
        <div>
          {position.description && (
            <div className="max-w-[68ch] text-base/relaxed text-ink-2 [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-brand">
              <Markdown>{position.description}</Markdown>
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {position.skills?.map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
        </div>
      </div>
    </details>
  )
}

function formatMonth(value: string) {
  const [month, year] = value.split(".")
  if (!year) return value
  return new Date(Number(year), Number(month) - 1, 1).toLocaleDateString(
    "en-US",
    { month: "short", year: "numeric" }
  )
}
