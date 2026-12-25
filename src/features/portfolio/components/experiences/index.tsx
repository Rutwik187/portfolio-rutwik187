import { DownloadIcon } from "lucide-react"

import { XRaySection } from "@/components/x-ray/x-ray-section"
import { Education } from "@/features/portfolio/components/education"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"

import { SectionHead } from "../section-head"
import { CareerPath } from "./career-path"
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
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rule-2 px-4 text-sm font-medium transition-colors hover:border-ink max-[23rem]:px-3"
          href="/rutwik-shinde-resume.pdf"
          download
        >
          <span className="max-[23rem]:sr-only">Résumé</span>{" "}
          <DownloadIcon className="size-4" aria-hidden />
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
