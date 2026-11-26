"use client"

import { useId, useState } from "react"

import { cn } from "@/lib/utils"
import { XRayFileLabel } from "@/components/x-ray/x-ray-file-label"

type ProofMode = "raw" | "proof" | "reviewed"

const PROOF_MODES: { mode: ProofMode; label: string }[] = [
  { mode: "raw", label: "Raw" },
  { mode: "proof", label: "Marked" },
  { mode: "reviewed", label: "Reviewed" },
]

/**
 * Touch screens: the proof sheet. The passage comes first and shows both
 * states at once, raw words struck through and the reviewed words beside
 * them, so nothing needs a gesture. Under it the seam closes the upload, and
 * three labelled buttons on the seam switch to the raw upload or the clean
 * text. Every control keeps the same height through a font swap.
 */
export function ReviewProof({
  label,
  children,
  bleed = false,
  className,
}: {
  label: React.ReactNode
  children: React.ReactNode
  /** Runs the seam to the screen edges, on phones. */
  bleed?: boolean
  className?: string
}) {
  const [mode, setMode] = useState<ProofMode>("proof")
  const groupLabelId = useId()

  return (
    <div className={className}>
      <p className="h-5 type-label whitespace-nowrap text-muted-foreground">
        {label}
      </p>
      <div data-review-mode={mode} className="mt-3">
        {children}
      </div>

      <div
        className={cn(
          "relative flex h-12 items-center justify-between gap-2",
          bleed && "-mx-(--gutter) px-(--gutter)"
        )}
      >
        <span
          className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-brand-2"
          aria-hidden
        />
        <span
          id={groupLabelId}
          className="relative bg-background pr-2 type-label whitespace-nowrap text-foreground"
        >
          Human review
          <XRayFileLabel file="review-toggle.tsx" />
        </span>
        <div
          role="group"
          aria-labelledby={groupLabelId}
          className="relative flex shrink-0 rounded-full border border-rule-2 bg-background p-0.5"
        >
          {PROOF_MODES.map((option) => (
            <button
              key={option.mode}
              type="button"
              aria-pressed={mode === option.mode}
              onClick={() => setMode(option.mode)}
              className={cn(
                "extend-touch-target h-8 rounded-full px-2.5 type-label whitespace-nowrap transition-colors duration-150 min-[380px]:px-3",
                mode === option.mode
                  ? "bg-ink text-paper"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
