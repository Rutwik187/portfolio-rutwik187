import { TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { HeroTerminal } from "./hero-terminal"
import { SectionHead } from "./section-head"
import styles from "./tech-stack.module.css"

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      data-field="ink"
      className={`scroll-mt-(--header-height) ${styles.stack}`}
    >
      <div className={styles.wall}>
        <SectionHead id="stack-title" href="#stack" title="Skills and tools" />
        <dl className={styles.credits}>
          {Object.entries(groupByCategory(TECH_STACK)).map(
            ([category, items]) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>
                  <ul>
                    {items.map((item) => (
                      <li key={item.key}>
                        <a
                          data-agent={`tech-${item.key}`}
                          href={item.href}
                          target="_blank"
                          rel="noopener"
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
      </div>
      <div data-field="marigold" className={styles.shell}>
        <HeroTerminal />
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
