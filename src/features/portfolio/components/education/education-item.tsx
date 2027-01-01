import Image, { type StaticImageData } from "next/image"

import { Markdown } from "@/components/markdown"
import type { Education } from "@/features/portfolio/types/education"

import styles from "../experiences/experience.module.css"

export function EducationItem({
  item,
  scene,
}: {
  item: Education
  scene: StaticImageData
}) {
  return (
    <div id={`education-${item.id}`} data-stop className={styles.stop}>
      <Image src={scene} alt="" sizes="86vw" className={styles.drawing} />
      <div className={styles.name}>
        <h3 className="type-display text-tile">{item.degree}</h3>
        <p>
          {item.period.start} – {item.period.end ?? "now"}
        </p>
      </div>
      <p className={styles.title}>{item.school}</p>
      {item.description && (
        <div className={styles.story}>
          <Markdown>{item.description}</Markdown>
        </div>
      )}
    </div>
  )
}
