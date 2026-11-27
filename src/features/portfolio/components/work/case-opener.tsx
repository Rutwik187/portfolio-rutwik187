import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { XRayFileLabel } from "@/components/x-ray/x-ray-file-label"

import type { Work } from "../../types/work"
import { CaseCheckpoint } from "./case-checkpoint"
import { CaseCover } from "./case-cover"
import { CaseOpenButton } from "./case-open-button"
import { CaseVignette } from "./case-vignette"

export function CaseOpener({
  work,
  number,
  total,
}: {
  work: Work
  number: number
  total: number
}) {
  const proof = work.highlights[work.checkpoint.highlight]
  const titleId = `case-${work.id}-title`
  const link = work.links[0]
  const types = [
    ...(work.kind === "AI" ? ["AI"] : []),
    "Web app",
    ...(work.kind === "Mobile" ? ["Mobile app"] : []),
  ]

  return (
    <article
      id={`case-${work.id}`}
      aria-labelledby={titleId}
      className="grid scroll-mt-16 gap-y-2 overflow-clip rounded-2xl border border-rule-2 bg-card p-3.5 sm:p-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-[auto_auto_1fr] md:gap-x-5 lg:gap-x-8 lg:rounded-3xl lg:p-7"
    >
      <div className="min-w-0 md:col-start-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="mr-1 font-mono text-xs font-medium tracking-wide text-brand-strong">
            <span className="sr-only">Project </span>
            {String(number).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          {types.map((type) => (
            <span
              key={type}
              className="rounded-full border border-rule bg-paper-2 px-2.5 py-0.5 text-xs font-medium text-ink-2"
            >
              {type}
            </span>
          ))}
        </div>

        <h3
          id={titleId}
          className="mt-2 type-display text-display-s text-balance"
        >
          {work.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {work.client} · {work.year}
        </p>
        <p className="mt-2 max-w-[42ch] text-[0.9375rem]/[1.5] text-pretty text-muted-foreground lg:mt-3 lg:text-base/[1.55]">
          “{work.brief}”
        </p>
      </div>

      <CaseCheckpoint className="relative z-10 flex h-9 items-center md:col-start-1 md:row-start-2">
        <p className="relative flex min-h-8 items-center rounded-full border-[1.5px] border-ink bg-brand px-3.5 type-label text-brand-foreground">
          <span className="sr-only">Checkpoint: </span>
          {work.checkpoint.label}
          <XRayFileLabel file="case-opener.tsx" />
        </p>
      </CaseCheckpoint>

      <div className="min-w-0 md:col-start-2 md:row-span-3 md:row-start-1 md:self-center">
        <CaseCover demo={work.demo} />
      </div>

      <div className="min-w-0 md:col-start-1 md:row-start-3">
        <p className="max-w-[42ch] text-base/normal text-pretty text-foreground lg:text-lead">
          {proof}
        </p>

        <CaseVignette data={work.vignette} className="mt-3 max-w-[42ch]" />

        <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-0.5">
          <CaseOpenButton id={work.id} title={work.title} />
          {link && (
            <a
              href={addQueryParams(link.href, UTM_PARAMS)}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-1 text-[0.9375rem] text-muted-foreground underline decoration-rule-2 underline-offset-4 hover:text-foreground hover:decoration-brand-2"
            >
              {link.label}
              <ArrowUpRightIcon className="size-4" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
