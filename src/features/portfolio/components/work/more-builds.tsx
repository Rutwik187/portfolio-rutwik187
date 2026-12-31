import { ArrowUpRightIcon, PlusIcon } from "lucide-react"

import { PROJECTS } from "../../data/projects"
import type { Project } from "../../types/projects"

export function MoreBuilds() {
  return (
    <details id="projects" className="group/more">
      <summary className="flex min-h-24 cursor-pointer list-none items-center justify-between gap-6 px-(--gutter) py-[clamp(1.25rem,2.4vw,2.75rem)] hover:bg-paper-2 motion-safe:transition-colors motion-safe:duration-150 [&::-webkit-details-marker]:hidden">
        <span className="type-display text-tile leading-[0.92]">
          {PROJECTS.length} more projects
        </span>
        <span className="flex items-center gap-3 text-[1.0625rem] font-semibold">
          <span className="group-open/more:hidden max-sm:sr-only">Show</span>
          <span className="hidden group-open/more:inline max-sm:sr-only">
            Hide
          </span>
          <PlusIcon
            className="size-9 shrink-0 stroke-[2.25] transition-transform duration-200 group-open/more:rotate-45"
            aria-hidden
          />
        </span>
      </summary>

      <ul className="px-(--gutter) pb-[clamp(2.5rem,5vw,5rem)]">
        {PROJECTS.map((project) => (
          <BuildRow key={project.id} project={project} />
        ))}
      </ul>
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
    <li className="grid items-baseline gap-x-(--gap-columns) gap-y-1 border-t-2 ink-rule py-5 md:grid-cols-12">
      <a
        href={project.link}
        target="_blank"
        rel="noopener"
        className="group/build flex items-baseline gap-2 md:col-span-5"
      >
        <span className="type-display text-display-s decoration-2 underline-offset-4 group-hover/build:underline">
          {project.title}
        </span>
        <ArrowUpRightIcon
          className="size-5 shrink-0 stroke-[2.25]"
          aria-hidden
        />
      </a>
      <p className="text-pretty text-muted-foreground md:col-span-6">
        {detail}
      </p>
      <p className="font-semibold tabular-nums md:col-span-1 md:text-right">
        {year}
      </p>
    </li>
  )
}
