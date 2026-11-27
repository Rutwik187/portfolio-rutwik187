"use client"

import { useEffect, useRef, useState } from "react"
import { useMotionValue, useSpring } from "motion/react"

import { useMediaQuery } from "@/hooks/use-media-query"

import type { WorkDemo } from "../../types/work"
import styles from "./case-devices.module.css"
import { DeviceDemo } from "./device-demo"

export function CaseCover({ demo }: { demo: WorkDemo }) {
  const { flows } = demo
  const stage = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [entered, setEntered] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const allowMotion = useMediaQuery("(prefers-reduced-motion: no-preference)")
  const finePointer = useMediaQuery("(any-pointer: fine)")
  const aimX = useMotionValue(0)
  const aimY = useMotionValue(0)
  const tiltX = useSpring(aimX, { stiffness: 160, damping: 26 })
  const tiltY = useSpring(aimY, { stiffness: 160, damping: 26 })

  useEffect(() => {
    const element = stage.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.intersectionRatio >= 0.45
        setInView(visible)
        if (visible) setEntered(true)
      },
      { threshold: 0.45 }
    )
    const updateVisibility = () => setPageVisible(!document.hidden)
    observer.observe(element)
    updateVisibility()
    document.addEventListener("visibilitychange", updateVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", updateVisibility)
    }
  }, [])

  const play = inView && pageVisible && !interacted && allowMotion
  const stopDemo = () => setInteracted(true)
  const resetTilt = () => {
    aimX.set(0)
    aimY.set(0)
  }

  return (
    <div
      ref={stage}
      className={styles.stage}
      data-device-stage
      data-combo={flows.length > 1 || undefined}
      data-open={entered || undefined}
      data-playing={play || undefined}
      onFocusCapture={stopDemo}
      onPointerDownCapture={stopDemo}
      onWheelCapture={stopDemo}
      onPointerMove={(event) => {
        if (!allowMotion || event.pointerType !== "mouse" || event.buttons)
          return
        if (!finePointer) return
        const bounds = event.currentTarget.getBoundingClientRect()
        aimY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 7)
        aimX.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 5)
      }}
      onPointerLeave={resetTilt}
    >
      {flows.map((flow) => (
        <DeviceDemo
          key={flow.device}
          flow={flow}
          tiltX={tiltX}
          tiltY={tiltY}
          play={play}
          reduceMotion={!allowMotion}
        />
      ))}
    </div>
  )
}
