import { USER } from "../../data/user"
import { WORK } from "../../data/work"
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
        title="Six products, and the check inside each one"
        line={`Picked from work for ${USER.clientCount} clients since ${USER.buildingSince}. In each one, a saffron line marks the step between a person and the outcome.`}
      />

      <nav aria-label="Jump to a case" className="mb-4 lg:mb-6">
        <ol className="flex flex-wrap gap-2">
          {WORK.map((work, index) => (
            <li key={work.id}>
              <a
                href={`#case-${work.id}`}
                className="flex min-h-9 items-center gap-2 rounded-full border border-rule-2 px-3 text-sm text-ink-2 transition-colors duration-150 hover:border-ink hover:text-foreground"
              >
                <span className="type-label text-brand-strong">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {work.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <WorkList />
      <MoreBuilds />
    </section>
  )
}
