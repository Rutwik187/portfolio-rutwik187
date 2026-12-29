import type { CSSProperties } from "react"
import { getImageProps, type StaticImageData } from "next/image"
import day from "@/assets/pune-day.webp"
import night from "@/assets/pune-night.webp"
import { ArrowDownIcon, DownloadIcon } from "lucide-react"

import { USER } from "../data/user"
import { DesktopAssistant } from "./desktop-assistant"
import { HeroAsk } from "./hero-ask"
import paper from "./paper-tear.module.css"
import styles from "./profile-header.module.css"

// Let CSS select the current theme without downloading both paintings.
function deskImage(src: StaticImageData, width: number) {
  const { props } = getImageProps({ src, alt: "", width })
  const candidates = props.srcSet?.split(", ").map((candidate) => {
    const [url, density] = candidate.split(" ")
    return `url("${url}") ${density}`
  })
  return {
    srcSet: props.srcSet,
    background: candidates
      ? `image-set(${candidates.join(", ")})`
      : `url("${src.src}")`,
  }
}
const paintings = [
  {
    name: "--desk-day",
    media: "(width >= 40rem) and (prefers-color-scheme: light)",
    ...deskImage(day, 640),
  },
  {
    name: "--desk-night",
    media: "(width >= 40rem) and (prefers-color-scheme: dark)",
    ...deskImage(night, 640),
  },
  {
    name: "--desk-day-small",
    media: "(width < 40rem) and (prefers-color-scheme: light)",
    ...deskImage(day, 384),
  },
  {
    name: "--desk-night-small",
    media: "(width < 40rem) and (prefers-color-scheme: dark)",
    ...deskImage(night, 384),
  },
]
const desk = Object.fromEntries(
  paintings.map(({ name, background }) => [name, background])
) as CSSProperties

export function ProfileHeader() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className={`page-container ${paper.opening}`}
    >
      {paintings.map(({ name, media, srcSet }) => (
        <link
          key={name}
          rel="preload"
          as="image"
          imageSrcSet={srcSet}
          media={media}
          fetchPriority="high"
        />
      ))}
      <div className={styles.hero} style={desk}>
        <div className={styles.identity}>
          <h1
            id="hero-title"
            className={styles.name}
            aria-label={USER.displayName}
          >
            {USER.displayName
              .split(/(i)/)
              .map((part, index) =>
                part === "i" ? <span key={index}>{part}</span> : part
              )}
          </h1>
          <p className={styles.title}>{USER.jobTitle}</p>
        </div>
        <DesktopAssistant />
        <div className={styles.details}>
          <HeroAsk />
          <div className={styles.actions}>
            <a href="#work" className={styles.primary}>
              View work <ArrowDownIcon aria-hidden />
            </a>
            <a
              href="/rutwik-shinde-resume.pdf"
              download
              className={styles.resume}
            >
              Résumé <DownloadIcon aria-hidden />
            </a>
          </div>
        </div>
      </div>
      <div className={paper.seam} aria-hidden>
        <div className={paper.tear}>
          <div className={paper.landscape} />
        </div>
      </div>
    </section>
  )
}
