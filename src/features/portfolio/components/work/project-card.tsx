"use client"

import type { ReactNode } from "react"

import { useOpenWork } from "./use-open-work"

/**
 * Opens the case from its picture or from the text. The name of the project is
 * the link for everyone; the picture repeats it for the mouse only.
 */
export function ProjectCard({
  id,
  className,
  children,
}: {
  id: string
  className: string
  children: ReactNode
}) {
  const open = useOpenWork()
  const isPicture = typeof children !== "string" && !Array.isArray(children)
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-hidden={isPicture || undefined}
      tabIndex={isPicture ? -1 : undefined}
      className={className}
      onClick={() => open(id, isPicture ? "preview" : "case")}
    >
      {children}
    </button>
  )
}
