import { TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { SectionHead } from "./section-head"

const ID = "stack"

/** The tools, as a plain directory by category, easy to scan. */
export function TechStack() {
  return (
    <section id={ID} aria-labelledby={`${ID}-title`} className="page-container">
      <SectionHead
        id={`${ID}-title`}
        href={`#${ID}`}
        title="Tech stack"
        className="mb-6 lg:mb-8"
      />

      <dl className="grid gap-x-(--gap-columns) md:grid-cols-8 lg:grid-cols-12">
        {Object.entries(groupByCategory(TECH_STACK)).map(
          ([category, items]) => {
            const categoryId = `${ID}-${category
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "")}`

            return (
              <div
                key={category}
                className="grid gap-y-2 border-t border-rule py-4 md:col-span-8 md:grid-cols-subgrid lg:col-span-12"
              >
                <dt
                  id={categoryId}
                  className="type-display text-title md:col-span-2 lg:col-span-3"
                >
                  {category}
                </dt>

                <dd className="md:col-span-6 lg:col-span-9">
                  <ul
                    aria-labelledby={categoryId}
                    className="grid grid-cols-2 gap-x-(--gap-columns) lg:grid-cols-3"
                  >
                    {items.map((item) => (
                      <ToolRow key={item.key} item={item} />
                    ))}
                  </ul>
                </dd>
              </div>
            )
          }
        )}
      </dl>
    </section>
  )
}

function ToolRow({ item }: { item: TechStackType }) {
  return (
    <li className="flex">
      <a
        data-agent={`tech-${item.key}`}
        href={item.href}
        target="_blank"
        rel="noopener"
        className="flex min-h-10 min-w-0 items-center gap-2 text-[0.9375rem] text-ink-2 transition-colors duration-150 hover:text-foreground [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
      >
        {item.icon}
        <span className="truncate underline decoration-transparent underline-offset-4 hover:decoration-brand-2">
          {item.title}
        </span>
      </a>
    </li>
  )
}

function groupByCategory(
  items: TechStackType[]
): Record<string, TechStackType[]> {
  return items.reduce<Record<string, TechStackType[]>>((acc, item) => {
    for (const category of item.categories) {
      ;(acc[category] ??= []).push(item)
    }
    return acc
  }, {})
}
