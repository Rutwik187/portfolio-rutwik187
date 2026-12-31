import { getImageProps } from "next/image"
import tall from "@/assets/portrait/poster-tall.webp"
import wide from "@/assets/portrait/poster.webp"
import { ArrowDownIcon, DownloadIcon } from "lucide-react"

import { Marigold } from "@/components/marigold"

import { USER } from "../data/user"
import { HeroAsk } from "./hero-ask"
import styles from "./profile-header.module.css"
import { Ticker } from "./ticker"

// Same condition as the stacked poster in the stylesheet.
const STACKED = "(width < 56rem), (max-aspect-ratio: 11/10)"

const alt = `${USER.displayName}, smiling, in a dark suit and an open white shirt`
const { props: poster } = getImageProps({
  src: wide,
  alt,
  sizes: "min(92svh, 60vw)",
  fetchPriority: "high",
  loading: "eager",
})
// A little under the true width of 116vw: nobody can see it on a phone at 3x,
// and the file is half the size.
const { props: stacked } = getImageProps({
  src: tall,
  alt,
  sizes: "min(92vw, 60rem)",
})

/** The name splits around the head, so each line reads in two halves. */
function halves(word: string) {
  const middle = Math.ceil(word.length / 2)
  return [word.slice(0, middle), word.slice(middle)]
}

export function ProfileHeader() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-field="poster"
      className={styles.hero}
    >
      <div className={styles.poster}>
        <h1 id="hero-title" aria-label={USER.displayName}>
          <NameLine className={styles.first} word={USER.firstName} />{" "}
          <NameLine className={styles.last} word={USER.lastName} />
        </h1>

        <div className={styles.figure}>
          <picture>
            <source
              media={STACKED}
              srcSet={stacked.srcSet}
              sizes={stacked.sizes}
              width={tall.width}
              height={tall.height}
            />
            <img {...poster} alt={alt} className={styles.portrait} />
          </picture>
        </div>
        <div className={`${styles.figure} ${styles.front}`} aria-hidden>
          <Marigold className={styles.pin} />
        </div>

        <div className={styles.words}>
          <div className={styles.intro}>
            <p className={styles.role}>{USER.jobTitle} in Pune, India</p>
            <p className={styles.line}>
              Since {USER.buildingSince}, I’ve built apps for {USER.clientCount}{" "}
              clients, from online shops to AI assistants that work offline.
            </p>
          </div>
          <div className={styles.reach}>
            <HeroAsk />
            <div className={styles.actions}>
              <a href="#work">
                View work <ArrowDownIcon aria-hidden />
              </a>
              <a href="/rutwik-shinde-resume.pdf" download>
                Résumé <DownloadIcon aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
      <Ticker />
    </section>
  )
}

function NameLine({ word, className }: { word: string; className: string }) {
  return (
    <span className={`${styles.name} ${className}`}>
      {halves(word).map((part) => (
        <span key={part} className={styles.half}>
          <span>{part}</span>
        </span>
      ))}
    </span>
  )
}
