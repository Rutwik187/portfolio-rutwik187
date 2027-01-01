import type { CSSProperties } from "react"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { Sun } from "@/components/daylight/sun"

import type { Work } from "../../types/work"
import { CaseOpenButton } from "./case-open-button"
import { ProjectCard } from "./project-card"
import { SCENES } from "./scenes"
import { lengthOf, linesOf } from "./title-size"
import styles from "./work.module.css"

/** One project: its name, one line about it, and a small scene that shows it. */
export function CaseOpener({
  work: { id, title, summary, links },
  place,
  count,
}: {
  work: Work
  place: number
  count: number
}) {
  const Scene = SCENES[id]
  const lines = linesOf(title)
  return (
    <li
      id={`case-${id}`}
      data-step
      data-active={place === 1 || undefined}
      className={styles.item}
    >
      <div className={styles.words}>
        <p className={styles.place}>
          {place} of {count}
        </p>
        <h3
          className={`type-display ${styles.name}`}
          style={
            { "--length": Math.max(...lines.map(lengthOf)) } as CSSProperties
          }
        >
          <CaseOpenButton id={id}>
            {lines.map((line) => (
              <span key={line} className={styles.line}>
                <span>{line} </span>
              </span>
            ))}
          </CaseOpenButton>
        </h3>
        <p className={styles.summary}>{summary}</p>
        <p className={styles.links}>
          <ProjectCard id={id}>
            Read the case
            <ArrowRightIcon aria-hidden />
          </ProjectCard>
          <a href={links[0].href} target="_blank" rel="noopener">
            {links[0].label}
            <ArrowUpRightIcon aria-hidden />
          </a>
        </p>
      </div>

      <div className={styles.scene}>
        <ProjectCard id={id} isPicture className={styles.set}>
          {/* In the plain list every scene brings its own moon. */}
          <Sun isMoon className={styles.still} />
          <Scene />
        </ProjectCard>
      </div>
    </li>
  )
}
