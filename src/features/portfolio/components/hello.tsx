import { Markdown } from "@/components/markdown"
import { USER } from "@/features/portfolio/data/user"

import { DesktopAssistant } from "./desktop-assistant"
import styles from "./hello.module.css"
import { SectionHead } from "./section-head"

const ID = "about"

export function Hello() {
  return (
    <section
      id={ID}
      aria-labelledby={`${ID}-title`}
      data-field="desk"
      className={`scroll-mt-(--header-height) ${styles.about}`}
    >
      <div className={styles.words}>
        <SectionHead id={`${ID}-title`} href="#about" title="About me" />
        <div className={styles.story}>
          <Markdown>{USER.about}</Markdown>
        </div>
      </div>
      <DesktopAssistant className={styles.desk} />
    </section>
  )
}
