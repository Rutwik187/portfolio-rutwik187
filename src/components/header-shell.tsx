"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { useTheme } from "next-themes"

import { useMetaColor } from "@/hooks/use-meta-color"

/** Whole blocks only: a tile inside one never recolours the bar. */
const BLOCKS = "main section[data-field], footer[data-field]"

/**
 * The bar takes the colour of the section passing under it, so it always looks
 * printed on the page and its links keep their contrast.
 */
export function HeaderShell({
  openings,
  children,
}: {
  /** The colour each page opens with, so the first paint already matches. */
  openings: Record<string, string>
  children: ReactNode
}) {
  const pathname = usePathname()
  const ref = useRef<HTMLElement>(null)
  const [field, setField] = useState<string | undefined>(openings[pathname])
  const { scrollY, scrollYProgress } = useScroll()

  // Sections stream in after the header, so it asks for them each time.
  const matchBlock = useCallback(() => {
    const line = (ref.current?.offsetHeight ?? 80) / 2
    const under = [...document.querySelectorAll<HTMLElement>(BLOCKS)].find(
      (block) => {
        const { top, bottom } = block.getBoundingClientRect()
        return top <= line && bottom > line
      }
    )
    setField(under?.dataset.field)
  }, [])

  useMotionValueEvent(scrollY, "change", matchBlock)

  useEffect(() => {
    const frame = requestAnimationFrame(matchBlock)
    window.addEventListener("resize", matchBlock)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", matchBlock)
    }
  }, [pathname, matchBlock])

  // The browser's own bar takes the same colour. It waits a frame, because the
  // theme class reaches the page after this effect runs.
  const { resolvedTheme } = useTheme()
  const { setMetaColor } = useMetaColor()
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!ref.current) return
      setMetaColor(getComputedStyle(ref.current).getPropertyValue("--paper"))
    })
    return () => cancelAnimationFrame(frame)
  }, [field, resolvedTheme, setMetaColor])

  return (
    <header
      ref={ref}
      data-field={field}
      className="sticky top-0 z-50 bg-paper text-ink motion-safe:transition-colors motion-safe:duration-200 forced-colors:bg-[Canvas]"
    >
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-ink"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  )
}
