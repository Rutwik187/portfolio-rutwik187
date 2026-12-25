import { ArrowDownIcon, DownloadIcon } from "lucide-react"

import { USER } from "../data/user"
import { DesktopAssistant } from "./desktop-assistant"
import { HeroAsk } from "./hero-ask"
import styles from "./profile-header.module.css"

export function ProfileHeader() {
  const job = USER.jobs[0]

  return (
    <section id="top" aria-labelledby="hero-title" className="page-container">
      <div className={styles.hero}>
        <div className={styles.identity}>
          <a href="#contact" className={styles.availability}>
            <span aria-hidden />
            Available for work
          </a>
          <h1 id="hero-title" className={styles.name}>
            {USER.firstName}{" "}
            <span>
              {USER.lastName}
              <svg aria-hidden viewBox="0 0 222 12" fill="currentColor">
                <path d="M1 9C53 0 153-1 221 5C158 4 74 5 7 11Q2 11 1 9Z" />
              </svg>
            </span>
          </h1>
          <p className={styles.title}>{USER.jobTitle}</p>

          <p className={styles.intro}>
            I’ve built apps for {USER.clientCount}&nbsp;clients.{" "}
            <span>
              I lead 12 engineers at{" "}
              <a href={`#experience-${job.experienceId}`}>{job.company}</a>.
            </span>
          </p>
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
