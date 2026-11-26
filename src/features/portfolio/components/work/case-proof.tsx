"use client"

import { useEffect, useRef, useState } from "react"
import { RotateCcwIcon } from "lucide-react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

const GUESTS = 20
/** The one request that wins the room, in the grid's reading order. */
const WINNER = 13

type Phase = "result" | "racing"

/**
 * The Prathamesh concurrency test as a figure: twenty booking requests race
 * for the last room-night, and exactly one wins. "Replay the test" runs the
 * picture again; it is the same result every time, which is the point.
 */
export function CaseProof() {
  const [phase, setPhase] = useState<Phase>("result")
  const [runs, setRuns] = useState(0)
  const [status, setStatus] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => () => clearTimeout(timer.current), [])

  const replay = () => {
    clearTimeout(timer.current)
    setRuns((count) => count + 1)
    const done = () => {
      setPhase("result")
      setStatus("Twenty requests for one room. One booking confirmed.")
    }
    if (prefersReducedMotion) return done()
    setStatus("")
    setPhase("racing")
    timer.current = setTimeout(done, 420)
  }

  return (
    <figure className="grid items-end gap-x-8 gap-y-5 rounded-[4px] border border-rule ruled p-5 [--ruled-offset:-0.25rem] sm:grid-cols-[auto_minmax(0,1fr)]">
      <div
        className="grid grid-cols-5 gap-1.5"
        role="img"
        aria-label="Twenty booking requests, one confirmed"
      >
        {Array.from({ length: GUESTS }, (_, index) => {
          const isWinner = index === WINNER
          return (
            <span
              key={`${runs}-${index}`}
              className={cn(
                "size-4.5 rounded-[3px] border-[1.5px] transition-colors sm:size-5",
                phase === "racing"
                  ? "border-ink bg-ink duration-150"
                  : isWinner
                    ? "border-ink bg-brand duration-440"
                    : "border-rule-2 bg-transparent duration-440"
              )}
            />
          )
        })}
      </div>

      <div className="flex items-end gap-4">
        <span
          className="type-display text-figure leading-[0.8] text-brand-strong tabular-nums"
          aria-hidden
        >
          1
        </span>
        <figcaption className="max-w-[24ch] pb-1 text-[0.9375rem]/[1.4] text-pretty text-ink-2">
          One room left. Twenty requests. One booking.
          <span className="mt-1 block type-label text-muted-foreground">
            From the test suite: all twenty at once
          </span>
        </figcaption>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-rule pt-3 sm:col-span-2">
        <button
          type="button"
          data-replay-test
          onClick={replay}
          className="inline-flex min-h-11 items-center gap-2 type-label text-foreground underline decoration-rule-2 underline-offset-4 hover:decoration-brand-2"
        >
          <RotateCcwIcon className="size-3.5" aria-hidden />
          Replay the test
        </button>
        <p className="sr-only" aria-live="polite">
          {status}
        </p>
      </div>
    </figure>
  )
}
