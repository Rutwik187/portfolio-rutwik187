import { Markdown } from "@/components/markdown"
import { USER } from "@/features/portfolio/data/user"

import styles from "./hello.module.css"
import { SectionHead } from "./section-head"
import { SunPortrait } from "./sun-portrait"

/** The data is one Markdown list: who I am first, then three facts. */
const [INTRO, ...FACTS] = USER.about
  .trim()
  .split("\n")
  .map((line) => line.replace(/^- /, ""))

/** The sun lands and grows, the day opens out of it, and I stand up in it. */
export function Hello() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      data-scene
      data-ground
      data-field="day"
      className={styles.about}
    >
      <div
        data-turn="day"
        data-rest="after"
        className={styles.turn}
        suppressHydrationWarning
      >
        <div data-stage className={styles.stage}>
          <div
            data-before
            data-field="night"
            aria-hidden
            suppressHydrationWarning
          >
            <div className={styles.words}>
              <p className="type-display text-display">About me</p>
              <div className={styles.intro}>
                <Markdown components={{ a: PlainLink }}>{INTRO}</Markdown>
              </div>
            </div>
          </div>
          <div data-after data-field="day" suppressHydrationWarning>
            <div className={styles.words}>
              <SectionHead id="about-title" href="#about" title="About me" />
              <div className={styles.intro}>
                <Markdown>{INTRO}</Markdown>
              </div>
            </div>
          </div>

          <SunPortrait
            className={styles.portrait}
            sizes="(width < 64rem) 112vw, min(52vw, 84vh)"
          />
        </div>
      </div>

      {/* On small screens the words do not fit beside the sun. */}
      <div className={styles.below}>
        <div className={styles.intro}>
          <Markdown>{INTRO}</Markdown>
        </div>
      </div>

      <ul className={styles.facts}>
        {FACTS.map((fact) => (
          <li key={fact}>
            <Markdown>{fact}</Markdown>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The copy on the night is for the eye only, so its links are plain text. */
function PlainLink({ children }: React.ComponentProps<"a">) {
  return <span className={styles.link}>{children}</span>
}
