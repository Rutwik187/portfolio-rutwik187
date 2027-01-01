import { TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { HeroTerminal } from "./hero-terminal"
import { SectionHead } from "./section-head"
import styles from "./tech-stack.module.css"

/** The tools in one ruled table, and a terminal to try. */
export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      data-ground
      data-field="day"
      className={`rail ${styles.stack}`}
    >
      <SectionHead
        id="stack-title"
        href="#stack"
        title="Skills and tools"
        className="rail-title"
      />
      <div>
        <dl className={styles.rows}>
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
        <div data-field="night" className={styles.shell}>
          <HeroTerminal />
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
