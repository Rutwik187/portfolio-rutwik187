"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

import type { ReviewPart } from "../../types/work"

const DECODE_MS = 420

export function CaseReview({
  passage,
  step,
  run,
}: {
  passage: ReviewPart[]
  step: number
  run: number
}) {
  const edits = passage.filter((part) => typeof part !== "string")

  return edits.map((edit, index) => {
    const replaced = step > index
    return (
      <div
        key={edit.before}
        className="grid min-w-0 grid-cols-[minmax(0,1fr)_max(50%,8.5rem)] items-center gap-2"
      >
        <span
          className={cn(
            "relative max-w-full justify-self-start truncate text-sm/tight text-ink-2 lg:text-seam/tight",
            replaced && "text-muted-foreground"
          )}
        >
          {edit.before}
          <span
            className={cn(
              "absolute inset-x-0 top-1/2 h-px origin-left bg-ballpoint motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out",
              !replaced && "scale-x-0"
            )}
          />
        </span>
        <span
          className={cn(
            "min-w-0 rounded-md text-[0.8125rem]/5 font-semibold whitespace-nowrap lg:text-sm",
            !replaced && "bg-paper-2"
          )}
        >
          <span
            data-drawn={replaced ? "" : undefined}
            className="inline-block rounded-xs highlighter"
          >
            <DecodedText
              key={run}
              text={edit.after}
              isShown={replaced}
              isAnimated={run > 0 && step <= edits.length}
            />
          </span>
        </span>
      </div>
    )
  })
}

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+="

/**
 * Text that decodes in, left to right, out of random glyphs (after React
 * Bits' Decrypted Text). The real text holds the room the whole time, so
 * the line never reflows; the glyphs sit on top of it.
 */
function DecodedText({
  text,
  isShown,
  isAnimated,
}: {
  text: string
  isShown: boolean
  /** False under reduced motion and once the review is done. */
  isAnimated: boolean
}) {
  const [glyphs, setGlyphs] = useState("")
  const [isDecoded, setIsDecoded] = useState(false)

  useEffect(() => {
    if (!isShown || !isAnimated) return
    let frame = 0
    let last = 0
    const started = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - started) / DECODE_MS, 1)
      if (progress >= 1) {
        setIsDecoded(true)
        return
      }
      // A new set of glyphs about every 50ms reads as decoding, not noise.
      if (now - last > 50) {
        last = now
        setGlyphs(cipher(text, Math.floor(progress * text.length)))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isShown, isAnimated, text])

  const isReadable = isShown && (isDecoded || !isAnimated)
  const isDecoding = isShown && !isReadable

  return (
    <span className="relative">
      <span
        className={
          isReadable ? "text-ink dark:text-brand-strong" : "text-transparent"
        }
      >
        {text}
      </span>
      {isDecoding && (
        <span className="absolute inset-y-0 left-0 text-brand-strong">
          {glyphs}
        </span>
      )}
    </span>
  )
}

/** The first `revealed` characters of the text, then random glyphs. */
function cipher(text: string, revealed: number) {
  return text
    .split("")
    .map((char, index) =>
      index < revealed || char === " "
        ? char
        : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    )
    .join("")
}
