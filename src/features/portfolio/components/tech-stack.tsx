import { TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { DeskIllustration } from "./desktop-assistant"
import { HeroTerminal } from "./hero-terminal"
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
      <div className="grid items-center gap-6 lg:grid-cols-[1.22fr_1fr] lg:gap-14">
        <dl className="divide-y divide-rule border-y border-rule">
          {Object.entries(groupByCategory(TECH_STACK)).map(
            ([category, items]) => (
              <div
                key={category}
                className="flex items-baseline gap-x-2 py-2 sm:gap-x-3 sm:py-3"
              >
                <dt className="min-w-20 font-display text-sm font-semibold tracking-tight sm:min-w-24 sm:text-base">
                  {category}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-3 sm:gap-x-4 sm:gap-y-1">
                    {items.map((item) => (
                      <li key={item.key}>
                        <a
                          data-agent={`tech-${item.key}`}
                          href={item.href}
                          target="_blank"
                          rel="noopener"
                          className="flex min-h-7 items-center gap-1.5 text-[0.8125rem] text-ink-2 transition-colors hover:text-brand-strong sm:min-h-8 sm:gap-2 sm:text-sm [&_svg]:size-4"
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
        <div className="min-w-0">
          <DeskIllustration />
          <HeroTerminal className="h-64 bg-card shadow-sm sm:h-68" />
          <p className="mt-4 text-sm text-muted-foreground">
            Try <code className="font-mono text-foreground">help</code> for
            commands or{" "}
            <code className="font-mono text-foreground">cd github</code> for my
            activity.
          </p>
        </div>
      </div>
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
