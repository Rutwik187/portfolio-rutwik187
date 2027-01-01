import type { CSSProperties } from "react"
import Image from "next/image"
import hills from "@/assets/scenes/resort-hills.webp"
import rider from "@/assets/scenes/zip-line.webp"
import bliss from "@/assets/work/prathamesh/site-bliss.webp"
import gocrazy from "@/assets/work/prathamesh/site-gocrazy.webp"
import khed from "@/assets/work/prathamesh/site-khed.webp"
import valley from "@/assets/work/prathamesh/site-valley.webp"

import styles from "./scenes.module.css"

const SITES = [khed, gocrazy, bliss, valley]

/** Four resorts on one line: their websites ride over the hills of Pune. */
export function PrathameshScene() {
  return (
    <>
      <span className={`${styles.thing} ${styles.hills}`}>
        <Image src={hills} alt="" sizes="(width < 60rem) 180vw, 100vw" />
      </span>
      <span className={`${styles.thing} ${styles.ropeway}`}>
        <i className={styles.rope} />
        {SITES.map((src, i) => (
          <span
            key={src.src}
            className={styles.cabin}
            style={{ "--i": i } as CSSProperties}
          >
            <svg viewBox="0 0 100 26" fill="none" aria-hidden>
              <path d="M50 5 9 26M50 5l41 21" />
              <circle cx="46.5" cy="4" r="2.4" />
              <circle cx="53.5" cy="4" r="2.4" />
            </svg>
            <Image src={src} alt="" sizes="(width < 60rem) 48vw, 28vw" />
          </span>
        ))}
      </span>
      <span className={`${styles.thing} ${styles.zipLine}`}>
        <i className={styles.rope} />
        <span className={styles.rider}>
          <Image src={rider} alt="" sizes="(width < 60rem) 60vw, 32vw" />
        </span>
      </span>
    </>
  )
}
