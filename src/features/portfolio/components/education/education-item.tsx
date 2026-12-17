import { PlusIcon } from "lucide-react"

import { Markdown } from "@/components/markdown"
import type { Education } from "@/features/portfolio/types/education"

export function EducationItem({ item }: { item: Education }) {
  return (
    <details id={`education-${item.id}`} className="group/education">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <span className="text-base font-medium tracking-tight text-ink-2 md:text-lg">
          {item.degree}
          <span className="mt-1 block text-sm font-normal text-muted-foreground">
            {item.school}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-7 font-mono text-sm text-muted-foreground lg:gap-14">
          <span className="max-md:hidden">
            {item.period.start} – {item.period.end ?? "Present"}
          </span>
          <span className="grid size-9 place-items-center rounded-full border border-rule-2 text-foreground group-hover/education:border-ink">
            <PlusIcon
              aria-hidden
              className="size-4 transition-transform group-open/education:rotate-45 motion-reduce:transition-none"
            />
          </span>
        </span>
      </summary>
      <div className="mt-4 text-base/relaxed text-ink-2 [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ul]:marker:text-brand">
        <span className="mb-3 block text-sm md:hidden">
          {item.period.start} – {item.period.end ?? "Present"}
        </span>
        {item.description && <Markdown>{item.description}</Markdown>}
      </div>
    </details>
  )
}
