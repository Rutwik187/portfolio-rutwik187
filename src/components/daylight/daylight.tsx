"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import moon from "@/assets/night/moon.webp"

import { useMediaQuery } from "@/hooks/use-media-query"

import { startDaylight } from "./engine"
import { MOON_SIZES } from "./sun"

/** The flying sun of every page. Readers who ask for less motion never see it. */
export function Daylight() {
  const flier = useRef<HTMLDivElement>(null)
  const allowMotion = useMediaQuery("(prefers-reduced-motion: no-preference)")

  useEffect(() => {
    if (allowMotion && flier.current) return startDaylight(flier.current)
  }, [allowMotion])

  return (
    <div ref={flier} data-flier aria-hidden>
      <Image
        data-moon
        src={moon}
        alt=""
        sizes={MOON_SIZES}
        fetchPriority="low"
      />
    </div>
  )
}
