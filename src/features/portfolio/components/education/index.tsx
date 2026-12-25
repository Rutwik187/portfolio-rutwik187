import { EDUCATION } from "@/features/portfolio/data/education"

import { EducationItem } from "./education-item"

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="grid gap-x-4 gap-y-2 border-y py-6 fade-rule md:grid-cols-[30%_1fr] lg:py-7"
    >
      <h3
        id="education-title"
        className="text-2xl font-[590] tracking-[-0.032em] lg:text-[1.75rem]"
      >
        Education
      </h3>
      <div>
        {EDUCATION.map((item) => (
          <EducationItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
