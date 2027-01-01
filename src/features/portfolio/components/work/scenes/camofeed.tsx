import type { CSSProperties } from "react"
import Image from "next/image"
import computer from "@/assets/scenes/computer.webp"
import head from "@/assets/scenes/head.webp"
import excel from "@/assets/work/camofeed/near-excel.webp"
import github from "@/assets/work/camofeed/near-github.webp"
import feed from "@/assets/work/camofeed/near-normal.webp"
import outlook from "@/assets/work/camofeed/near-outlook.webp"
import slack from "@/assets/work/camofeed/near-slack.webp"

import styles from "./scenes.module.css"

const DISGUISES = [github, slack, outlook, excel]
const SCREEN = "(width < 60rem) 56vw, 30vw"

/**
 * He reads X at work. When someone comes near, he ducks and the screen turns
 * into a work app. The mouse is that someone too.
 */
export function CamofeedScene() {
  return (
    <span className={`${styles.thing} ${styles.computer}`}>
      <span className={styles.head}>
        <Image src={head} alt="" sizes="(width < 60rem) 44vw, 24vw" />
        <i className={styles.eye} />
        <i className={styles.eye} />
      </span>
      <span className={styles.screen}>
        <Image src={feed} alt="" sizes={SCREEN} />
        {DISGUISES.map((src, i) => (
          <Image
            key={src.src}
            src={src}
            alt=""
            sizes={SCREEN}
            className={styles.disguise}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </span>
      <Image src={computer} alt="" sizes="(width < 60rem) 90vw, 50vw" />
      <i className={`${styles.eye} ${styles.dogEye}`} />
    </span>
  )
}
