import type { CSSProperties } from "react"
import Image from "next/image"
import bicycle from "@/assets/scenes/bicycle.webp"
import issue1 from "@/assets/scenes/issue-1.webp"
import issue2 from "@/assets/scenes/issue-2.webp"
import issue3 from "@/assets/scenes/issue-3.webp"

import styles from "./scenes.module.css"

/** 28 spokes, crossed as on a real wheel: each leaves the hub beside its place on the rim. */
const SPOKES = Array.from({ length: 28 }, (_, i) => {
  const rim = (i / 28) * 2 * Math.PI
  const hub = rim + (i % 2 ? 0.9 : -0.9)
  const point = (angle: number, radius: number) =>
    `${(50 + radius * Math.cos(angle)).toFixed(1)} ${(50 + radius * Math.sin(angle)).toFixed(1)}`
  return `M${point(hub, 5)}L${point(rim, 49.5)}`
}).join("")

/** Night delivery: the real issues of the magazine fly off the pile. */
export function ChroniclesScene() {
  return (
    <>
      <i className={`${styles.thing} ${styles.road}`} />
      {[issue1, issue2, issue3].map((src, i) => (
        <span
          key={src.src}
          className={`${styles.thing} ${styles.issue}`}
          style={{ "--i": i } as CSSProperties}
        >
          <Image src={src} alt="" sizes="(width < 60rem) 24vw, 14vw" />
        </span>
      ))}
      <span className={`${styles.thing} ${styles.bicycle}`}>
        <span className={styles.ride}>
          {/* The wheels turn behind the frame. */}
          {["19.05%", "82.74%"].map((left) => (
            <svg
              key={left}
              viewBox="0 0 100 100"
              className={styles.wheel}
              style={{ left }}
              aria-hidden
            >
              <path d={SPOKES} />
            </svg>
          ))}
          <Image src={bicycle} alt="" sizes="(width < 60rem) 94vw, 53vw" />
        </span>
      </span>
    </>
  )
}
