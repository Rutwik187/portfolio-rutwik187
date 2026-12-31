import { MapPinIcon } from "lucide-react"

import { Markdown } from "@/components/markdown"
import type { ExperiencePosition } from "@/features/portfolio/types/experiences"

import styles from "./experience.module.css"

export function ExperiencePositionItem({
  position,
  location,
}: {
  position: ExperiencePosition
  location?: string
}) {
  return (
    <div className={styles.role}>
      <h3>{position.headline ?? position.title}</h3>
      {position.description && (
        <div className={styles.story}>
          <Markdown>{position.description}</Markdown>
        </div>
      )}
      <ul className={styles.tools} aria-label="Technologies">
        {position.skills?.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      {location && (
        <p className={styles.place}>
          <MapPinIcon aria-hidden />
          {location}
        </p>
      )}
    </div>
  )
}
