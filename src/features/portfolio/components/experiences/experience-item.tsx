import Image, { type StaticImageData } from "next/image"
import aiedx from "@/assets/experience/aiedx.webp"
import alphanext from "@/assets/experience/alphanext.webp"
import globalbees from "@/assets/experience/globalbees.webp"
import priyam from "@/assets/experience/priyam-it.webp"
import { PlusIcon } from "lucide-react"

import type { Experience } from "../../types/experiences"
import { ExperiencePositionItem } from "./experience-position-item"
import styles from "./experience.module.css"

const scenes: Record<string, StaticImageData> = {
  globalbees,
  alphanext,
  aiedx,
  "priyam-it": priyam,
}

export function ExperienceItem({ experience }: { experience: Experience }) {
  const { id, companyName, isCurrentEmployer, positions, location } = experience
  const { start } = positions[positions.length - 1].employmentPeriod
  const { end } = positions[0].employmentPeriod

  return (
    <li className={styles.stop}>
      <details name="career" className={styles.job} open={isCurrentEmployer}>
        <summary id={`experience-${id}`} className={styles.summary}>
          {/* The full dates are in the line below the company. */}
          <span className={styles.year} aria-hidden>
            {start.split(".").at(-1)}
          </span>
          <span className={styles.info}>
            <span className={styles.company}>{companyName}</span>
            <span className={styles.title}>
              {positions[0].title}
              <span className={styles.dates}>
                {formatMonth(start)} – {end ? formatMonth(end) : "Present"}
              </span>
            </span>
          </span>
          <span className={styles.model}>
            <Image
              src={scenes[id]}
              alt=""
              sizes="(min-width: 64rem) 34vw, 260px"
            />
          </span>
          <span className={styles.toggle} aria-hidden>
            <PlusIcon />
          </span>
        </summary>
        <div className={styles.panel}>
          {positions.map((position) => (
            <ExperiencePositionItem
              key={position.id}
              position={position}
              location={location}
            />
          ))}
        </div>
      </details>
    </li>
  )
}

function formatMonth(value: string) {
  const [month, year] = value.split(".")
  if (!year) return value
  return new Date(Number(year), Number(month) - 1, 1).toLocaleDateString(
    "en-US",
    { month: "short", year: "numeric" }
  )
}
