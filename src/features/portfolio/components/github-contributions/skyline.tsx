"use client"

import { useEffect, useEffectEvent, useRef } from "react"
import Image from "next/image"
import panorama from "@/assets/pune-skyline.webp"
import { format, parseISO } from "date-fns"

import {
  useContributionGraph,
  type Activity,
} from "@/components/kit/contribution-graph"

import type { SkylineScene } from "./skyline-scene"
import styles from "./skyline.module.css"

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

  // On phones the panorama pans horizontally. Keep a day chosen with the
  // keyboard or the previous/next buttons in view without moving the page.
  useEffect(() => {
    sceneRef.current?.select(day.date)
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
      const resizeObserver = new ResizeObserver(([entry]) =>
        scene.resize(entry.contentRect.width, entry.contentRect.height)
      )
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
    <div ref={scrollRef} className={styles.viewport} aria-hidden>
      <div className={styles.landscape}>
        <Image
          src={panorama}
          alt=""
          fill
          unoptimized
          className={styles.backdrop}
        />
        <canvas ref={canvasRef} className={styles.city} />
        <span ref={tooltipRef} hidden className={styles.tooltip}>
          {format(parseISO(day.date), "d MMM yyyy")} · {day.count} contribution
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
  )
}
