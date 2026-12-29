import Image from "next/image"
import mailRun from "@/assets/mail-run.webp"
import { ArrowUpRightIcon, MapPinIcon } from "lucide-react"

import { AgentAskCard } from "@/components/agent/agent-ask-card"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import styles from "./contact.module.css"
import { EmailButton } from "./email-button"
import { BriefInline } from "./hire/brief-inline"
import { CurrentLocalTimeItem } from "./overview/current-local-time-item"
import { ChapterMark } from "./section-head"
import { SOCIAL_ICONS } from "./social-link-icons"

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="page-container"
    >
      <div className={styles.contact}>
        <div className={styles.intro}>
          <a
            href="#contact"
            className="mb-5 inline-flex items-center gap-3 text-3xl"
          >
            <ChapterMark href="#contact" />
            <span className="font-mono text-xs text-muted-ink uppercase">
              Contact
            </span>
          </a>
          <h2 id="contact-title">
            Let’s work
            <br />
            together<span>.</span>
            <svg
              className={styles.flight}
              viewBox="0 0 160 112"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.15"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path
                strokeDasharray="4 6"
                d="M2 101C36 97 72 78 57 58S14 84 57 83Q91 83 110 42"
              />
              <g className={styles.plane}>
                <path fill="var(--brand)" d="M82 23 149 6 120 57 111 38Z" />
                <path fill="var(--paper)" d="M98 32 149 6 109 39 97 48Z" />
                <path d="M97 48 108 37 112 42Z" fill="currentColor" />
              </g>
            </svg>
          </h2>
          <p>
            I’m open to full-time roles, freelance projects and contracts.{" "}
            <a
              href="/hire"
              className="underline decoration-brand underline-offset-4"
            >
              See my services and experience
            </a>
            .
          </p>
          <Image
            className={styles.delivery}
            src={mailRun}
            sizes="(max-width: 976px) 86vw, 480px"
            alt="A golden retriever rushes to a postbox with your letter."
          />
        </div>
        <div className={styles.reach}>
          <EmailButton className={styles.email} />
          <div className={styles.local}>
            <span>
              <MapPinIcon aria-hidden className="size-4" />
              {USER.address}
            </span>
            <CurrentLocalTimeItem timeZone={USER.timeZone} />
          </div>
          <div className={styles.links}>
            {SOCIAL_LINKS.map(({ name, title, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SOCIAL_ICONS[name]}
                {title}
                <ArrowUpRightIcon aria-hidden />
              </a>
            ))}
            <AgentAskCard />
          </div>
        </div>
        <div className={styles.letter}>
          <BriefInline />
        </div>
      </div>
    </section>
  )
}
