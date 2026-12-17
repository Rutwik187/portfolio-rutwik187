"use client"

import { useOpenWork } from "./use-open-work"

export function CaseOpenButton({ id, title }: { id: string; title: string }) {
  const openWork = useOpenWork()
  return (
    <button
      data-agent={`work-${id}`}
      aria-haspopup="dialog"
      onClick={() => openWork(id, "case")}
    >
      <span className="sr-only">View case study for </span>
      {title}
    </button>
  )
}
