import { useSpring } from "motion/react"

import { useMediaQuery } from "@/hooks/use-media-query"

const follow = { duration: 500, bounce: 0.2 }

export function usePointerMotion() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  )
  const x = useSpring(0, follow)
  const y = useSpring(0, follow)
  return { enabled, x, y }
}
