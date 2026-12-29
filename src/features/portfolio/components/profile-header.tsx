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
  return candidates
    ? `image-set(${candidates.join(", ")})`
    : `url("${src.src}")`
}
const desk = {
  "--desk-day": deskImage(day, 640),
  "--desk-night": deskImage(night, 640),
  "--desk-day-small": deskImage(day, 384),
  "--desk-night-small": deskImage(night, 384),
} as CSSProperties

export function ProfileHeader() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className={`page-container ${paper.opening}`}
    >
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
