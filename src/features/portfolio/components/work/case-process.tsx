import Image from "next/image"

import { cn } from "@/lib/utils"
import { XRayFileLabel } from "@/components/x-ray/x-ray-file-label"

import type { Work } from "../../types/work"

/** The step the seam stands before: the human checkpoint. */
const CHECKPOINT_STEP = "Human review"

/**
 * How a pipeline runs, as stations along a line, one lane per flow. Every
 * step's detail is set in text, so nothing hides behind a hover. The seam
 * stands between "Anonymise" and "Human review": the one step a person does.
 *
 * Narrow containers stack each lane; from 48rem the stations run left to
 * right. Used by the case opener and by the case dialog.
 */
export function CaseProcess({
  process,
  className,
}: {
  process: NonNullable<Work["process"]>
  className?: string
}) {
  return (
    <div className={cn("@container space-y-10", className)}>
      {process.lanes.map((lane, laneIndex) => (
        <div key={lane.title}>
          <p className="type-label text-muted-foreground">
            {String(laneIndex + 1).padStart(2, "0")} · {lane.title}
          </p>
          <ol
            className="mt-4 grid gap-x-5 @3xl:auto-cols-fr @3xl:grid-flow-col"
            aria-label={lane.title}
          >
            {lane.steps.map((step, stepIndex) => {
              const isCheckpoint = step.title === CHECKPOINT_STEP
              const isLast = stepIndex === lane.steps.length - 1
              return (
                <li
                  key={step.title}
                  className={cn(
                    "relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 pb-6 @3xl:block @3xl:pb-0",
                    isCheckpoint && "mt-8 @3xl:mt-0 @3xl:pt-0"
                  )}
                >
                  {/* The line between stations. */}
                  {!isLast && (
                    <span
                      className="absolute top-7 bottom-0 left-3.5 w-px -translate-x-1/2 bg-rule-2 @3xl:top-3.5 @3xl:-right-5 @3xl:bottom-auto @3xl:left-7 @3xl:h-px @3xl:w-auto @3xl:translate-x-0"
                      aria-hidden
                    />
                  )}

                  {isCheckpoint && (
                    <>
                      {/* The seam: horizontal in a stack, vertical in a row. */}
                      <span
                        className="absolute -top-5 right-0 -left-(--gutter) h-[3px] bg-brand-2 @3xl:-top-3 @3xl:right-auto @3xl:bottom-0 @3xl:-left-2.5 @3xl:h-auto @3xl:w-[3px] @3xl:-translate-x-1/2"
                        aria-hidden
                      />
                    </>
                  )}

                  <span
                    className={cn(
                      "relative z-1 flex size-7 items-center justify-center rounded-full border type-label tabular-nums",
                      isCheckpoint
                        ? "border-[1.5px] border-ink bg-brand text-brand-foreground"
                        : "border-rule-2 bg-background text-muted-foreground"
                    )}
                  >
                    {stepIndex + 1}
                  </span>

                  <div className="@3xl:mt-4 @3xl:pr-2">
                    <p
                      className={cn(
                        "text-[0.9375rem] font-semibold",
                        isLast && laneIndex === process.lanes.length - 1
                          ? "text-brand-strong"
                          : "text-foreground"
                      )}
                    >
                      {step.title}
                      {isCheckpoint && (
                        <span className="ml-2 inline-block rounded-full border border-ink bg-brand px-2 py-px align-[0.1em] type-label text-[0.6875rem] font-medium text-brand-foreground">
                          a person
                          <XRayFileLabel file="case-process.tsx" />
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-pretty text-muted-foreground">
                      {step.detail}
                    </p>
                    {/* In a stack there is room to show the step itself. */}
                    {isCheckpoint && process.checkpointShot && (
                      <Image
                        src={process.checkpointShot.src}
                        alt={process.checkpointShot.alt}
                        sizes="92vw"
                        className="mt-3 h-auto w-full rounded-[4px] outline-1 -outline-offset-1 outline-rule-2 @3xl:hidden"
                      />
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      ))}
    </div>
  )
}
