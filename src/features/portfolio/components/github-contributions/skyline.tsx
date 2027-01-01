"use client"

import { useEffect, useEffectEvent, useMemo, useRef } from "react"
import Image from "next/image"
import hills from "@/assets/pune-hills.webp"
import { format, parseISO } from "date-fns"

import { Sun } from "@/components/daylight/sun"
import {
  useContributionGraph,
  type Activity,
} from "@/components/kit/contribution-graph"

import {
  DEPTH,
  ELEVATION,
  FOOTPRINT,
  layoutSkyline,
  skylineBounds,
} from "./skyline-layout"
import type { SkylineScene } from "./skyline-scene"
import styles from "./skyline.module.css"

/** The hills of Pune, with the sun of the page going down behind them. */
export function SkylineBackdrop() {
  return (
    <div className={styles.backdrop}>
      <div className={styles.panorama}>
        <Sun className={styles.sun} />
        <Image src={hills} alt="" unoptimized className={styles.hills} />
      </div>
    </div>
  )
}

export function ContributionSkyline({
  day,
  onSelect,
  onUnsupported,
}: {
  day: Activity
  onSelect: (date: string) => void
  onUnsupported: () => void
}) {
  const { weeks } = useContributionGraph()
  const scrollRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<SkylineScene | null>(null)
  const tooltipRef = useRef<HTMLSpanElement>(null)
  const handleUnsupported = useEffectEvent(onUnsupported)
  const handleSelect = useEffectEvent(onSelect)
  const currentDate = useEffectEvent(() => day.date)

  // On phones the buildings pan horizontally. Keep a day chosen with the
  // keyboard or the previous/next buttons in view without moving the page,
  // also after the phone was turned.
  const showDay = useEffectEvent(() => {
    const viewport = scrollRef.current
    if (!viewport || viewport.scrollWidth <= viewport.clientWidth) return
    const index = weeks.findIndex((week) =>
      week.some((d) => d?.date === day.date)
    )
    const x = ((index + 0.5) / weeks.length) * viewport.scrollWidth
    if (
      x < viewport.scrollLeft ||
      x > viewport.scrollLeft + viewport.clientWidth
    ) {
      viewport.scrollLeft = x - viewport.clientWidth / 2
    }
  })

  useEffect(() => {
    sceneRef.current?.select(day.date)
    showDay()
  }, [day.date, weeks])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let disposed = false
    const teardown: Array<() => void> = []

    async function mount(canvas: HTMLCanvasElement) {
      const context = canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
      })
      if (!context) {
        handleUnsupported()
        return
      }
      const { createSkylineScene } = await import("./skyline-scene")
      if (disposed) return
      const scene = createSkylineScene(canvas, {
        context,
        weeks,
        reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches,
        onSelect: (date) => handleSelect(date),
      })
      if (!scene) {
        handleUnsupported()
        return
      }

      sceneRef.current = scene
      scene.select(currentDate())
      const resizeObserver = new ResizeObserver(([entry]) => {
        scene.resize(entry.contentRect.width, entry.contentRect.height)
        showDay()
      })
      resizeObserver.observe(canvas)

      const growObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          scene.grow()
          growObserver.disconnect()
        },
        { threshold: 0.2 }
      )
      growObserver.observe(canvas)

      const inspect = (event: MouseEvent) => {
        const box = canvas.getBoundingClientRect()
        const x = event.clientX - box.left
        const y = event.clientY - box.top
        const hit = scene.setPointer({ x, y })
        const tooltip = tooltipRef.current
        if (!tooltip) return
        tooltip.hidden = !hit || event.type !== "pointermove"
        if (tooltip.hidden) return
        const half = tooltip.offsetWidth / 2
        tooltip.style.left =
          Math.min(box.width - half, Math.max(half, x)) + "px"
        tooltip.style.top = canvas.offsetTop + y - 18 + "px"
      }
      const move = (event: PointerEvent) => {
        if (event.pointerType === "mouse") inspect(event)
      }
      const leave = () => {
        scene.setPointer(null)
        if (tooltipRef.current) tooltipRef.current.hidden = true
      }
      const onContextLost = () => handleUnsupported()
      canvas.addEventListener("webglcontextlost", onContextLost)
      canvas.addEventListener("click", inspect)
      canvas.addEventListener("pointermove", move)
      canvas.addEventListener("pointerleave", leave)

      const themeObserver = new MutationObserver(() => scene.refreshColors())
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      })

      teardown.push(() => {
        resizeObserver.disconnect()
        growObserver.disconnect()
        themeObserver.disconnect()
        canvas.removeEventListener("webglcontextlost", onContextLost)
        canvas.removeEventListener("click", inspect)
        canvas.removeEventListener("pointermove", move)
        canvas.removeEventListener("pointerleave", leave)
        scene.dispose()
        sceneRef.current = null
      })
    }

    // Keep three.js out of the initial page load.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        mount(canvas).catch(() => {
          if (!disposed) handleUnsupported()
        })
      },
      { rootMargin: "500px 0px" }
    )
    observer.observe(canvas)
    return () => {
      disposed = true
      observer.disconnect()
      teardown.forEach((fn) => fn())
    }
  }, [weeks])

  return (
    <div className={styles.frame} aria-hidden>
      <SkylineBackdrop />
      <div ref={scrollRef} className={styles.viewport}>
        <div className={styles.landscape}>
          <canvas ref={canvasRef} className={styles.city} />
          <SkylinePrint />
          <span ref={tooltipRef} hidden className={styles.tooltip}>
            {format(parseISO(day.date), "d MMM yyyy")} · {day.count}{" "}
            contribution
            {day.count === 1 ? "" : "s"}
          </span>
          <div className={styles.axis}>
            {weeks.map((week, index) => {
              const first = week.find(Boolean)
              if (!first || parseISO(first.date).getDate() > 7) return null
              return (
                <span
                  key={first.date}
                  style={{ left: `${(100 * (index + 0.5)) / weeks.length}%` }}
                >
                  {format(parseISO(first.date), "MMM")}
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

// Project each row of the city into ink paths while the 3D module loads.
// Grouping by depth and colour keeps a year of buildings to at most 35 paths.
function SkylinePrint() {
  const { weeks } = useContributionGraph()
  const bounds = skylineBounds(weeks.length, 3.52 / 0.8)
  const paths = useMemo(() => {
    const rows = Array.from({ length: 7 }, () => Array<string>(5).fill(""))
    const width = Math.round(FOOTPRINT * 100)
    const side = Math.round(width * DEPTH)
    const roof = Math.round(width * Math.sin(ELEVATION))
    const days = layoutSkyline(weeks)
    for (const { activity, weekIndex, dayIndex, height } of days) {
      const x = Math.round(
        (weekIndex -
          weeks.length / 2 +
          DEPTH * (dayIndex - 3) +
          bounds.width / 2) *
          100
      )
      const floor = Math.round(
        (bounds.bottom + (dayIndex - 2.5) * Math.sin(ELEVATION)) * 100
      )
      const h = Math.round(height * Math.cos(ELEVATION) * 100)
      rows[dayIndex][activity.level] +=
        `M${x} ${floor}h${width}v-${h}l-${side} -${roof}h-${width}v${h}zM${x} ${floor}v-${h}m0 0h${width}m-${width} 0l-${side} -${roof}`
    }
    return rows
  }, [weeks, bounds.bottom, bounds.width])
  const span = Math.round(bounds.width * 100)
  const height = Math.round(bounds.height * 100)
  return (
    <svg
      className={styles.print}
      viewBox={`0 -${height} ${span} ${height}`}
      preserveAspectRatio="none"
      strokeWidth="4"
    >
      {paths.map((row, i) => (
        <g key={i}>
          {row.map(
            (d, level) =>
              d && (
                <path
                  key={level}
                  d={d}
                  fill={`color-mix(in srgb, var(--brand) ${[0, 18, 43, 75, 100][level]}%, var(--paper-3))`}
                />
              )
          )}
        </g>
      ))}
    </svg>
  )
}
