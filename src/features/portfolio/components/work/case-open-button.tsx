"use client"

import type { ReactNode } from "react"

import { useOpenWork } from "./use-open-work"

export function CaseOpenButton({
  id,
  children,
}: {
  id: string
  children: ReactNode
}) {
  const openWork = useOpenWork()
  return (
    <a
      href={`/work/${id}`}
      data-agent={`work-${id}`}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return
        event.preventDefault()
        openWork(id, "case")
      }}
    >
      <span className="sr-only">View case study for </span>
      {children}
    </a>
  )
}
