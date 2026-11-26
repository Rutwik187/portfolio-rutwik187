"use client"

import { useEffect, useRef } from "react"
import { useAtomValue, useSetAtom } from "jotai"

import { cn } from "@/lib/utils"

import { drawFieldPoster } from "./hero-field-poster"
import type { HeroFieldScene } from "./hero-field-scene"
import { heroFieldAtom, heroFieldRequestAtom } from "./hero-field-state"
import { readFieldColors } from "./hero-field-theme"

/** The most device pixels per CSS pixel the field draws at. */
function maxPixelRatio(width: number) {
  // Phones and very wide screens have the most pixels to fill.
  return width < 768 || width >= 1800 ? 1.5 : 2
}

function particleCount(width: number) {
  return width < 640 ? 9000 : width < 1280 ? 15000 : 20000
}

/**
 * The hero's particle field, full-bleed behind the hero. It finds the
 * `[data-hero-field]` box in its section and builds each form there, and
 * moves that box's `[data-hero-field-seam]` with the seam it draws.
 *
 * three.js loads only once the page has loaded and the browser is idle, so
 * the field never competes with the name for the first paint. It draws only
 * while the hero is on screen. With reduced motion, or without WebGL, it
 * draws a still poster on a 2D canvas instead.
 */
export function HeroFieldCanvas({ className }: { className?: string }) {
  const glRef = useRef<HTMLCanvasElement>(null)
  const posterRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<HeroFieldScene | null>(null)
  const posterFormRef = useRef<((form: number) => void) | null>(null)
  const setField = useSetAtom(heroFieldAtom)
  const request = useAtomValue(heroFieldRequestAtom)

  useEffect(() => {
    const glCanvas = glRef.current
    const posterCanvas = posterRef.current
    const section = glCanvas?.closest("section")
    const box = section?.querySelector<HTMLElement>("[data-hero-field]")
    if (!glCanvas || !posterCanvas || !section || !box) return

    const seamElement = box.querySelector<HTMLElement>("[data-hero-field-seam]")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    let disposed = false
    const teardown: Array<() => void> = []

    let seamOffset = 0
    let boxWidth = 0
    const placeSeam = (x: number) => {
      if (!seamElement) return
      const local = x - seamOffset
      seamElement.style.transform = `translate3d(${local}px, 0, 0)`
      // Near an edge of the box, the labels turn inwards.
      const edge =
        local > boxWidth - 104 ? "end" : local < 104 ? "start" : "middle"
      if (seamElement.dataset.edge !== edge) seamElement.dataset.edge = edge
    }

    /** The canvas size and where the form sits, in canvas pixels. */
    const measure = () => {
      const canvasBox = glCanvas.getBoundingClientRect()
      const stageBox = box.getBoundingClientRect()
      const viewport = { width: canvasBox.width, height: canvasBox.height }
      const left = stageBox.left - canvasBox.left
      const stage = {
        x: left + stageBox.width / 2,
        y: stageBox.top - canvasBox.top + stageBox.height / 2,
        // The widest form is 1.5 units across and turns, and the seam needs
        // room either side of it, so leave it that much.
        size: Math.min(stageBox.height * 0.8, stageBox.width / 2),
        left,
        right: left + stageBox.width,
      }
      boxWidth = stageBox.width
      return { viewport, stage, offset: stageBox.left - canvasBox.left }
    }

    const markReady = () => {
      box.dataset.ready = ""
    }

    // The still picture: reduced motion, or no WebGL.
    const startPoster = () => {
      let form = 0
      const draw = () => {
        const { viewport, stage, offset } = measure()
        seamOffset = offset
        const seam = drawFieldPoster(posterCanvas, {
          viewport,
          stage,
          form,
          colors: readFieldColors(),
          pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
          count: viewport.width < 640 ? 4500 : 7500,
        })
        if (seam !== null) placeSeam(seam)
      }
      draw()
      posterCanvas.dataset.ready = ""
      markReady()
      setField({ form, phase: "hold", cycle: 0, live: true })
      posterFormRef.current = (next) => {
        form = next
        setField({ form, phase: "hold", cycle: 0, live: true })
        draw()
      }

      const resizeObserver = new ResizeObserver(draw)
      resizeObserver.observe(box)
      resizeObserver.observe(posterCanvas)
      const themeObserver = new MutationObserver(draw)
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      })
      teardown.push(() => {
        resizeObserver.disconnect()
        themeObserver.disconnect()
        posterFormRef.current = null
      })
    }

    const startScene = async () => {
      const { createHeroFieldScene } = await import("./hero-field-scene")
      if (disposed) return

      const width = window.innerWidth
      const scene = createHeroFieldScene(glCanvas, {
        count: particleCount(width),
        maxPixelRatio: maxPixelRatio(width),
        onChange: ({ form, phase }) =>
          setField((field) => ({
            form,
            phase,
            cycle: phase === "assemble" ? field.cycle + 1 : field.cycle,
            live: true,
          })),
        onSeam: placeSeam,
      })
      if (!scene) return startPoster()
      sceneRef.current = scene

      const layout = () => {
        const { viewport, stage, offset } = measure()
        seamOffset = offset
        scene.resize(viewport.width, viewport.height)
        scene.setStage(stage)
      }
      layout()

      const resizeObserver = new ResizeObserver(layout)
      resizeObserver.observe(glCanvas)
      resizeObserver.observe(box)

      // Draw only while the hero is on screen and the tab is open.
      let onScreen = false
      const updateRunning = () =>
        scene.setRunning(onScreen && document.visibilityState === "visible")
      const intersectionObserver = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting
        updateRunning()
      })
      intersectionObserver.observe(glCanvas)

      // A mouse over the field takes the seam: the visitor is the checkpoint.
      const handlePointer = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return
        const canvasBox = glCanvas.getBoundingClientRect()
        const x = event.clientX - canvasBox.left
        const y = event.clientY - canvasBox.top
        const inside =
          x >= 0 && y >= 0 && x <= canvasBox.width && y <= canvasBox.height
        scene.setPointer(inside ? { x, y } : null)

        const stageBox = box.getBoundingClientRect()
        const onStage =
          event.clientX >= stageBox.left &&
          event.clientX <= stageBox.right &&
          event.clientY >= stageBox.top &&
          event.clientY <= stageBox.bottom
        scene.holdSeam(onStage ? x : null)
      }
      const handleLeave = () => {
        scene.setPointer(null)
        scene.holdSeam(null)
      }

      const handleScroll = () => {
        const sectionBox = section.getBoundingClientRect()
        scene.setScroll(-sectionBox.top / Math.max(sectionBox.height, 1))
      }
      handleScroll()

      const themeObserver = new MutationObserver(() => scene.refreshColors())
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      })

      window.addEventListener("pointermove", handlePointer, { passive: true })
      document.documentElement.addEventListener("pointerleave", handleLeave)
      window.addEventListener("scroll", handleScroll, { passive: true })
      document.addEventListener("visibilitychange", updateRunning)

      glCanvas.dataset.ready = ""
      markReady()

      teardown.push(() => {
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        themeObserver.disconnect()
        window.removeEventListener("pointermove", handlePointer)
        document.documentElement.removeEventListener(
          "pointerleave",
          handleLeave
        )
        window.removeEventListener("scroll", handleScroll)
        document.removeEventListener("visibilitychange", updateRunning)
        scene.dispose()
        sceneRef.current = null
      })
    }

    if (reducedMotion.matches) {
      startPoster()
    } else {
      // Wait for the page to finish loading, then for an idle moment.
      const hasIdle = typeof window.requestIdleCallback === "function"
      let idle = 0
      let timer: ReturnType<typeof setTimeout> | undefined
      const whenIdle = () => {
        if (hasIdle) {
          idle = window.requestIdleCallback(() => startScene(), {
            timeout: 1200,
          })
        } else {
          timer = setTimeout(() => startScene(), 200)
        }
      }
      if (document.readyState === "complete") whenIdle()
      else window.addEventListener("load", whenIdle, { once: true })
      teardown.push(() => {
        window.removeEventListener("load", whenIdle)
        if (hasIdle) window.cancelIdleCallback(idle)
        clearTimeout(timer)
      })
    }

    return () => {
      disposed = true
      teardown.forEach((fn) => fn())
      delete box.dataset.ready
    }
  }, [setField])

  useEffect(() => {
    if (!request) return
    sceneRef.current?.showForm(request.form)
    posterFormRef.current?.(request.form)
  }, [request])

  return (
    <div className={cn("pointer-events-none", className)} aria-hidden>
      <canvas
        ref={glRef}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 ease-out data-ready:opacity-100"
      />
      <canvas
        ref={posterRef}
        className="absolute inset-0 size-full opacity-0 data-ready:opacity-100"
      />
    </div>
  )
}
