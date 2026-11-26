import { EDUCATION } from "@/features/portfolio/data/education"

import { SpineEntry } from "../experiences/experience-item"
import { EducationItem } from "./education-item"

const ID = "education"

/** Education closes the date spine. */
export function Education() {
  return (
    <div id={ID} aria-labelledby={`${ID}-title`} role="region">
      <h3 id={`${ID}-title`} className="sr-only">
        Education
      </h3>
      <ol>
        {EDUCATION.map((item, index) => (
          <SpineEntry
            key={item.id}
            id={`education-${item.id}`}
            label="Education"
            isLast={index === EDUCATION.length - 1}
            dates={`${item.period.start} – ${item.period.end ?? "now"}`}
          >
            <EducationItem item={item} />
          </SpineEntry>
        ))}
      </ol>
    </div>
  )
}
