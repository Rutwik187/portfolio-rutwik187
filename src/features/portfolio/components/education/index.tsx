import { EDUCATION } from "@/features/portfolio/data/education"

import styles from "../experiences/experience.module.css"
import { EducationItem } from "./education-item"

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className={styles.school}
    >
      <h3
        id="education-title"
        className="type-display text-tile leading-[0.92]"
      >
        Education
      </h3>
      <ul>
        {EDUCATION.map((item) => (
          <EducationItem key={item.id} item={item} />
        ))}
      </ul>
    </section>
  )
}
