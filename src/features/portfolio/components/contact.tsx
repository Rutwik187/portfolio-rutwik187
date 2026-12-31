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
import { SectionHead } from "./section-head"
import { SOCIAL_ICONS } from "./social-link-icons"

export function Contact() {
  return (
    <section
      id="contact"
      data-field="poster"
      aria-labelledby="contact-title"
      className={`scroll-mt-(--header-height) ${styles.contact}`}
    >
      <SectionHead
        id="contact-title"
        href="#contact"
        title="Let’s work together"
        className={styles.title}
      />
      <div className={styles.body}>
        <div className={styles.pitch}>
          <p>
            I’m open to full-time roles, freelance projects and contracts.{" "}
            <a href="/hire">See my services and experience</a>.
          </p>
          <EmailButton className={styles.email} />
        </div>
        <Image
          className={styles.delivery}
          src={mailRun}
          sizes="(min-width: 64rem) 58vw, 100vw"
          alt="A golden retriever rushes to a postbox with your letter."
        />
        <div className={styles.letter} data-field="letter">
          <BriefInline />
        </div>
      </div>
      <div className={styles.reach}>
        <p className={styles.place}>
          <MapPinIcon aria-hidden />
          {USER.address}
        </p>
        <CurrentLocalTimeItem timeZone={USER.timeZone} />
        <div className={styles.links}>
          {SOCIAL_LINKS.map(({ name, title, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              {SOCIAL_ICONS[name]}
              {title}
              <ArrowUpRightIcon aria-hidden />
            </a>
          ))}
          <AgentAskCard />
        </div>
      </div>
    </section>
  )
}
