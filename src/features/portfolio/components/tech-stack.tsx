import { cn } from "@/lib/utils"

import { TECH_STACK } from "../data/tech-stack"
import { WORK } from "../data/work"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { SectionHead } from "./section-head"

const ID = "stack"

/** Stack names in `work.ts` that mean a tool under another name. */
const ALIASES: Record<string, string> = {
  "neon postgres": "postgresql",
  "supabase postgres": "postgresql",
  "expo sdk": "expo",
  "expo router": "expo",
}

/** "Next.js 16" → "next.js"; then any alias. */
function normalise(name: string) {
  const bare = name
    .toLowerCase()
    .replace(/\s+\d+(\.\d+)*$/, "")
    .trim()
  return ALIASES[bare] ?? bare
}

/** For each tool, the cases (by index) whose stack lists it. */
function productsFor(tool: TechStackType) {
  const title = normalise(tool.title)
  return WORK.map((work, index) => ({ work, index })).filter(({ work }) =>
    work.stack.some((item) => normalise(item) === title)
  )
}

/**
 * The tools, as a directory by category. After each tool, six slots, one per
 * case on this page: a numbered link where that product lists the tool in its
 * stack, a faint square where it does not. Nothing here is a new claim.
 */
export function TechStack() {
  return (
    <section id={ID} aria-labelledby={`${ID}-title`} className="page-container">
      <SectionHead
        id={`${ID}-title`}
        href={`#${ID}`}
        title="What I reach for"
        line="The numbers after a tool are the cases above that use it."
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
                className="grid gap-y-3 border-t border-rule py-5 md:col-span-8 md:grid-cols-subgrid lg:col-span-12"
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
                    className="grid gap-x-(--gap-columns) sm:grid-cols-2 lg:grid-cols-3"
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
  const used = productsFor(item)
  const usedIndexes = new Set(used.map(({ index }) => index))

  return (
    <li className="flex min-h-11 items-center justify-between gap-3 border-b border-rule/70 last:border-b-0 sm:nth-last-[-n+2]:border-b-0 lg:nth-last-[-n+3]:border-b-0">
      <a
        data-agent={`tech-${item.key}`}
        href={item.href}
        target="_blank"
        rel="noopener"
        className="flex min-w-0 items-center gap-2 text-[0.9375rem] text-ink-2 transition-colors duration-150 hover:text-foreground [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
      >
        {item.icon}
        <span className="truncate underline decoration-transparent underline-offset-4 hover:decoration-brand-2">
          {item.title}
        </span>
      </a>

      <span className="flex shrink-0 items-center gap-1">
        {used.length > 0 && (
          <span className="sr-only">
            Used in {used.map(({ work }) => work.title).join(", ")}
          </span>
        )}
        {WORK.map((work, index) =>
          usedIndexes.has(index) ? (
            <a
              key={work.id}
              href={`#case-${work.id}`}
              aria-hidden
              tabIndex={-1}
              title={work.title}
              className="flex h-5 min-w-6 items-center justify-center rounded-[3px] bg-brand/25 px-1 type-label text-[0.6875rem] text-brand-strong hover:bg-brand hover:text-brand-foreground"
            >
              {String(index + 1).padStart(2, "0")}
            </a>
          ) : (
            <span
              key={work.id}
              className={cn("mx-2.25 size-1.5 bg-rule")}
              aria-hidden
            />
          )
        )}
      </span>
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
