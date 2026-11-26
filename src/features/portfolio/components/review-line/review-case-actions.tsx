"use client"

import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react"

import { WORK } from "../../data/work"
import { useOpenWork } from "../work/use-open-work"

const HUB = WORK[0]
const REVIEW_SHOT = Math.max(
  0,
  HUB.shots.findIndex((shot) => shot.src.src.includes("anonymised"))
)

/** The two ways on from the hero: the full case, and the search pipeline. */
export function ReviewCaseActions() {
  const openWork = useOpenWork()

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-1">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => openWork(HUB.id, "hero", REVIEW_SHOT)}
        className="group/case inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-foreground underline decoration-rule-2 underline-offset-4 hover:decoration-brand-2"
      >
        View the case study
        <ArrowUpRightIcon className="size-4 text-brand-strong" aria-hidden />
      </button>
      <a
        href="#knowledge-hub-process"
        className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-muted-foreground underline decoration-rule-2 underline-offset-4 hover:text-foreground hover:decoration-brand-2"
      >
        How the search works
        <ArrowDownRightIcon className="size-4" aria-hidden />
      </a>
    </div>
  )
}
