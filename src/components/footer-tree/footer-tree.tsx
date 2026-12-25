"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import poster from "@/assets/footer-tree.webp"
import { PauseIcon, PlayIcon } from "lucide-react"
import { useInView } from "motion/react"

import { useMediaQuery } from "@/hooks/use-media-query"

import styles from "./footer-tree.module.css"
import type { createScene } from "./scene"
import { Stargazers } from "./stargazers"

type TreeScene = ReturnType<typeof createScene>

export function FooterTree() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef(0)
  const [scene, setScene] = useState<TreeScene>(null)
  const [paused, setPaused] = useState(false)
  const near = useInView(canvasRef, { once: true, margin: "450px 0px" })
  const visible = useInView(canvasRef)
  const allowMotion = useMediaQuery("(prefers-reduced-motion: no-preference)")

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !near || !allowMotion) return

    let disposed = false
    let view: TreeScene = null
    const resize = new ResizeObserver(([entry]) => {
      view?.resize(entry.contentRect.width, entry.contentRect.height)
    })
    function release() {
      resize.disconnect()
      view?.dispose()
      view = null
      setScene(null)
    }

    // The poster stays visible through loading and if the GPU is unavailable.
    async function mount(element: HTMLCanvasElement) {
      const { createScene } = await import("./scene")
      if (disposed) return
      view = createScene(element)
      if (!view) return
      view.resize(element.clientWidth, element.clientHeight)
      resize.observe(element)
      setScene(view)
    }

    canvas.addEventListener("webglcontextlost", release)
    void mount(canvas).catch(() => {
      if (!disposed) release()
    })

    return () => {
      disposed = true
      canvas.removeEventListener("webglcontextlost", release)
      release()
    }
  }, [near, allowMotion])

  useEffect(() => {
    if (!scene || paused || !visible || !allowMotion) return
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      const step = now - last
      if (step >= 32) {
        scene.animate(Math.min(step / 1000, 0.08), pointer.current)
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
    <>
      <div className={styles.stage} aria-hidden>
        <Image src={poster} fill unoptimized alt="" className="object-cover" />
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
        <Stargazers />
      </div>
      {scene && (
        <button
          type="button"
          className={styles.pause}
          aria-label={paused ? "Play tree animation" : "Pause tree animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <PlayIcon aria-hidden /> : <PauseIcon aria-hidden />}
        </button>
      )}
    </>
  )
}
