"use client"

import { useEffect, useRef, type ReactNode } from "react"

import styles from "./experience.module.css"

/** Opens the drawing of the stop that is in the middle of the screen. */
export function CareerPath({ children }: { children: ReactNode }) {
  const path = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!path.current) return
    const stops = [...path.current.querySelectorAll("[data-stop]")]
    const places = [...path.current.querySelectorAll("[data-place]")]
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.findLast(({ isIntersecting }) => isIntersecting)
        if (!entry) return
        const at = stops.indexOf(entry.target)
        places.forEach((place, i) =>
          place.toggleAttribute("data-open", i <= at)
        )
      },
      { rootMargin: "-50% 0px" }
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
