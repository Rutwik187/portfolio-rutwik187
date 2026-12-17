import { TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { SectionHead } from "./section-head"

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="page-container"
    >
      <SectionHead
        id="stack-title"
        href="#stack"
        title="Tech stack"
        className="mb-7"
      />
      <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 xl:gap-x-16">
        {Object.entries(groupByCategory(TECH_STACK)).map(
          ([category, items]) => (
            <div
              key={category}
              className="section-rule flex flex-col gap-x-4 gap-y-2 pt-4 lg:flex-row lg:items-baseline"
            >
              <dt className="min-w-26 font-display text-xl font-semibold tracking-tight">
                {category}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {items.map((item) => (
                    <li key={item.key}>
                      <a
                        data-agent={`tech-${item.key}`}
                        href={item.href}
                        target="_blank"
                        rel="noopener"
                        className="flex min-h-9 items-center gap-2 text-[0.9375rem] text-ink-2 transition-colors hover:text-brand-strong [&_svg]:size-4"
                      >
                        {item.icon}
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )
        )}
      </dl>
    </section>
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
