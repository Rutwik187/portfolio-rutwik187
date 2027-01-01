import Image, { type StaticImageData } from "next/image"
import aiedx from "@/assets/experience/aiedx.webp"
import alphanext from "@/assets/experience/alphanext.webp"
import globalbees from "@/assets/experience/globalbees.webp"
import priyam from "@/assets/experience/priyam-it.webp"
import rscoe from "@/assets/experience/rscoe.webp"
import { DownloadIcon } from "lucide-react"

import { Sun } from "@/components/daylight/sun"
import { XRaySection } from "@/components/x-ray/x-ray-section"
import { Education } from "@/features/portfolio/components/education"
import { EDUCATION } from "@/features/portfolio/data/education"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"

import { SectionHead } from "../section-head"
import { CareerPath } from "./career-path"
import { ExperienceItem } from "./experience-item"
import styles from "./experience.module.css"

/** One drawing for each place, by the id of its entry in the data. */
const SCENES: Record<string, StaticImageData> = {
  globalbees,
  alphanext,
  aiedx,
  "priyam-it": priyam,
  rscoe,
}

/**
 * The sun shrinks to a dot on a time line and the jobs pass it. The drawing
 * beside them changes at every stop, and opens out of the same dot.
 */
export function Experiences() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      data-scene
      data-route="straight"
      data-ground
      data-field="day"
    >
      <CareerPath>
        <div className={styles.side}>
          <div className={styles.head}>
            <SectionHead
              id="experience-title"
              href="#experience"
              title="Experience"
              className="text-tile"
            />
            <a
              href="/rutwik-shinde-resume.pdf"
              download
              className={styles.resume}
            >
              Résumé <DownloadIcon aria-hidden />
            </a>
          </div>
          <div className={styles.scenes} aria-hidden>
            {[...EXPERIENCES, ...EDUCATION].map(({ id }, i) => (
              <div key={id} data-place data-open={i === 0 || undefined}>
                <Image src={SCENES[id]} alt="" sizes="44vw" />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.line}>
          <Sun className={styles.dot} />
        </div>

        <div className={styles.stops}>
          <ol>
            {EXPERIENCES.map((experience) => (
              <ExperienceItem
                key={experience.id}
                experience={experience}
                scene={SCENES[experience.id]}
              />
            ))}
          </ol>
          <XRaySection id="education">
            <Education scene={SCENES.rscoe} />
          </XRaySection>
        </div>
      </CareerPath>
    </section>
  )
}
