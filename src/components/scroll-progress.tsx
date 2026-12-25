"use client"

import { motion, useScroll, useTransform } from "motion/react"

export function ScrollProgress() {
  const { scrollY, scrollYProgress } = useScroll()
  // Keep the sky clear until the first content approaches the sticky links.
  const opacity = useTransform(scrollY, [0, 48], [0, 1])

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-3 -z-10 bg-paper mask-[linear-gradient(black_calc(100%-1.5rem),transparent)] backdrop-blur-lg supports-backdrop-filter:bg-paper/78"
        style={{ opacity }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-brand"
        style={{ scaleX: scrollYProgress }}
      />
    </>
  )
}
