"use client"

import { ArrowUpRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { useOpenWork } from "./use-open-work"

/**
 * The canonical opener for a case: the agent clicks this one, through its
 * `data-agent` target, and the dialog returns focus to it on close.
 */
export function CaseOpenButton({ id, title }: { id: string; title: string }) {
  const openWork = useOpenWork()

  return (
    <Button
      data-agent={`work-${id}`}
      aria-haspopup="dialog"
      variant="outline"
      size="pill"
      className="border-ink/70 bg-background"
      onClick={() => openWork(id, "case")}
    >
      View case study
      <span className="sr-only">: {title}</span>
      <ArrowUpRightIcon data-icon="inline-end" className="text-brand-strong" />
    </Button>
  )
}
