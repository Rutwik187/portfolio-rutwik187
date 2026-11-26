import { XRaySection } from "@/components/x-ray/x-ray-section"
import { Education } from "@/features/portfolio/components/education"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"

import { SectionHead } from "../section-head"
import { ExperienceItem } from "./experience-item"

const ID = "experience"

/** The record on one date spine: each company, then education. */
export function Experiences() {
  return (
    <section id={ID} aria-labelledby={`${ID}-title`} className="page-container">
      <SectionHead
        id={`${ID}-title`}
        href={`#${ID}`}
        title="Roles since 2022"
        line="Agents and LLM apps today; web and mobile products before that."
      />

      <ol>
        {EXPERIENCES.map((experience) => (
          <ExperienceItem key={experience.id} experience={experience} />
        ))}
      </ol>

      <XRaySection id="education">
        <Education />
      </XRaySection>
    </section>
  )
}
