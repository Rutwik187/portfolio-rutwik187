import Image from "next/image"
import portrait from "@/assets/rutwik.webp"
import { ArrowDownIcon, DownloadIcon } from "lucide-react"

import { SOCIAL_LINKS } from "../data/social-links"
import { USER } from "../data/user"
import { DesktopAssistant } from "./desktop-assistant"
import styles from "./profile-header.module.css"
import { SOCIAL_ICONS } from "./social-link-icons"

export function ProfileHeader() {
  return (
    <section aria-labelledby="hero-title" className="page-container">
      <div className={styles.hero}>
        <div className={styles.identity}>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full align-top text-sm font-medium hover:underline hover:underline-offset-4"
          >
            <span className="relative">
              <Image
                className="size-10 rounded-full object-cover md:size-9"
                src={portrait}
                alt=""
                sizes="40px"
                preload
              />
              <span className="absolute right-0 bottom-0 size-3 rounded-full bg-emerald-500 ring-[2.5px] ring-background" />
            </span>
            Available for work
          </a>

          <h1 id="hero-title" className={styles.name}>
            {USER.firstName}{" "}
            <span className="max-md:block">
              {USER.lastName}
              <span className="text-brand" aria-hidden>
                .
              </span>
            </span>
          </h1>
          <p className={styles.title}>
            Full-stack{" "}
            <span className="relative whitespace-nowrap">
              AI engineer
              <svg
                aria-hidden
                viewBox="0 0 240 15"
                preserveAspectRatio="none"
                className="absolute bottom-[-0.17em] left-0 h-[0.26em] w-full overflow-visible fill-brand"
              >
                <path d="M1 11C42 2 129 -3 220 5Q240 7 239 10C155 6 76 7 7 15Q-2 15 1 11Z" />
              </svg>
            </span>
          </p>
          <p className={styles.intro}>
            I’ve spent 5+ years building web, mobile and AI products for{" "}
            {USER.clientCount}&nbsp;clients. Today I lead a team of 12 engineers
            at{" "}
            <a
              href={`#experience-${USER.jobs[0].experienceId}`}
              className="font-semibold text-foreground hover:underline hover:underline-offset-4"
            >
              {USER.jobs[0].company}
            </a>
            .
          </p>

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
            <span
              aria-hidden
              className="mx-1 h-5 w-px bg-rule-2 max-sm:hidden"
            />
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
        <DesktopAssistant />
      </div>
    </section>
  )
}
