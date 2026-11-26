import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { XRayFileLabel } from "@/components/x-ray/x-ray-file-label"

import type { Work } from "../../types/work"
import { CaseAshLine } from "./case-ash-line"
import { CaseCover } from "./case-cover"
import { CaseOpenButton } from "./case-open-button"
import { CaseVignette } from "./case-vignette"

/**
 * One case, read top to bottom: what the client asked for, the checkpoint
 * (the step Rutwik put between a person and the outcome) on a saffron line,
 * and the proof. Each case includes a screenshot and a replayable vignette.
 */
export function CaseOpener({ work }: { work: Work }) {
  const proof = work.highlights[work.checkpoint.highlight]
  const titleId = `case-${work.id}-title`
  const link = work.links[0]

  return (
    <article
      id={`case-${work.id}`}
      aria-labelledby={titleId}
      className="grid scroll-mt-20 gap-y-3 border-t border-rule py-5 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-[auto_auto_1fr] md:gap-x-(--gap-columns) md:gap-y-0 md:py-8 lg:grid-cols-12 lg:py-9 3xl:grid-cols-16 3xl:py-12"
    >
      <div className="min-w-0 lg:col-span-5 3xl:col-span-7">
        <p className="text-sm text-muted-foreground">
          {work.client} · {work.year}
        </p>
        <h3
          id={titleId}
          className="mt-2 type-display text-display-s text-balance"
        >
          {work.title}
        </h3>
        <p className="mt-3 max-w-[42ch] text-[0.9375rem]/[1.6] text-pretty text-muted-foreground lg:text-base/[1.6]">
          “{work.brief}”
        </p>

        {/* The checkpoint: a flag on a saffron line that burns out into ash over the screen. */}
        <div className="relative mt-4 flex h-9 items-center md:-mr-(--gap-columns) lg:mt-5">
          <CaseAshLine />
          <p className="relative flex h-8 items-center rounded-full border-[1.5px] border-ink bg-brand px-3.5 type-label text-brand-foreground">
            <span className="sr-only">Checkpoint: </span>
            {work.checkpoint.label}
            <XRayFileLabel file="case-opener.tsx" />
          </p>
        </div>

        <p className="mt-3 max-w-[42ch] text-[1.0625rem]/[1.5] text-pretty text-foreground lg:mt-4 lg:text-lead">
          {proof}
        </p>
      </div>

      <div className="contents md:max-xl:col-start-2 md:max-xl:row-span-2 md:max-xl:row-start-1 md:max-xl:flex md:max-xl:min-w-0 md:max-xl:flex-col md:max-xl:gap-3 lg:max-xl:col-span-7 lg:max-xl:col-start-6">
        <div className="min-w-0 xl:col-span-7 xl:col-start-6 xl:row-span-3 xl:row-start-1 3xl:col-span-9 3xl:col-start-8">
          <CaseCover shot={work.cover} />
        </div>

        <CaseVignette
          data={work.vignette}
          className="max-md:-mt-2 xl:col-span-5 xl:mt-4 xl:max-w-[42ch] 3xl:col-span-7"
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 self-start md:pt-3 lg:col-span-5 3xl:col-span-7">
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
    </article>
  )
}
