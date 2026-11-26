"use client"

import { useEffect, useRef } from "react"

import {
  AshField,
  fitCanvas,
  prefersReducedMotion,
  random,
  readAshColors,
  watchTheme,
} from "@/lib/ash"

/** How far the line takes to burn out, in CSS pixels. */
const ZONE = 120

/**
 * The saffron line under a case's checkpoint. It runs solid, then burns out
 * into ash that drifts over the edge of the screenshot beside it, so the
 * line ends in the product instead of stopping at its frame.
 *
 * The ash only moves while the line is on screen. With less motion it is a
 * still scatter of grains.
 */
export function CaseAshLine() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ash = new AshField(520)
    let ctx: CanvasRenderingContext2D | null = null
    let width = 0
    let height = 0
    let colors = readAshColors(canvas)
    let frame = 0
    let last = 0
    let carry = 0

    const fade = (x: number) => {
      // Grains thin out as they cross into the screenshot.
      const over = (x - ZONE) / Math.max(1, width - ZONE)
      return over <= 0 ? 1 : Math.max(0, 1 - over) ** 1.6
    }

    const emit = (dt: number) => {
      carry += dt * 72
      while (carry >= 1) {
        carry -= 1
        // Most grains leave where the line is thinnest.
        const x = ZONE * (0.25 + 0.75 * Math.sqrt(Math.random()))
        ash.drift(
          x,
          height / 2 + random(-1.2, 1.2),
          random(18, 62),
          random(-16, 10),
          random(1.6, 3.6),
          random(1, 2.6),
          Math.random() < 0.72 ? 0 : 1
        )
      }
    }

    const paint = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      ash.draw(ctx, colors, fade)
    }

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      ctx = fitCanvas(canvas, width, height)
      paint()
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      emit(dt)
      ash.step(dt, 6)
      paint()
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const stopWatchingTheme = watchTheme(() => {
      colors = readAshColors(canvas)
      paint()
    })

    if (prefersReducedMotion()) {
      // A still: three seconds of ash, settled and drawn once.
      for (let i = 0; i < 180; i++) {
        emit(1 / 60)
        ash.step(1 / 60, 6)
      }
      paint()
      return () => {
        resizeObserver.disconnect()
        stopWatchingTheme()
      }
    }

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) start()
      else stop()
    })
    visibility.observe(canvas)

    return () => {
      stop()
      visibility.disconnect()
      resizeObserver.disconnect()
      stopWatchingTheme()
    }
  }, [])

  return (
    <>
      <span
        className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-brand-2 mask-r-from-[calc(100%-7.5rem)] mask-r-to-100%"
        aria-hidden
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute top-1/2 left-[calc(100%-7.5rem)] z-10 h-32 w-30 -translate-y-1/2 md:w-66"
        aria-hidden
      />
    </>
  )
}
