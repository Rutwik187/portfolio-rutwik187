import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { XRayFileLabel } from "@/components/x-ray/x-ray-file-label"

import type { Work } from "../../types/work"
import { CaseEvidence } from "./case-evidence"
import { CaseOpenButton } from "./case-open-button"
import { CaseProcess } from "./case-process"
import { CaseProcessDisclosure } from "./case-process-disclosure"
import { CaseProof } from "./case-proof"

/** Reviewer's ink in the left margin of the widest screens. */
const MARGIN_NOTES: Record<string, string> = {
  "knowledge-hub": "for Quantum CS",
  govats: "for Govats seva",
  prathamesh: "for Prathamesh Group",
  disha: "for NISAU, UK",
  priyam: "for Priyam IT",
  "high-octane": "for High Octane",
}

/**
 * One case, in three parts. The request side, on ruled paper: what the client
 * brought. The seam: the checkpoint, the step Rutwik put between a person and
 * the outcome. The shipped side: the proof sentence and the real screens.
 *
 * The seam sits in the same column gap for all six cases, so the section
 * reads as one saffron line from the first case to the last.
 */
export function CaseOpener({ work, index }: { work: Work; index: number }) {
  const number = String(index + 1).padStart(2, "0")
  const proof = work.highlights[work.checkpoint.highlight]
  const titleId = `case-${work.id}-title`
  const link = work.links[0]

  return (
    <article
      id={`case-${work.id}`}
      aria-labelledby={titleId}
      className="relative grid scroll-mt-20 gap-y-6 border-t border-rule py-12 [--grid-cols:4] [--seam-cols:4] first:border-t-0 md:grid-cols-8 md:gap-x-(--gap-columns) md:py-16 md:[--grid-cols:8] md:[--seam-cols:3] lg:grid-cols-12 lg:py-20 lg:[--grid-cols:12] lg:[--seam-cols:4] 3xl:grid-cols-16 3xl:[--grid-cols:16] 3xl:[--seam-cols:6]"
    >
      {/* The seam's segment for this case, in the column gap. */}
      <span
        className="absolute inset-y-0 left-[calc((100%-(var(--grid-cols)-1)*var(--gap-columns))/var(--grid-cols)*var(--seam-cols)+(var(--seam-cols)-0.5)*var(--gap-columns))] w-[3px] draw-y -translate-x-1/2 bg-brand-2 max-md:hidden"
        aria-hidden
      />

      <p
        className="hidden -rotate-3 self-start pt-24 ink 3xl:col-span-2 3xl:block"
        aria-hidden
      >
        {MARGIN_NOTES[work.id]}, {work.year} →
      </p>

      {/* Request side */}
      <div className="md:col-span-3 lg:col-span-4 3xl:col-span-4">
        <div className="lg:sticky lg:top-[calc(var(--header-height)+2.5rem)]">
          <p className="type-label text-muted-foreground">
            <span className="text-brand-strong">{number}</span> · {work.kind} ·{" "}
            {work.year}
          </p>
          <h3
            id={titleId}
            className="mt-3 type-display text-display-s text-balance"
          >
            {work.title}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">
            {work.client}
            {work.role && <span className="max-lg:hidden"> · {work.role}</span>}
          </p>

          <div className="mt-5 rounded-[4px] border border-rule ruled px-4 pt-1.75 pb-2 [--ruled-offset:0px]">
            <p className="type-label text-[0.75rem]/[28px] text-muted-foreground">
              The brief
            </p>
            <p className="text-[1rem]/[28px] text-pretty text-ink">
              {work.brief}
            </p>
          </div>
        </div>
      </div>

      {/* The checkpoint: a horizontal seam on phones, a flag on the line above. */}
      <div
        className="relative -mx-(--gutter) flex h-11 items-center md:hidden"
        aria-hidden
      >
        <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-brand-2" />
        <span className="relative ml-(--gutter) flex h-9 items-center rounded-full border-[1.5px] border-ink bg-brand px-3.5 type-label text-brand-foreground">
          {work.checkpoint.label}
        </span>
      </div>

      {/* Shipped side */}
      <div className="min-w-0 md:col-span-5 lg:col-span-8 3xl:col-span-10">
        <p className="relative -ml-[calc(var(--gap-columns)/2+1.5px)] hidden h-9 w-fit items-center rounded-r-full border-[1.5px] border-l-0 border-ink bg-brand pr-4 pl-[calc(var(--gap-columns)/2+0.75rem)] type-label text-brand-foreground md:flex">
          <span className="sr-only">Checkpoint: </span>
          {work.checkpoint.label}
          <XRayFileLabel file="case-opener.tsx" />
        </p>

        <p className="max-w-[46ch] text-lead text-pretty text-foreground md:mt-6">
          {proof}
        </p>

        <div className="mt-8 space-y-3">
          {work.id === "prathamesh" && (
            <div className="mb-6 max-w-xl">
              <CaseProof />
            </div>
          )}
          <CaseEvidence work={work} />
          <p className="max-w-[60ch] text-sm text-pretty text-muted-foreground">
            {work.evidenceCaption}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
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

        {work.process && (
          <div className="mt-10 border-t border-rule pt-4">
            <CaseProcessDisclosure summary="How the search works">
              <p className="mb-8 max-w-[60ch] text-[0.9375rem] text-pretty text-muted-foreground">
                Retrieval-augmented generation (RAG): find the passages that
                matter first, then write the answer from them, with a numbered
                source for each.
              </p>
              <CaseProcess process={work.process} />
            </CaseProcessDisclosure>
          </div>
        )}
      </div>
    </article>
  )
}
