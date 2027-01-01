import { Sun } from "@/components/daylight/sun"

import { WORK } from "../../data/work"
import { SectionHead } from "../section-head"
import { CaseOpener } from "./case-opener"
import { MoreBuilds } from "./more-builds"
import { WorkDialogLoader } from "./work-dialog-loader"
import { WorkList } from "./work-list"
import styles from "./work.module.css"

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      data-scene
      data-ground
      data-field="night"
      className="scroll-mt-0"
    >
      <WorkList>
        <SectionHead
          id="work-title"
          href="#work"
          title="Selected work"
          className={styles.title}
        />
        <div className={styles.projects}>
          <Sun isMoon className={styles.moon} />
          <ol>
            {WORK.map((work, i) => (
              <CaseOpener key={work.id} work={work} isFirst={i === 0} />
            ))}
          </ol>
        </div>
      </WorkList>
      <MoreBuilds />
      <WorkDialogLoader />
    </section>
  )
}
