import Image from "next/image"
import { ArrowUpRightIcon } from "lucide-react"

import type { Work } from "../../types/work"
import { CaseOpenButton } from "./case-open-button"
import { CaseVignette } from "./case-vignette"
import { ProjectCard } from "./project-card"
import styles from "./work.module.css"

export function CaseOpener({ work }: { work: Work }) {
  const cover = Math.max(
    0,
    work.shots.findIndex((shot) => shot.src === work.cover?.src)
  )
  // Phone previews show three consecutive screens side by side.
  const shots =
    work.kind === "Mobile"
      ? [0, 3, 6].filter((index) => work.shots[index + 2]?.device === "phone")
      : [
          cover,
          ...work.shots.flatMap((shot, i) =>
            i !== cover && shot.device === "desktop" ? [i] : []
          ),
        ].slice(0, 3)
  if (!shots.length) shots.push(0)
  return (
    <ProjectCard
      id={work.id}
      title={work.title}
      field={work.field}
      previews={shots.map((index, page) => ({
        index,
        caption: work.shots[index].caption,
        content: (
          <ProjectPreview work={work} index={index} cover={page === 0} />
        ),
      }))}
    >
      <div className={styles.heading}>
        <p className={styles.meta}>
          {work.kind} <span aria-hidden>·</span> {work.year}
        </p>
        <h3>
          <CaseOpenButton id={work.id} title={work.title} />
        </h3>
        <p className={styles.summary}>
          {work.summary}
          {work.vignette.kind === "race" && (
            <span className={styles.proof}>
              . When {work.vignette.requests} guests try to book the last room
              at once, only one booking goes through.
            </span>
          )}
        </p>
        {work.vignette.kind === "race" && (
          <CaseVignette data={work.vignette} className={styles.test} />
        )}
      </div>
      <div aria-hidden className={styles.arrow}>
        <ArrowUpRightIcon />
        <ArrowUpRightIcon />
      </div>
    </ProjectCard>
  )
}

function ProjectPreview({
  work,
  index,
  cover,
}: {
  work: Work
  index: number
  cover: boolean
}) {
  const image = work.shots[index].src
  if (cover && work.cover?.kind === "magazines") {
    // Each cover occupies one column of the real three-column issue archive.
    return (
      <div className={styles.magazines}>
        {["left", "middle", "right"].map((side) => (
          <div key={side}>
            <Image src={image} alt="" sizes="(min-width: 768px) 80vw, 160vw" />
          </div>
        ))}
      </div>
    )
  }
  if (work.kind === "Mobile") {
    return (
      <div className={styles.phones}>
        {work.shots.slice(index, index + 3).map((shot) => (
          <div key={shot.src.src}>
            <Image
              src={shot.src}
              alt=""
              sizes="(min-width: 768px) 19vw, 45vw"
            />
          </div>
        ))}
      </div>
    )
  }
  const phone = cover && work.shots.find((shot) => shot.device === "phone")
  const alternate =
    cover && !phone && work.shots.find((shot) => shot.src !== image)
  const sizes = "(min-width: 768px) 64vw, 130vw"
  return (
    <div className={styles.screen}>
      <div className={styles.window}>
        <Image src={image} alt="" placeholder="blur" sizes={sizes} />
        {alternate && (
          <Image
            className={styles.alternate}
            src={alternate.src}
            alt=""
            sizes={sizes}
          />
        )}
      </div>
      {phone && (
        <div className={styles.phone}>
          <Image src={phone.src} alt="" sizes="(min-width: 768px) 16vw, 34vw" />
        </div>
      )}
    </div>
  )
}
