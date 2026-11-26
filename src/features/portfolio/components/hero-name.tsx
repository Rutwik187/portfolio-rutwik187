"use client"

import { useEffect, useRef } from "react"

import { prefersReducedMotion } from "@/lib/ash"
import { USER } from "@/features/portfolio/data/user"

/**
 * The h1: the name as one flush block that forms out of saffron ash and,
 * under a mouse, breaks into ash and closes again. The text is
 * server-rendered and is the largest paint; the ash is a canvas beside it,
 * started by a small script that loads after the page.
 */
export function HeroName() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const heading = headingRef.current
    const canvas = canvasRef.current
    if (!heading || !canvas || prefersReducedMotion()) return

    let stop: (() => void) | undefined
    let cancelled = false
    import("./hero-name-ash").then(({ startNameAsh }) => {
      if (!cancelled) stop = startNameAsh(heading, canvas)
    })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return (
    <div className="relative w-fit">
      <h1
        ref={headingRef}
        id="hero-title"
        className="name-ash type-marquee wrap-normal text-foreground"
      >
        <span className="block">{USER.firstName}</span>{" "}
        <span className="block tracking-[calc(var(--tracking-marquee)+0.009em)]">
          {USER.lastName}
        </span>
      </h1>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute top-0 left-0 size-0"
        aria-hidden
      />
    </div>
  )
}
