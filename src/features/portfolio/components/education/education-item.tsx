import { PlusIcon } from "lucide-react"

import { Markdown } from "@/components/markdown"
import type { Education } from "@/features/portfolio/types/education"

import styles from "../experiences/experience.module.css"

export function EducationItem({ item }: { item: Education }) {
  return (
    <li className={styles.stop}>
      <details className={styles.job}>
        <summary id={`education-${item.id}`} className={styles.summary}>
          <span className={styles.year} aria-hidden>
            {item.period.start}
          </span>
          <span className={styles.info}>
            <span className={styles.company}>{item.degree}</span>
            <span className={styles.title}>
              {item.school}
              <span className={styles.dates}>
                {item.period.start} – {item.period.end ?? "Present"}
              </span>
            </span>
          </span>
          <span className={styles.toggle} aria-hidden>
            <PlusIcon />
          </span>
        </summary>
        {item.description && (
          <div className={styles.panel}>
            <div className={`${styles.role} ${styles.story}`}>
              <Markdown>{item.description}</Markdown>
            </div>
          </div>
        )}
      </details>
    </li>
  )
}
