import Image from "next/image"

import { cn } from "@/lib/utils"
import { XRayFileLabel } from "@/components/x-ray/x-ray-file-label"

import type { Work } from "../../types/work"

/** The step that a person does. */
const CHECKPOINT_STEP = "Human review"

/**
 * How a pipeline runs, as stations along a line, one lane per flow. Every
 * step's detail is set in text, so nothing hides behind a hover. The one step
 * that a person does is marked with the sun.
 *
 * Narrow containers stack each lane; from 48rem the stations run left to
 * right.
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
          <p className="type-name text-title">{lane.title}</p>
          <ol
            className="mt-5 grid gap-x-6 @3xl:auto-cols-fr @3xl:grid-flow-col"
            aria-label={lane.title}
          >
            {lane.steps.map((step, stepIndex) => {
              const isCheckpoint = step.title === CHECKPOINT_STEP
              const isLast = stepIndex === lane.steps.length - 1
              return (
                <li
                  key={step.title}
                  className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 pb-6 @3xl:block @3xl:pb-0"
                >
                  {/* The line between stations. */}
                  {!isLast && (
                    <span
                      className="absolute top-8 bottom-0 left-4 w-px -translate-x-1/2 bg-rule-2 @3xl:top-4 @3xl:-right-6 @3xl:bottom-auto @3xl:left-8 @3xl:h-px @3xl:w-auto @3xl:translate-x-0 @3xl:-translate-y-1/2"
                      aria-hidden
                    />
                  )}

                  <span
                    className={cn(
                      "relative z-1 flex size-8 items-center justify-center rounded-full border text-seam font-medium tabular-nums",
                      isCheckpoint
                        ? "border-brand bg-brand text-brand-foreground"
                        : "border-rule-2"
                    )}
                  >
                    {stepIndex + 1}
                  </span>

                  <div className="@3xl:mt-4 @3xl:pr-2">
                    <p
                      className={cn(
                        "text-[1.0625rem]/snug font-medium",
                        isLast && laneIndex === process.lanes.length - 1
                          ? "text-brand-strong"
                          : "text-foreground"
                      )}
                    >
                      {step.title}
                      {isCheckpoint && (
                        <span className="ml-2 inline-block rounded-full bg-brand px-2.5 py-px align-[0.05em] text-sm font-medium whitespace-nowrap text-brand-foreground">
                          a person
                          <XRayFileLabel file="case-process.tsx" />
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-pretty text-muted-ink">
                      {step.detail}
                    </p>
                    {/* In a stack there is room to show the step itself. */}
                    {isCheckpoint && process.checkpointShot && (
                      <Image
                        src={process.checkpointShot.src}
                        alt={process.checkpointShot.alt}
                        sizes="92vw"
                        className="mt-3 h-auto w-full rounded-lg outline-1 -outline-offset-1 outline-rule @3xl:hidden"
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
