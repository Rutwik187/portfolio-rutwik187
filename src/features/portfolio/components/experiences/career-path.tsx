"use client"

import { useEffect, useRef, type ReactNode } from "react"

import styles from "./experience.module.css"

export function CareerPath({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    // Follow links to a job even when a different stop was previously open.
    function revealJob() {
      const target = document.getElementById(location.hash.slice(1))
      if (!target || !listRef.current?.contains(target)) return
      const job = target.closest("details")
      if (job && !job.open) {
        job.open = true
        target.scrollIntoView({ block: "start" })
      }
    }
    revealJob()
    window.addEventListener("hashchange", revealJob)
    return () => window.removeEventListener("hashchange", revealJob)
  }, [])

  return (
    <ol
      ref={listRef}
      className={styles.path}
      onClick={(event) => {
        if (!(event.target instanceof Element)) return
        const summary = event.target.closest("summary")
        if (!summary) return
        // Closing an earlier stop can move the tapped company above the viewport.
        requestAnimationFrame(() => {
          const { top } = summary.getBoundingClientRect()
          const header = parseFloat(getComputedStyle(summary).scrollMarginTop)
          if (top < header) summary.scrollIntoView({ block: "start" })
        })
      }}
    >
      {children}
    </ol>
  )
}
