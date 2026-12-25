import { Mr_Dafoe } from "next/font/google"
import { ArrowUpRightIcon, DownloadIcon } from "lucide-react"

import { SignatureUnderline } from "@/components/rutwik-mark"

import { SOCIAL_LINKS } from "../data/social-links"
import { USER } from "../data/user"
import { DesktopAssistant } from "./desktop-assistant"
import styles from "./profile-header.module.css"
import { SOCIAL_ICONS } from "./social-link-icons"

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
            <ArrowUpRightIcon aria-hidden />
          </a>
          <h1 id="hero-title" className={styles.name}>
            {USER.firstName}{" "}
            <span className={signature.className}>
              {USER.lastName}
              <SignatureUnderline />
            </span>
          </h1>
          <p className={styles.title}>{USER.jobTitle}</p>
        </div>
        <DesktopAssistant />
        <div className={styles.details}>
          <p className={styles.intro}>
            I’ve spent 5+ years building apps for {USER.clientCount}
            &nbsp;clients.{" "}
            <span>
              I lead 12 engineers at{" "}
              <a href={`#experience-${job.experienceId}`}>{job.company}</a>.
            </span>
          </p>
          <div className={styles.actions}>
            <a href="#work" className={styles.primary}>
              View work
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M3 4Q17 3 16 21M9 14l7 7 6-8" />
              </svg>
            </a>
            <a
              href="/rutwik-shinde-resume.pdf"
              download
              className={styles.resume}
            >
              Résumé <DownloadIcon aria-hidden />
            </a>
            <div className={styles.socials}>
              {SOCIAL_LINKS.map(({ name, href, title }) => (
                <a
                  key={name}
                  aria-label={title}
                  title={title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SOCIAL_ICONS[name]}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
