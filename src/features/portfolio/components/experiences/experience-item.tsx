import type { Experience } from "../../types/experiences"
import { ExperiencePositionItem } from "./experience-position-item"

export function ExperienceItem({ experience }: { experience: Experience }) {
  return (
    <li id={`experience-${experience.id}`}>
      {experience.positions.map((position) => (
        <ExperiencePositionItem
          key={position.id}
          company={experience.companyName}
          position={position}
          location={experience.location}
        />
      ))}
    </li>
  )
}
