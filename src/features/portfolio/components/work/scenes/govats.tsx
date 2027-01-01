import Image from "next/image"
import dinner from "@/assets/scenes/dinner.webp"
import hand from "@/assets/scenes/hand.webp"
import result from "@/assets/work/govats/scan-result.webp"
import scanner from "@/assets/work/govats/scanner.webp"

import styles from "./scenes.module.css"

/** One scan, one meal. The dog waits for the green light. */
export function GovatsScene() {
  return (
    <>
      <span className={`${styles.thing} ${styles.dog}`}>
        <Image src={dinner} alt="" sizes="(width < 60rem) 78vw, 44vw" />
      </span>
      <span className={`${styles.thing} ${styles.hand}`}>
        <span className={styles.phone}>
          <Image src={scanner} alt="" sizes="(width < 60rem) 30vw, 17vw" />
          <Image
            src={result}
            alt=""
            sizes="(width < 60rem) 30vw, 17vw"
            className={styles.result}
          />
        </span>
        <Image src={hand} alt="" sizes="(width < 60rem) 60vw, 34vw" />
      </span>
    </>
  )
}
