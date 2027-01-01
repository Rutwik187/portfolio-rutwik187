import { ArrowUpRightIcon } from "lucide-react"

import { PROJECTS } from "../../data/projects"
import type { Project } from "../../types/projects"

/** Smaller builds, one line each. */
export function MoreBuilds() {
  return (
    <div
      id="projects"
      className="rail pt-[clamp(1rem,4vw,4rem)] pb-[clamp(5rem,12vw,11rem)]"
    >
      <h3 className="rail-title">{PROJECTS.length} more projects</h3>
      <ul className="border-b border-rule">
        {PROJECTS.map((project) => (
          <BuildRow key={project.id} project={project} />
        ))}
      </ul>
    </div>
  )
}

function BuildRow({ project }: { project: Project }) {
  const year = project.period.start.split(".").at(-1)
  const detail = project.description
    ?.split("\n")[0]
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")

  return (
    <li className="border-t border-rule">
      <a
        href={project.link}
        target="_blank"
        rel="noopener"
        className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4.5 focus-visible:-outline-offset-2 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_auto]"
      >
        <span className="flex items-baseline gap-1.5 type-name text-title">
          {project.title}
          <ArrowUpRightIcon
            className="size-[0.8em] shrink-0 self-center text-brand-strong opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:-translate-x-1.5 motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:translate-x-0"
            aria-hidden
          />
        </span>
        <span className="text-pretty text-muted-ink max-md:col-span-2 max-md:row-start-2 md:transition-colors md:group-hover:text-ink">
          {detail}
        </span>
        <span className="text-muted-ink tabular-nums">{year}</span>
      </a>
    </li>
  )
}
