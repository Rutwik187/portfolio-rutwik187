import { useEffect, useRef } from "react"
import { motion, useInView, useTransform } from "motion/react"

import styles from "./computer-screen.module.css"
import { usePointerMotion } from "./use-pointer-motion"

const heart =
  "M-42 -31h13v-13h20v13H9v-13h20v13h13V4H30v13H17v13H6v11H-6V30h-11V17h-13V4h-12z"

export function ComputerScreen() {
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
      x.set((28 * dx) / distance)
      y.set((22 * dy) / distance)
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
      viewBox="0 0 340 400"
    >
      <g transform="translate(170 200) skewX(13) rotate(6)">
        <rect
          x="-165"
          y="-175"
          width="330"
          height="350"
          rx="45"
          fill="#090909"
        />
        <g className={styles.phosphor}>
          <motion.g style={{ x, y }}>
            <g className={styles.eyes}>
              <path d="M-111 -49h18v-19h42v19h18v36h-18v-32h-42v32h-18zM33 -49h18v-19h42v19h18v36H93v-32H51v32H33z" />
            </g>
            <g className={styles.hearts}>
              <path transform="translate(-72 -39)" d={heart} />
              <path transform="translate(72 -39)" d={heart} />
            </g>
          </motion.g>
          <motion.g style={{ x: smileX, y: smileY }}>
            <path d="M-68 28h22v21h19v14h54V49h19V28h22v23H49v17H29v14h-58V68h-20V51h-19z" />
          </motion.g>
        </g>
      </g>
    </svg>
  )
}
