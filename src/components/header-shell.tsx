"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { motion, useScroll } from "motion/react"

/**
 * The bar takes the colour of the block passing under it, so it always looks
 * printed on the page and its links keep their contrast.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const ref = useRef<HTMLElement>(null)
  const [field, setField] = useState(pathname === "/" ? "poster" : undefined)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const blocks = [
      ...document.querySelectorAll<HTMLElement>(
        "main [data-field]:not([data-field=band]), footer[data-field]"
      ),
    ]
    const under = new Set<Element>()
    let observer: IntersectionObserver | undefined

    // Watch one line across the middle of the bar.
    function watch() {
      const line = Math.round((ref.current?.offsetHeight ?? 80) / 2)
      observer?.disconnect()
      under.clear()
      observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (isIntersecting) under.add(target)
            else under.delete(target)
          }
          setField(blocks.findLast((block) => under.has(block))?.dataset.field)
        },
        { rootMargin: `-${line}px 0px ${line + 1 - window.innerHeight}px` }
      )
      blocks.forEach((block) => observer?.observe(block))
    }

    watch()
    window.addEventListener("resize", watch)
    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", watch)
    }
  }, [pathname])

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
