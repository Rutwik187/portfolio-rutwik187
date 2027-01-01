import { Sun } from "@/components/daylight/sun"

import { SELECTED_WORK } from "../../data/work"
import { CaseOpener } from "./case-opener"
import { WorkDialogLoader } from "./work-dialog-loader"
import { WorkStage } from "./work-stage"
import styles from "./work.module.css"

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      data-scene
      data-route="still"
      data-ground
      data-field="night"
      className="scroll-mt-0"
    >
      <WorkStage>
        <Sun isMoon className={styles.moon} />
        <h2 id="work-title" className={styles.title}>
          <a href="#work">Selected work</a>
        </h2>
        <ol className={styles.items}>
          {SELECTED_WORK.map((work, i) => (
            <CaseOpener
              key={work.id}
              work={work}
              place={i + 1}
              count={SELECTED_WORK.length}
            />
          ))}
        </ol>
        <nav aria-label="Projects" className={styles.names}>
          {SELECTED_WORK.map(({ id, title }) => (
            <a key={id} href={`#case-${id}`}>
              {title}
            </a>
          ))}
        </nav>
      </WorkStage>
      <WorkDialogLoader />
    </section>
  )
}
