import Image, { type StaticImageData } from "next/image"
import aiedx from "@/assets/experience/aiedx.webp"
import alphanext from "@/assets/experience/alphanext.webp"
import globalbees from "@/assets/experience/globalbees.webp"
import priyam from "@/assets/experience/priyam-it.webp"
import { ChevronDownIcon } from "lucide-react"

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
          <span className={styles.model}>
            <Image
              src={scenes[id]}
              alt=""
              sizes="(min-width: 864px) min(16vw, 220px), min(22vw, 112px)"
            />
            {isCurrentEmployer && (
              <span aria-hidden className={styles.note}>
                Here now
                <svg
                  viewBox="0 0 80 55"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M72 5C64 35 40 42 33 27C27 14 58 18 45 34Q36 47 8 45M18 36L6 45L18 52" />
                </svg>
              </span>
            )}
          </span>
          <span className={styles.marker} aria-hidden />
          <span className={styles.info}>
            <span className={styles.dates}>
              {formatMonth(start)} – {end ? formatMonth(end) : "Present"}
            </span>
            <span className={styles.company}>
              {companyName}
              <ChevronDownIcon aria-hidden className={styles.caret} />
            </span>
            <span className={styles.title}>{positions[0].title}</span>
          </span>
          <span className={styles.toggle} aria-hidden>
            <ChevronDownIcon />
          </span>
        </summary>
        <div className={styles.panel}>
          {positions.map((position) => (
            <ExperiencePositionItem
              key={position.id}
              company={companyName}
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
