import { MapPinIcon } from "lucide-react"

import { Markdown } from "@/components/markdown"
import type { ExperiencePosition } from "@/features/portfolio/types/experiences"

import styles from "./experience.module.css"

export function ExperiencePositionItem({
  company,
  position,
  location,
}: {
  company: string
  position: ExperiencePosition
  location?: string
}) {
  return (
    <div className={styles.role}>
      <div>
        <div className={styles.caption}>
          {company}
          {location && (
            <span>
              <MapPinIcon aria-hidden />
              {location}
            </span>
          )}
        </div>
        <h3>{position.headline ?? position.title}</h3>
        <ul className={styles.tools} aria-label="Technologies">
          {position.skills?.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
      {position.description && (
        <div className={styles.story}>
          <Markdown>{position.description}</Markdown>
        </div>
      )}
    </div>
  )
}
