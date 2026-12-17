import { useEffect, useId, useRef } from "react"
import { motion, useInView, useTransform } from "motion/react"

import styles from "./computer-screen.module.css"
import { usePointerMotion } from "./use-pointer-motion"

const heart =
  "M-42 -31h13v-13h20v13H9v-13h20v13h13V4H30v13H17v13H6v11H-6V30h-11V17h-13V4h-12z"

export function ComputerScreen() {
  const id = useId()
  const screen = useRef<SVGSVGElement>(null)
  const visible = useInView(screen)
  const { enabled, x, y } = usePointerMotion()
  const smileX = useTransform(x, (value) => value * 0.36)
  const smileY = useTransform(y, (value) => value * 0.36)

  useEffect(() => {
    if (!visible || !enabled) return
    const lookAhead = () => {
      x.set(0)
      y.set(0)
    }
    const lookAt = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !screen.current) return
      const bounds = screen.current.getBoundingClientRect()
      const dx = event.clientX - (bounds.left + bounds.width / 2)
      const dy = event.clientY - (bounds.top + bounds.height / 2)
      // Bound the gaze to the glass, even on ultrawide monitors.
      const distance = Math.max(bounds.width, Math.hypot(dx, dy))
      x.set((42 * dx) / distance)
      y.set((30 * dy) / distance)
    }
    window.addEventListener("pointermove", lookAt)
    document.documentElement.addEventListener("pointerleave", lookAhead)
    return () => {
      window.removeEventListener("pointermove", lookAt)
      document.documentElement.removeEventListener("pointerleave", lookAhead)
      lookAhead()
    }
  }, [visible, enabled, x, y])

  return (
    <svg
      ref={screen}
      aria-hidden
      className={styles.screen}
      viewBox="0 0 540 485"
    >
      <defs>
        {/* Feather into the original window reflection and the curved glass edge. */}
        <radialGradient id={id}>
          <stop stopColor="#261e1c" />
          <stop offset=".72" stopColor="#201b19" />
          <stop offset="1" stopColor="#201b19" stopOpacity="0" />
        </radialGradient>
        <pattern
          id={`${id}-lines`}
          width="8"
          height="7"
          patternUnits="userSpaceOnUse"
        >
          <path
            stroke="#100a08"
            strokeOpacity=".14"
            strokeWidth="2"
            d="M0 1H8"
          />
        </pattern>
        <clipPath id={`${id}-glass`}>
          <path d="M63 12C105 -6 447 18 493 43Q524 53 527 96Q542 300 518 437Q514 464 483 469Q309 493 57 432Q19 424 13 382Q-6 145 42 38Q50 18 63 12Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-glass)`}>
        <ellipse cx="266" cy="245" rx="267" ry="238" fill={`url(#${id})`} />
        <g transform="translate(265 245) rotate(3.4)">
          <g className={styles.phosphor}>
            <motion.g style={{ x, y }}>
              <g className={styles.eyes}>
                <path d="M-102 -112h34v88h-34zM68 -112h34v88H68z" />
              </g>
              <g className={styles.hearts}>
                <path transform="translate(-86 -68)" d={heart} />
                <path transform="translate(86 -68)" d={heart} />
              </g>
            </motion.g>
            <motion.g style={{ x: smileX, y: smileY }}>
              <path d="M-140 19h33v30h32v31h33v20h84V80h33V49h32V19h33v34h-32v31H76v30H42v17h-84v-17h-34V84h-32V53h-32z" />
            </motion.g>
          </g>
          <path d="M-320 -270h640v540h-640z" fill={`url(#${id}-lines)`} />
          <rect className={styles.beam} x="-280" width="560" height="12" />
        </g>
      </g>
    </svg>
  )
}
