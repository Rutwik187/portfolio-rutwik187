"use client"

import { useEffect } from "react"
import type Lenis from "lenis"

/**
 * Gives the mouse wheel some weight, so the day turns over evenly. Touch, the
 * keyboard and jumps stay with the browser, and less motion turns it off.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let lenis: Lenis | undefined
    let isGone = false

    void import("lenis").then(({ default: Lenis }) => {
      if (isGone) return
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.13,
        allowNestedScroll: true,
        // A dialog locks the page behind it. Leave its wheel alone.
        virtualScroll: () =>
          getComputedStyle(document.body).overflowY !== "hidden" &&
          getComputedStyle(document.documentElement).overflowY !== "hidden",
      })
    })

    return () => {
      isGone = true
      lenis?.destroy()
    }
  }, [])

  return null
}
