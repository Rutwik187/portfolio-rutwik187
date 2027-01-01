"use client"

import { useEffect, useRef, type ReactNode } from "react"

import styles from "./experience.module.css"

/** Opens the drawing of the last stop that has reached the middle of the screen. */
export function CareerPath({ children }: { children: ReactNode }) {
  const path = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!path.current) return
    const stops = [...path.current.querySelectorAll("[data-stop]")]
    const places = [...path.current.querySelectorAll("[data-place]")]
    const observer = new IntersectionObserver(
      () => {
        const middle = window.innerHeight / 2
        const at = stops.findLastIndex(
          (stop) => stop.getBoundingClientRect().top < middle
        )
        places.forEach((place, i) =>
          place.toggleAttribute("data-open", i <= Math.max(at, 0))
        )
      },
      // All of the page above the middle, so a jump over the section counts.
      { rootMargin: "100000px 0px -50%" }
    )
    stops.forEach((stop) => observer.observe(stop))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={path} className={styles.path}>
      {children}
    </div>
  )
}
