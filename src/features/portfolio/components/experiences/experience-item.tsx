import Image, { type StaticImageData } from "next/image"

import type { Experience } from "../../types/experiences"
import { ExperiencePositionItem } from "./experience-position-item"
import styles from "./experience.module.css"

export function ExperienceItem({
  experience,
  scene,
}: {
  experience: Experience
  scene: StaticImageData
}) {
  const { id, companyName, positions, location } = experience
  const { start } = positions[positions.length - 1].employmentPeriod
  const { end } = positions[0].employmentPeriod

  return (
    <li id={`experience-${id}`} data-stop className={styles.stop}>
      <Image src={scene} alt="" sizes="86vw" className={styles.drawing} />
      <div className={styles.name}>
        <h3 className="type-display text-tile">{companyName}</h3>
        <p>
          {formatMonth(start)} – {end ? formatMonth(end) : "now"}
          <br />
          {location}
        </p>
      </div>
      {positions.map((position) => (
        <ExperiencePositionItem key={position.id} position={position} />
      ))}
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
