import Image from "next/image"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import type { Work } from "../../types/work"
import { CaseOpenButton } from "./case-open-button"
import { ProjectCard } from "./project-card"
import styles from "./work.module.css"

/** One project: its name, what the client asked, and the one rule it obeys. */
export function CaseOpener({
  work,
  isFirst,
}: {
  work: Work
  isFirst: boolean
}) {
  const { id, title, kind, year, brief, checkpoint, highlights, links } = work
  return (
    <li
      id={`case-${id}`}
      data-step
      data-active={isFirst || undefined}
      className={styles.item}
    >
      <ProjectCard id={id} isPicture className={styles.picture}>
        <ProjectPicture work={work} />
      </ProjectCard>

      <div className={styles.heading}>
        <h3 className="type-name">
          <CaseOpenButton id={id} title={title} />
        </h3>
        <p>
          {kind}
          <span className={styles.year}>, {year.toLowerCase()}</span>
        </p>
      </div>

      <div className={styles.more}>
        <div>
          <p className={styles.brief}>{brief}</p>
          <p className={styles.rule}>
            <strong>{checkpoint.label}</strong>
            {highlights[checkpoint.highlight]}
          </p>
          <p className={styles.links}>
            <ProjectCard id={id} className={styles.read}>
              Read the case
              <ArrowRightIcon aria-hidden />
            </ProjectCard>
            <a href={links[0].href} target="_blank" rel="noopener">
              {links[0].label}
              <ArrowUpRightIcon aria-hidden />
            </a>
          </p>
        </div>
      </div>
    </li>
  )
}

const SCREEN = "(width >= 64rem) 60vw, (width >= 48rem) 56vw, 100vw"
const PHONE = "(width >= 64rem) 14vw, 24vw"

function ProjectPicture({ work: { scene } }: { work: Work }) {
  if ("phones" in scene)
    return (
      <span className={`${styles.window} ${styles.app}`}>
        {scene.phones.map((src) => (
          <Image key={src.src} src={src} alt="" sizes={PHONE} />
        ))}
      </span>
    )

  return (
    <>
      <span className={styles.window}>
        <Image src={scene.screen} alt="" sizes={SCREEN} placeholder="blur" />
      </span>
      <span className={styles.phone}>
        <Image src={scene.phone} alt="" sizes={PHONE} />
      </span>
    </>
  )
}
