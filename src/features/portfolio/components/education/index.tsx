import type { StaticImageData } from "next/image"

import { EDUCATION } from "@/features/portfolio/data/education"

import { EducationItem } from "./education-item"

/** The last stop of the path: where it started. */
export function Education({ scene }: { scene: StaticImageData }) {
  return (
    <section id="education" aria-label="Education">
      {EDUCATION.map((item) => (
        <EducationItem key={item.id} item={item} scene={scene} />
      ))}
    </section>
  )
}
