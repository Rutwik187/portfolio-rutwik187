import { DownloadIcon } from "lucide-react"

import { XRaySection } from "@/components/x-ray/x-ray-section"
import { Education } from "@/features/portfolio/components/education"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"

import { SectionHead } from "../section-head"
import { ExperienceItem } from "./experience-item"

export function Experiences() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="page-container"
    >
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <SectionHead
          id="experience-title"
          href="#experience"
          title="Experience"
        />
        <a
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          href="/rutwik-shinde-resume.pdf"
          download
        >
          Résumé <DownloadIcon className="size-4" aria-hidden />
        </a>
      </div>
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
