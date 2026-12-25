import { ArrowDownIcon, DownloadIcon } from "lucide-react"

import { USER } from "../data/user"
import { DesktopAssistant } from "./desktop-assistant"
import { HeroAsk } from "./hero-ask"
import styles from "./profile-header.module.css"

export function ProfileHeader() {
  return (
    <section id="top" aria-labelledby="hero-title" className="page-container">
      <div className={styles.hero}>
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
    </section>
  )
}
