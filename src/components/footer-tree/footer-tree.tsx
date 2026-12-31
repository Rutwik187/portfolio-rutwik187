"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import portraitPoster from "@/assets/footer-tree-portrait.webp"
import poster from "@/assets/footer-tree.webp"
import { PauseIcon, PlayIcon } from "lucide-react"
import { useInView } from "motion/react"

import { useMediaQuery } from "@/hooks/use-media-query"
import { PunhaBhetu } from "@/components/marathi"

import styles from "./footer-tree.module.css"
import type { createScene } from "./scene"

type TreeScene = ReturnType<typeof createScene> | null
const portraitQuery = "(max-aspect-ratio: 4/5)"

export function FooterTree({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef(0)
  const [scene, setScene] = useState<TreeScene>(null)
  const [paused, setPaused] = useState(false)
  const remaining = useRef(30)
  const near = useInView(canvasRef, { once: true, margin: "450px 0px" })
  const visible = useInView(canvasRef)
  const portrait = useMediaQuery(portraitQuery)
  const allowMotion = useMediaQuery(
    "(prefers-reduced-motion: no-preference) and (forced-colors: none)"
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !near || !allowMotion) return

    let disposed = false
    let view: TreeScene = null
    const resize = new ResizeObserver(([entry]) => {
      view?.resize(entry.contentRect.width, entry.contentRect.height)
    })
    function release() {
      disposed = true
      resize.disconnect()
      view?.dispose()
      view = null
      setScene(null)
    }

    async function mount(element: HTMLCanvasElement) {
      const { createScene, lake } = await import("./scene")
      if (disposed) return
      const context = element.getContext("webgl2", {
        alpha: false,
        antialias: true,
        powerPreference: "low-power",
      })
      if (!context) return
      const landscape = new window.Image()
      landscape.src = portrait ? lake.portrait : lake.wide
      await landscape.decode()
      if (disposed || context.isContextLost()) return
      view = createScene(element, context, landscape, portrait)
      view.resize(element.clientWidth, element.clientHeight)
      resize.observe(element)
      setScene(view)
    }

    canvas.addEventListener("webglcontextlost", release)
    void mount(canvas).catch(() => {
      if (!disposed) release()
    })

    return () => {
      canvas.removeEventListener("webglcontextlost", release)
      release()
    }
  }, [near, allowMotion, portrait])

  useEffect(() => {
    if (!scene || paused || !visible || !allowMotion) return
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      const step = (now - last) / 1000
      if (step >= 0.032) {
        scene.animate(Math.min(step, 0.08), pointer.current)
        remaining.current -= step
        if (remaining.current <= 0) {
          setPaused(true)
          return
        }
        last = now
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (document.hidden) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [allowMotion, paused, scene, visible])

  return (
    <footer
      className={styles.footer}
      data-field="night"
      data-scene-visible={visible}
    >
      <div className={styles.stage} aria-hidden>
        <div className={styles.frame}>
          <picture>
            <source
              media={portraitQuery}
              width={portraitPoster.width}
              height={portraitPoster.height}
              srcSet={portraitPoster.src}
            />
            <Image
              src={poster}
              className="absolute inset-0 size-full"
              unoptimized
              alt=""
            />
          </picture>
          <canvas
            ref={canvasRef}
            data-ready={!!scene}
            onPointerMove={(event) => {
              if (event.pointerType !== "touch") {
                pointer.current =
                  (2 * event.nativeEvent.offsetX) /
                    event.currentTarget.clientWidth -
                  1
              }
            }}
            onPointerLeave={() => {
              pointer.current = 0
            }}
          />
        </div>
      </div>
      <PunhaBhetu className={styles.farewell} />
      <div className={styles.content}>
        {children}
        <div className={styles.player}>
          {scene && (
            <button
              type="button"
              className={styles.pause}
              aria-label={
                paused ? "Play tree animation" : "Pause tree animation"
              }
              onClick={() => {
                if (paused) remaining.current = 30
                setPaused(!paused)
              }}
            >
              {paused ? <PlayIcon aria-hidden /> : <PauseIcon aria-hidden />}
            </button>
          )}
        </div>
      </div>
    </footer>
  )
}
