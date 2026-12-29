"use client"

import { useState } from "react"
import Image from "next/image"
import cosmos from "@/assets/landscapes/cosmos.webp"
import orbit from "@/assets/landscapes/orbit.webp"
import starlight from "@/assets/landscapes/starlight.webp"
import portrait from "@/assets/rutwik.webp"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { USER } from "../data/user"
import styles from "./portrait-stack.module.css"

const prints = [
  {
    src: portrait,
    alt: USER.displayName,
    caption: "Rutwik · Pune, India",
  },
  {
    src: cosmos,
    alt: "A walker and a dog under giant white flowers at sunrise",
    caption: "Study 01 · First light",
  },
  {
    src: starlight,
    alt: "Starlight curls above a path through the blue flowers",
    caption: "Study 02 · Star trails",
  },
  {
    src: orbit,
    alt: "A man and his dog at the water’s edge under a ringed planet",
    caption: "Study 03 · Low orbit",
  },
]

export function PortraitStack() {
  const [index, setIndex] = useState(0)
  const current = prints[index]
  function turn(step: number) {
    setIndex((next) => (next + step + prints.length) % prints.length)
  }
  return (
    <div
      role="group"
      aria-label="Portrait and artwork"
      className={styles.album}
    >
      <div className={styles.stack}>
        {prints.map(({ src, alt }, i) => (
          <div
            key={src.src}
            aria-hidden={index !== i}
            className={styles.print}
            data-position={(i - index + prints.length) % prints.length}
          >
            <Image src={src} alt={alt} sizes="(min-width: 480px) 296px, 65vw" />
          </div>
        ))}
        <div className={styles.caption} aria-live="polite" aria-atomic="true">
          {current.caption}
          <span className="sr-only">
            , {index + 1} of {prints.length}
          </span>
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Previous print"
          onClick={() => turn(-1)}
        >
          <ArrowLeftIcon aria-hidden />
        </button>
        <span aria-hidden>
          {index + 1} / {prints.length}
        </span>
        <button type="button" aria-label="Next print" onClick={() => turn(1)}>
          <ArrowRightIcon aria-hidden />
        </button>
      </div>
    </div>
  )
}
