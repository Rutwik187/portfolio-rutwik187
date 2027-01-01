import Image from "next/image"
import dog from "@/assets/night/mail-dog.webp"
import postBox from "@/assets/night/post-box.webp"
import { ArrowUpRightIcon } from "lucide-react"

import { AgentAskCard } from "@/components/agent/agent-ask-card"
import { Sun } from "@/components/daylight/sun"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import styles from "./contact.module.css"
import { EmailButton } from "./email-button"
import { BriefInline } from "./hire/brief-inline"
import { CurrentLocalTimeItem } from "./overview/current-local-time-item"

/** The sun lands as the full stop of the title, and the night opens out of it. */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-scene
      data-ground
      data-field="night"
      className={styles.contact}
    >
      <div
        data-turn="night"
        data-rest="after"
        className={styles.turn}
        suppressHydrationWarning
      >
        <div data-stage>
          <div
            data-before
            data-field="day"
            aria-hidden
            suppressHydrationWarning
          >
            <p className={`type-display ${styles.title}`}>
              <Title />
            </p>
          </div>
          <div data-after data-field="night" suppressHydrationWarning>
            <h2 id="contact-title" className={`type-display ${styles.title}`}>
              <a href="#contact">
                <Title />
              </a>
            </h2>
            <div className={styles.details}>
              <p className={styles.pitch}>
                I’m open to full-time roles, freelance projects and contracts.{" "}
                <a href="/hire">See my services and experience</a>.
              </p>
              <dl className={styles.reach}>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <EmailButton className={styles.email} />
                  </dd>
                </div>
                <div>
                  <dt>Pune time</dt>
                  <dd>
                    <CurrentLocalTimeItem timeZone={USER.timeZone} />
                  </dd>
                </div>
                <div>
                  <dt>Elsewhere</dt>
                  <dd className={styles.links}>
                    {SOCIAL_LINKS.map(({ name, title, href }) => (
                      <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {title}
                        <ArrowUpRightIcon aria-hidden />
                      </a>
                    ))}
                    <AgentAskCard />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.run}>
        <Image
          src={postBox}
          alt=""
          sizes="(width < 48rem) 26vw, 14vw"
          className={styles.box}
        />
        <div className={styles.dog}>
          <Image
            src={dog}
            alt="A golden retriever leaps to a post box with your letter."
            sizes="(width < 48rem) 72vw, 40vw"
          />
        </div>
      </div>

      <div className={`rail ${styles.letter}`}>
        <h3 className="rail-title">Or send a letter</h3>
        <BriefInline />
      </div>
    </section>
  )
}

function Title() {
  return (
    <>
      <span>Let’s</span>{" "}
      <span>
        talk
        <Sun className={styles.stop} />
      </span>
    </>
  )
}
