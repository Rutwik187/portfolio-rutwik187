import { Mr_Dafoe } from "next/font/google"
import { ArrowDownIcon, DownloadIcon } from "lucide-react"

import { USER } from "../data/user"
import { DesktopAssistant } from "./desktop-assistant"
import { HeroAsk } from "./hero-ask"
import styles from "./profile-header.module.css"

const signature = Mr_Dafoe({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
})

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
            <span className={signature.className}>{USER.lastName}</span>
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
