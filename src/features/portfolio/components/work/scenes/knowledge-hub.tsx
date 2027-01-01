import Image from "next/image"
import hill from "@/assets/scenes/paper-hill.webp"
import sheet1 from "@/assets/scenes/sheet-1.webp"
import sheet2 from "@/assets/scenes/sheet-2.webp"
import sheet3 from "@/assets/scenes/sheet-3.webp"
import sheet4 from "@/assets/scenes/sheet-4.webp"

import styles from "./scenes.module.css"

const SHEETS = [sheet1, sheet2, sheet3, sheet4]

/** Out of a mountain of studies, one answer. Each sheet becomes a source. */
export function KnowledgeHubScene() {
  return (
    <>
      <span className={`${styles.thing} ${styles.hill}`}>
        <Image src={hill} alt="" sizes="(width < 60rem) 134vw, 74vw" />
        {SHEETS.map((src) => (
          <Image
            key={src.src}
            src={src}
            alt=""
            sizes="10vw"
            className={styles.sheet}
          />
        ))}
      </span>
      {/* A real answer from the demo library, in the look of the product. */}
      <span className={`${styles.thing} ${styles.answer}`}>
        <b>Trust is borrowed before it is earned</b>
        <span className={styles.passage}>
          Gen Z reads <strong>social and sensory cues</strong> before security
          features, and decides within the first two sessions.
        </span>
        <span className={styles.sources}>
          Sources
          {SHEETS.map((src, i) => (
            <i key={src.src}>{i + 1}</i>
          ))}
        </span>
      </span>
    </>
  )
}
