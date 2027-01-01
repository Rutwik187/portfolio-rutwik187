import { Markdown } from "@/components/markdown"
import type { ExperiencePosition } from "@/features/portfolio/types/experiences"

import styles from "./experience.module.css"

export function ExperiencePositionItem({
  position,
}: {
  position: ExperiencePosition
}) {
  return (
    <>
      <p className={styles.title}>
        {position.title}
        {position.headline && <span>{position.headline}</span>}
      </p>
      {position.description && (
        <div className={styles.story}>
          <Markdown>{position.description}</Markdown>
        </div>
      )}
      {position.skills && (
        <p className={styles.tools}>
          <span className="sr-only">Technologies: </span>
          {position.skills.join(", ")}
        </p>
      )}
    </>
  )
}
