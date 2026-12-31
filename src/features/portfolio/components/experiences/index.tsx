import { DownloadIcon } from "lucide-react"

import { XRaySection } from "@/components/x-ray/x-ray-section"
import { Education } from "@/features/portfolio/components/education"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"

import { SectionHead } from "../section-head"
import { CareerPath } from "./career-path"
import { ExperienceItem } from "./experience-item"
import styles from "./experience.module.css"

export function Experiences() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      data-field="wine"
      className="scroll-mt-(--header-height)"
    >
      <div className={styles.head}>
        <SectionHead
          id="experience-title"
          href="#experience"
          title="Experience"
        />
        <a className={styles.resume} href="/rutwik-shinde-resume.pdf" download>
          Résumé <DownloadIcon aria-hidden />
        </a>
      </div>
      <CareerPath>
        {EXPERIENCES.map((experience) => (
          <ExperienceItem key={experience.id} experience={experience} />
        ))}
      </CareerPath>
      <XRaySection id="education">
        <Education />
      </XRaySection>
    </section>
  )
}
