import Image from "next/image"
import Link from "next/link"
import pair from "@/assets/night/pair.webp"

import { TEMPLATE_CREDIT } from "@/config/site"
import { Sun } from "@/components/daylight/sun"
import { Bhetu, Punha } from "@/components/marathi"
import { RutwikLogo } from "@/components/rutwik-mark"
import { USER } from "@/features/portfolio/data/user"

import styles from "./site-footer.module.css"

const BUILD_YEAR = new Date(
  process.env.BUILD_TIMESTAMP ?? Date.now()
).getFullYear()

/** The last screen of every page: the two of us and the moon. */
export function SiteFooter() {
  return (
    <footer data-scene data-ground data-field="night" className={styles.footer}>
      <div data-turn="night" data-rest="after" suppressHydrationWarning>
        <div data-stage>
          <div
            data-before
            data-field="day"
            aria-hidden
            suppressHydrationWarning
          >
            <Sun className={styles.sun} />
            <Farewell />
          </div>
          <div data-after data-field="night" suppressHydrationWarning>
            <Sun isMoon className={styles.sun} />
            <Farewell />
          </div>
          <Image
            src={pair}
            alt={`${USER.displayName} and a golden retriever sit side by side and look at the moon.`}
            sizes="(max-aspect-ratio: 1/1) min(70vw, 35vh), min(60vh, 42vw)"
            className={styles.pair}
          />
        </div>
      </div>
      <div className={styles.end}>
        <div>
          <Link href="/#top" aria-label="Back to the top">
            <RutwikLogo />
          </Link>
          <p>Built in Pune on cutting chai.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/play">Play snake</Link>
          <a href="/llms.txt" target="_blank">
            llms.txt
          </a>
          <a href={TEMPLATE_CREDIT.url} target="_blank" rel="noopener">
            Template credit
          </a>
          <p>
            © {BUILD_YEAR} {USER.displayName}
          </p>
        </nav>
      </div>
    </footer>
  )
}

function Farewell() {
  return (
    <>
      <p className={styles.farewell} role="img" aria-label="Punha bhetu">
        <Punha />
        <Bhetu />
      </p>
      <p className={styles.meaning}>See you again, in Marathi</p>
    </>
  )
}
