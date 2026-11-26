"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "motion/react"

import { cn } from "@/lib/utils"
import { XRayFileLabel } from "@/components/x-ray/x-ray-file-label"

import { REVIEW_TOKENS, reviewedCountLabel, SEAM_REST } from "./review-data"

const SPRING = { type: "spring", stiffness: 260, damping: 30 } as const
const TOTAL = REVIEW_TOKENS.length

/**
 * The review desk's signature: a saffron seam across the real review
 * passage. Left of it, the details a person has replaced; right of it, the
 * raw words, circled. The seam runs behind the words, then on through an
 * unruled rail under the paper, where its grip lives. Drag the grip, or
 * focus it and use the arrow keys, Home and End.
 *
 * The slider's value changes the moment a key is pressed or the seam passes
 * a word, and only the line's movement animates. A drag writes `--seam-x`
 * and each token's `data-state` straight to the DOM, so it never re-renders
 * React mid-gesture.
 */
export function ReviewSeam({
  label,
  children,
  className,
}: {
  label: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const centresRef = useRef<{ el: HTMLElement; x: number }[]>([])
  const widthRef = useRef(0)
  const touchedRef = useRef(false)
  const draggingRef = useRef(false)
  const nudgeRef = useRef<AnimationPlaybackControls | null>(null)
  const fraction = useMotionValue(SEAM_REST)
  const prefersReducedMotion = useReducedMotion()

  /** The committed value: what the slider reports. */
  const [count, setCount] = useState(4)
  const [announced, setAnnounced] = useState("")

  /** Moves the line and marks each token by which side of it it is on. */
  const apply = useCallback((value: number) => {
    const frame = frameRef.current
    if (!frame) return
    const x = value * widthRef.current
    frame.style.setProperty("--seam-x", `${x}px`)
    frame.dataset.side = value > 0.55 ? "left" : "right"
    let reviewed = 0
    for (const { el, x: centre } of centresRef.current) {
      const isReviewed = centre < x
      if (isReviewed) reviewed++
      const next = isReviewed ? "reviewed" : "raw"
      if (el.dataset.state !== next) el.dataset.state = next
    }
    if (draggingRef.current) setCount(reviewed)
  }, [])

  const measure = useCallback(() => {
    const frame = frameRef.current
    if (!frame) return
    const box = frame.getBoundingClientRect()
    widthRef.current = box.width
    centresRef.current = Array.from(
      frame.querySelectorAll<HTMLElement>("[data-token]")
    )
      .map((el) => {
        const rect = el.getBoundingClientRect()
        return { el, x: rect.left + rect.width / 2 - box.left }
      })
      .sort((a, b) => a.x - b.x)
    apply(fraction.get())
  }, [apply, fraction])

  useMotionValueEvent(fraction, "change", apply)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    // The observer measures once on start, then on every resize.
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    // Archivo and Geist swap in after first paint and move the words.
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [measure])

  /** The seam position that leaves exactly `step` tokens reviewed. */
  const positionFor = useCallback((step: number) => {
    const centres = centresRef.current.map((c) => c.x)
    const width = widthRef.current || 1
    if (centres.length === 0) return SEAM_REST
    if (step <= 0) return Math.max(0.02, (centres[0] - 28) / width)
    if (step >= centres.length)
      return Math.min(0.98, (centres[centres.length - 1] + 28) / width)
    return (centres[step - 1] + centres[step]) / 2 / width
  }, [])

  /** Ends the one-time hint as soon as the visitor takes over. */
  const takeOver = useCallback(() => {
    touchedRef.current = true
    nudgeRef.current?.stop()
    nudgeRef.current = null
  }, [])

  // A one-time hint that the seam moves: fine pointers only, once the stage
  // is in full view, and never if the visitor has touched it already.
  useEffect(() => {
    const frame = frameRef.current
    if (!frame || prefersReducedMotion) return
    if (!window.matchMedia("(pointer: fine)").matches) return
    let timer: ReturnType<typeof setTimeout>
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return clearTimeout(timer)
        timer = setTimeout(() => {
          if (touchedRef.current) return
          observer.disconnect()
          nudgeRef.current = animate(
            fraction,
            [SEAM_REST, SEAM_REST + 0.08, SEAM_REST],
            { duration: 0.9, ease: [0.65, 0, 0.35, 1] }
          )
        }, 1200)
      },
      { threshold: 0.95 }
    )
    observer.observe(frame)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [fraction, prefersReducedMotion])

  const dragFrom = (event: React.PointerEvent<HTMLElement>) => {
    const frame = frameRef.current
    if (!frame) return
    takeOver()
    event.preventDefault()
    const box = frame.getBoundingClientRect()
    const grip = event.currentTarget
    grip.setPointerCapture(event.pointerId)
    grip.focus({ preventScroll: true })
    draggingRef.current = true

    const follow = (clientX: number) =>
      fraction.set(
        Math.min(0.99, Math.max(0.01, (clientX - box.left) / box.width))
      )
    follow(event.clientX)

    const onMove = (e: PointerEvent) => follow(e.clientX)
    const onUp = () => {
      grip.removeEventListener("pointermove", onMove)
      grip.removeEventListener("pointerup", onUp)
      grip.removeEventListener("pointercancel", onUp)
      draggingRef.current = false
      const reviewed = centresRef.current.filter(
        (c) => c.el.dataset.state === "reviewed"
      ).length
      setCount(reviewed)
      setAnnounced(reviewedCountLabel(reviewed))
      const target = positionFor(reviewed)
      if (prefersReducedMotion) fraction.set(target)
      else animate(fraction, target, SPRING)
    }
    grip.addEventListener("pointermove", onMove)
    grip.addEventListener("pointerup", onUp)
    grip.addEventListener("pointercancel", onUp)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowUp"
        ? Math.min(TOTAL, count + 1)
        : event.key === "ArrowLeft" || event.key === "ArrowDown"
          ? Math.max(0, count - 1)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? TOTAL
              : null
    if (step === null) return
    event.preventDefault()
    takeOver()
    // Commit at once; the slider's own value text is what gets announced.
    setCount(step)
    const target = positionFor(step)
    if (prefersReducedMotion) fraction.set(target)
    else animate(fraction, target, SPRING)
  }

  return (
    <div className={cn("relative", className)}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 type-label text-muted-foreground">
        {label}
        <span className="text-foreground tabular-nums" aria-hidden>
          {reviewedCountLabel(count)}
        </span>
      </div>

      <div
        ref={frameRef}
        data-side="left"
        className="group/seam relative isolate overflow-hidden rounded-[4px] border border-rule-2 bg-card [--seam-x:55%]"
      >
        <div data-review-mode="seam" className="relative">
          {/* Right of the seam is still the raw upload, on ruled paper. */}
          <div
            className="absolute inset-0 -z-10 ruled [clip-path:inset(0_0_0_var(--seam-x))]"
            aria-hidden
          />
          {/* The seam runs behind the words, so it never crosses a glyph. */}
          <div
            className="pointer-events-none absolute inset-y-0 left-(--seam-x) z-[-5] w-[3px] -translate-x-1/2 bg-brand-2"
            aria-hidden
          />
          {children}
        </div>

        {/* The rail: unruled, below the paper. The grip stays inside it. */}
        <div className="relative h-12 border-t border-rule">
          <div
            className="pointer-events-none absolute inset-y-0 left-(--seam-x) w-[3px] -translate-x-1/2 bg-brand-2"
            aria-hidden
          />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Human review: how much of the passage is reviewed"
            aria-valuemin={0}
            aria-valuemax={TOTAL}
            aria-valuenow={count}
            aria-valuetext={`${count} of ${TOTAL} details reviewed`}
            aria-orientation="horizontal"
            onPointerDown={dragFrom}
            onKeyDown={onKeyDown}
            className="group/grip absolute top-1/2 left-[clamp(22px,var(--seam-x),calc(100%-22px))] flex size-11 -translate-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full outline-none select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            <span className="h-7 w-3 rounded-full border-[1.5px] border-ink bg-brand transition-transform duration-150 group-hover/grip:scale-x-125 group-active/grip:scale-x-125" />
          </div>
          <span
            className="pointer-events-none absolute top-1/2 left-[clamp(22px,var(--seam-x),calc(100%-22px))] -translate-y-1/2 type-label whitespace-nowrap text-foreground group-data-[side=left]/seam:-translate-x-[calc(100%+1.75rem)] group-data-[side=right]/seam:translate-x-7"
            aria-hidden
          >
            Human review
            <XRayFileLabel file="review-seam.tsx" />
          </span>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announced}
      </p>
    </div>
  )
}
