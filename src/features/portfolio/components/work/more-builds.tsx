import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react"

import { PROJECTS } from "../../data/projects"
import type { Project } from "../../types/projects"

const SHOWN = 4

/**
 * Nine smaller builds under the six cases, in a native disclosure. No seam
 * here: these rows have no checkpoint to show, so they use plain rules.
 */
export function MoreBuilds() {
  return (
    <details id="projects" className="group/more border-t border-rule-2">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="type-display text-title">
          {PROJECTS.length} more builds
        </span>
        <span className="flex items-center gap-2 type-label text-muted-foreground">
          <span className="group-open/more:hidden">Show</span>
          <span className="hidden group-open/more:inline">Hide</span>
          <ChevronDownIcon
            className="size-4 transition-transform duration-150 group-open/more:rotate-180"
            aria-hidden
          />
        </span>
      </summary>

      <ul>
        {PROJECTS.slice(0, SHOWN).map((project) => (
          <BuildRow key={project.id} project={project} />
        ))}
      </ul>

      {PROJECTS.length > SHOWN && (
        <details className="group/all">
          <summary className="flex min-h-12 cursor-pointer list-none items-center border-t border-rule type-label text-foreground underline decoration-rule-2 underline-offset-4 group-open/all:hidden [&::-webkit-details-marker]:hidden">
            Show all {PROJECTS.length}
          </summary>
          <ul>
            {PROJECTS.slice(SHOWN).map((project) => (
              <BuildRow key={project.id} project={project} />
            ))}
          </ul>
        </details>
      )}
    </details>
  )
}

function BuildRow({ project }: { project: Project }) {
  const year = project.period.start.split(".").at(-1)
  const detail = project.description
    ?.split("\n")[0]
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")

  return (
    <li className="grid gap-x-(--gap-columns) gap-y-1 border-t border-rule py-4 md:grid-cols-8 lg:grid-cols-12">
      <a
        href={project.link}
        target="_blank"
        rel="noopener"
        className="group/build flex items-baseline gap-1.5 font-medium md:col-span-3 lg:col-span-4"
      >
        <span className="underline decoration-rule-2 underline-offset-4 group-hover/build:decoration-brand-2">
          {project.title}
        </span>
        <ArrowUpRightIcon
          className="size-3.5 shrink-0 translate-y-0.5 text-muted-foreground"
          aria-hidden
        />
      </a>
      <p className="text-[0.9375rem] text-pretty text-muted-foreground md:col-span-4 lg:col-span-7">
        {detail}
      </p>
      <p className="type-label text-muted-foreground tabular-nums md:col-span-1 md:text-right">
        {year}
      </p>
    </li>
  )
}
