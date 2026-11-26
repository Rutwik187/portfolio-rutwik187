import { SectionHead } from "../section-head"
import { MoreBuilds } from "./more-builds"
import { WorkList } from "./work-list"

const ID = "work"

export function Work() {
  return (
    <section id={ID} aria-labelledby={`${ID}-title`} className="page-container">
      <SectionHead
        id={`${ID}-title`}
        href={`#${ID}`}
        title="Selected work"
        line="Six client projects, with a closer look at how each one works."
        className="3xl:grid-cols-16 lg:[&>h2]:col-span-5 3xl:[&>h2]:col-span-7 lg:[&>p]:col-start-6 3xl:[&>p]:col-span-6 3xl:[&>p]:col-start-8"
      />

      <WorkList />
      <MoreBuilds />
    </section>
  )
}
