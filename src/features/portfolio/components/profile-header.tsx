import Image, { getImageProps } from "next/image"
import day from "@/assets/desk/day.webp"
import night from "@/assets/desk/night.webp"
import { ArrowDownIcon, DownloadIcon } from "lucide-react"

import { Sun } from "@/components/daylight/sun"

import { USER } from "../data/user"
import { DeskSpots } from "./desk-spots"
import { HeroAsk } from "./hero-ask"
import styles from "./profile-header.module.css"

// Phones get fewer pixels than their screens have: the drawing is the first
// thing they wait for, and it stays sharp at 1.7 times its size.
const SIZES =
  "(width < 40rem) 88vw, (width < 56rem) 104vh, (max-aspect-ratio: 11/10) 104vh, 96vw"

/**
 * The opening: one drawing of the desk in Pune, as wide as the screen. On the
 * first scroll the night opens out of its sun, line for line over the day.
 */
export function ProfileHeader() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-scene
      data-ground
      data-field="day"
      data-turn="night"
      data-rest="before"
      className={styles.hero}
      suppressHydrationWarning
    >
      <Preload src={day} theme="light" />
      <Preload src={night} theme="dark" />

      <div data-stage>
        <div data-before data-field="day" suppressHydrationWarning>
          <div className={styles.desk}>
            <Sun className={`${styles.sun} dark:hidden`} />
            <Sun isMoon className={`${styles.sun} hidden dark:block`} />
            <Image
              src={day}
              alt={`A drawing of ${USER.displayName} at the desk, with headphones, an old computer and a sleeping golden retriever. Behind, the hills of Pune.`}
              sizes={SIZES}
              fetchPriority="high"
              className="dark:hidden"
            />
            <Image
              src={night}
              alt=""
              sizes={SIZES}
              fetchPriority="high"
              className="hidden dark:block"
            />
          </div>
          <Words />
        </div>

        <div
          data-after
          data-field="night"
          aria-hidden
          className="dark:hidden"
          suppressHydrationWarning
        >
          <div className={styles.desk}>
            <Sun isMoon className={styles.sun} />
            <Image src={night} alt="" sizes={SIZES} fetchPriority="low" />
          </div>
          <Words isCopy />
        </div>

        <DeskSpots className={`${styles.desk} ${styles.front}`} />
        <div className={styles.ask}>
          <HeroAsk />
        </div>
      </div>
    </section>
  )
}

/**
 * Both drawings are in the page, and eager loading would fetch the hidden one
 * too. So they load lazily, and this fetches the right one from the start.
 */
function Preload({ src, theme }: { src: typeof day; theme: "light" | "dark" }) {
  const { props } = getImageProps({ src, alt: "", sizes: SIZES })
  return (
    <link
      rel="preload"
      as="image"
      imageSrcSet={props.srcSet}
      imageSizes={SIZES}
      media={`(prefers-color-scheme: ${theme})`}
      fetchPriority="high"
    />
  )
}

/** The night shows the same words, so the circle can pass through them. */
function Words({ isCopy = false }: { isCopy?: boolean }) {
  const Name = isCopy ? "p" : "h1"
  const tabIndex = isCopy ? -1 : undefined
  return (
    <div className={styles.words}>
      <Name
        id={isCopy ? undefined : "hero-title"}
        className={`type-display ${styles.name}`}
      >
        <span>
          <span>{USER.firstName}</span>
        </span>{" "}
        <span>
          <span>{USER.lastName}</span>
        </span>
      </Name>
      <div className={styles.side}>
        <p>
          {isCopy
            ? "Next.js by day, LLMs by night. And the dog sleeps through both."
            : `${USER.jobTitle} in Pune, India. I build web apps, mobile apps and AI tools, and I lead a team of 12.`}
        </p>
        <div className={styles.links}>
          <a href="#work" tabIndex={tabIndex}>
            See the work <ArrowDownIcon aria-hidden />
          </a>
          <a href="/rutwik-shinde-resume.pdf" download tabIndex={tabIndex}>
            Résumé <DownloadIcon aria-hidden />
          </a>
        </div>
      </div>
    </div>
  )
}
