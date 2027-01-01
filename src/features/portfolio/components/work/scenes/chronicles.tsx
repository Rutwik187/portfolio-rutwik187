import type { CSSProperties } from "react"
import Image from "next/image"
import bicycle from "@/assets/scenes/bicycle.webp"
import issue1 from "@/assets/scenes/issue-1.webp"
import issue2 from "@/assets/scenes/issue-2.webp"
import issue3 from "@/assets/scenes/issue-3.webp"

import styles from "./scenes.module.css"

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
        <Image src={bicycle} alt="" sizes="(width < 60rem) 94vw, 53vw" />
      </span>
    </>
  )
}
