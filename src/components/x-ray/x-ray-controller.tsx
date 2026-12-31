"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useAtom, useSetAtom } from "jotai"
import { RotateCwIcon, ScanEyeIcon, XIcon } from "lucide-react"
import { animate } from "motion/react"
import { useHotkeys } from "react-hotkeys-hook"

import type { XRayData } from "@/config/x-ray"
import { trackEvent } from "@/lib/events"
import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"

import {
  toggleXRayAtom,
  xRayDataAtom,
  xRayPhaseAtom,
  xRayViewAtom,
} from "./x-ray-state"

const LENS_RADIUS = 140
/** Covers the whole page from any point: the "full" view. */
const FULL_RADIUS = 20_000
/** How long the code stays everywhere before it shrinks into the lens. */
const INTRO_HOLD_MS = 900

/**
 * Runs X-ray mode on the home page: keyboard shortcuts, loading the source,
 * the lens that follows the cursor, and the status bar.
 *
 * The lens is a CSS mask on each section's code overlay. This component moves
 * it by writing CSS variables in a requestAnimationFrame, not React state, so
 * a moving cursor never re-renders the page.
 */
export function XRayController() {
  const [phase, setPhase] = useAtom(xRayPhaseAtom)
  const [view, setView] = useAtom(xRayViewAtom)
  const [data, setData] = useAtom(xRayDataAtom)
  const toggle = useXRayToggle()
  // Each try to load the source has a number; a failure records its number,
  // so a retry or a fresh opening starts without the old error.
  const [attempt, setAttempt] = useState(0)
  const [failedAttempt, setFailedAttempt] = useState<number | null>(null)
  const loadError = failedAttempt === attempt

  const canUseLens = useMediaQuery("(hover: hover) and (pointer: fine)")
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const pointerRef = useRef<{ x: number; y: number } | null>(null)
  const radiusRef = useRef(0)
  const frameRef = useRef(0)

  const isActive = phase !== "off" && data !== null
  const isLens = view === "lens" && canUseLens

  useHotkeys("x", () => toggle("keyboard"))
  useHotkeys(
    "escape",
    () => {
      setAttempt((value) => value + 1)
      setPhase("closing")
    },
    {
      enabled: phase === "on",
    }
  )
  useHotkeys(
    "f",
    () => setView((current) => (current === "lens" ? "full" : "lens")),
    { enabled: phase === "on" && canUseLens }
  )

  // Load the source the first time X-ray mode turns on. A failed or malformed
  // response leaves the page as it was and offers a retry in the status bar.
  useEffect(() => {
    if (phase !== "on" || data) return
    const controller = new AbortController()
    fetch("/x-ray.json", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const body: unknown = await response.json()
        if (!isXRayData(body)) throw new Error("Unexpected X-ray data")
        setData(body)
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailedAttempt(attempt)
      })
    return () => controller.abort()
  }, [phase, data, attempt, setData])

  // With no source loaded there is no lens to shrink, so closing is instant.
  useEffect(() => {
    if (phase === "closing" && !data) setPhase("off")
  }, [phase, data, setPhase])

  /** Moves the lens: reads every section's box first, then writes. */
  const sync = useCallback(() => {
    frameRef.current = 0
    const pointer = pointerRef.current ?? {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    }
    const radius = radiusRef.current

    const sections = [
      ...document.querySelectorAll<HTMLElement>("[data-x-ray-section]"),
    ]
    const boxes = sections.map((section) => section.getBoundingClientRect())

    let hovered: string | null = null
    sections.forEach((section, index) => {
      const box = boxes[index]
      // Its own overlay: one section can hold another.
      const overlay = section.querySelector<HTMLElement>(
        ":scope > [data-x-ray-overlay]"
      )
      overlay?.style.setProperty("--x-ray-x", `${pointer.x - box.left}px`)
      overlay?.style.setProperty("--x-ray-y", `${pointer.y - box.top}px`)

      const isInside =
        pointer.x >= box.left &&
        pointer.x <= box.right &&
        pointer.y >= box.top &&
        pointer.y <= box.bottom
      if (isInside) hovered = section.dataset.xRayComponent ?? null
    })

    document.documentElement.style.setProperty("--x-ray-r", `${radius}px`)

    const ring = ringRef.current
    if (ring) {
      // The ring draws the lens edge, so it only shows while the edge is on
      // screen: during the intro and in the lens view.
      const isEdgeOnScreen = radius > 0 && radius < 2400
      ring.style.opacity = isEdgeOnScreen ? "1" : "0"
      ring.style.width = ring.style.height = `${radius * 2}px`
      ring.style.transform = `translate(${pointer.x - radius}px, ${pointer.y - radius}px)`
    }
    if (labelRef.current) {
      labelRef.current.textContent = hovered ? `<${hovered} />` : ""
      labelRef.current.style.opacity = hovered && radius < 400 ? "1" : "0"
    }
  }, [])

  const schedule = useCallback(() => {
    if (!frameRef.current) frameRef.current = requestAnimationFrame(sync)
  }, [sync])

  // Follow the cursor and the scroll position while X-ray is on.
  useEffect(() => {
    if (!isActive) return
    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY }
      schedule()
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    schedule()
    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
    }
  }, [isActive, schedule])

  // Animate the lens radius: open, hold, shrink into the lens, or close.
  useEffect(() => {
    if (!data || phase === "off") return

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const screenRadius = Math.hypot(window.innerWidth, window.innerHeight)
    const target = isLens ? LENS_RADIUS : FULL_RADIUS
    let cancelled = false
    let stop = () => {}

    const tween = (from: number, to: number, duration: number) =>
      new Promise<void>((resolve) => {
        if (reduceMotion || cancelled) {
          radiusRef.current = to
          schedule()
          return resolve()
        }
        const controls = animate(from, to, {
          duration,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (value) => {
            radiusRef.current = value
            schedule()
          },
          onComplete: resolve,
        })
        stop = () => controls.stop()
      })
    const wait = (ms: number) =>
      new Promise<void>((resolve) => setTimeout(resolve, reduceMotion ? 0 : ms))

    const run = async () => {
      // Beyond the screen edge the size no longer shows, so jump instead of
      // animating through thousands of pixels.
      const start = Math.min(radiusRef.current, screenRadius)

      if (phase === "closing") {
        await tween(start, 0, 0.45)
        if (!cancelled) setPhase("off")
        return
      }

      if (radiusRef.current === 0) {
        // Opening: the code spreads out from the cursor over the whole page.
        await tween(0, screenRadius, 0.9)
        radiusRef.current = FULL_RADIUS
        schedule()
        if (!isLens) return
        await wait(INTRO_HOLD_MS)
        if (cancelled) return
        await tween(screenRadius, LENS_RADIUS, 0.7)
        return
      }

      if (target === FULL_RADIUS) {
        await tween(start, screenRadius, 0.6)
        if (cancelled) return
        radiusRef.current = FULL_RADIUS
        schedule()
      } else {
        await tween(start, LENS_RADIUS, 0.6)
      }
    }

    run()
    return () => {
      cancelled = true
      stop()
    }
  }, [data, phase, isLens, schedule, setPhase])

  // Reset, so the next opening starts from nothing.
  useEffect(() => {
    if (phase === "off") {
      radiusRef.current = 0
      document.documentElement.style.removeProperty("--x-ray-r")
    }
  }, [phase])

  if (phase === "off") return null

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-40 rounded-full border-3 border-(--marigold) opacity-0 outline-2 outline-(--oxblood) transition-opacity duration-200"
        aria-hidden
      >
        <span
          ref={labelRef}
          className="absolute top-full left-1/2 mt-3 -translate-x-1/2 bg-(--marigold) px-2 py-1.5 font-mono text-sm/none whitespace-nowrap text-(--oxblood) opacity-0 transition-opacity"
        />
      </div>

      <XRayStatusBar
        data={data}
        loadError={loadError}
        onRetry={() => setAttempt((value) => value + 1)}
        view={view}
        canUseLens={canUseLens}
        onToggleView={() =>
          setView((current) => (current === "lens" ? "full" : "lens"))
        }
        onClose={() => {
          setAttempt((value) => value + 1)
          toggle("status_bar")
        }}
      />
    </>
  )
}

function XRayStatusBar({
  data,
  loadError,
  onRetry,
  view,
  canUseLens,
  onToggleView,
  onClose,
}: {
  data: XRayData | null
  loadError: boolean
  onRetry: () => void
  view: "lens" | "full"
  canUseLens: boolean
  onToggleView: () => void
  onClose: () => void
}) {
  const builtAt = data ? new Date(data.builtAt) : null
  const builtOn =
    builtAt && !Number.isNaN(builtAt.getTime())
      ? new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(builtAt)
      : null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(--spacing(18)+env(safe-area-inset-bottom,0))] z-50 flex justify-center px-3 sm:bottom-6">
      <div
        role="status"
        data-field="marigold"
        className="pointer-events-auto flex max-w-full items-center gap-3 rounded-full border-2 border-ink py-1.5 pr-1.5 pl-4.5 text-base"
      >
        <span className="flex shrink-0 items-center gap-2 font-semibold">
          <ScanEyeIcon className="size-4" aria-hidden />
          X-ray
        </span>

        <span className="truncate text-ink-2">
          {data ? (
            <>
              {Object.keys(data.sections).length} components,{" "}
              {data.totalLines.toLocaleString("en-IN")} lines of TSX
              <span className="max-md:hidden">
                {builtOn && <>, built on {builtOn}</>}
                {data.commit && (
                  <>
                    {" "}
                    from <code className="font-mono">{data.commit}</code>
                  </>
                )}
              </span>
            </>
          ) : loadError ? (
            "Couldn’t load the source."
          ) : (
            "reading the source…"
          )}
        </span>

        {loadError && !data && (
          <button
            type="button"
            className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border-2 border-ink px-3.5 font-semibold transition-colors hover:bg-ink hover:text-paper"
            onClick={onRetry}
          >
            <RotateCwIcon className="size-3.5" aria-hidden />
            Retry
          </button>
        )}

        {canUseLens && data && (
          <button
            type="button"
            className="h-9 shrink-0 rounded-full border-2 border-ink px-3.5 font-semibold transition-colors hover:bg-ink hover:text-paper max-sm:hidden"
            onClick={onToggleView}
          >
            {view === "lens" ? "Full view" : "Lens view"}
            <kbd className="ml-1.5 font-sans font-normal">F</kbd>
          </button>
        )}

        <button
          type="button"
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-ink hover:text-paper"
          )}
          aria-label="Turn off X-ray mode"
          onClick={onClose}
        >
          <XIcon className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  )
}

/** Toggles X-ray mode and records where it was toggled from. */
export function useXRayToggle() {
  const toggle = useSetAtom(toggleXRayAtom)

  return useCallback(
    (source: string) => {
      toggle()
      trackEvent({ name: "toggle_x_ray", properties: { source } })
    },
    [toggle]
  )
}

/** True if a fetched body has the shape X-ray mode reads. */
function isXRayData(value: unknown): value is XRayData {
  if (typeof value !== "object" || value === null) return false
  const data = value as Partial<XRayData>
  if (typeof data.totalLines !== "number") return false
  if (typeof data.builtAt !== "string") return false
  if (typeof data.sections !== "object" || data.sections === null) return false
  return Object.values(data.sections).every(
    (source) =>
      typeof source === "object" &&
      source !== null &&
      typeof source.code === "string" &&
      typeof source.component === "string" &&
      typeof source.file === "string" &&
      typeof source.startLine === "number"
  )
}
