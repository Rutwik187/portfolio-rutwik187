"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { useHotkeys } from "react-hotkeys-hook"

import { trackEvent } from "@/lib/events"

import { SearchIcon } from "./icons"
import { Button } from "./ui/button"

const CommandPanel = dynamic(() => import("./command-panel"), {
  loading: () => null,
})

export function CommandMenu({
  enabledHotkeys = false,
  projects = [],
  renderTrigger,
  onOpen,
}: {
  enabledHotkeys?: boolean
  projects?: { id: string; title: string }[]
  renderTrigger?: (openSearch: () => void) => React.ReactNode
  onOpen?: () => void
}) {
  // Keep the panel mounted after first use so closing animations can finish.
  const [open, setOpen] = useState<boolean | null>(null)

  function openSearch(key?: string) {
    onOpen?.()
    setOpen(true)
    trackEvent({
      name: "open_command_menu",
      properties: key ? { method: "keyboard", key } : { method: "click" },
    })
  }

  useHotkeys(
    "mod+k, slash",
    (e) => {
      e.preventDefault()
      if (open) setOpen(false)
      else openSearch(e.key === "/" ? "/" : e.metaKey ? "cmd+k" : "ctrl+k")
    },
    { enabled: enabledHotkeys }
  )

  return (
    <>
      {renderTrigger ? (
        renderTrigger(openSearch)
      ) : (
        <CommandMenuTrigger onClick={() => openSearch()} />
      )}
      {open !== null && (
        <CommandPanel open={open} setOpen={setOpen} projects={projects} />
      )}
    </>
  )
}

export default CommandMenu

function CommandMenuTrigger({ ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="command-menu-trigger"
      className="size-8 border-none text-foreground select-none"
      variant="ghost"
      size="sm"
      {...props}
    >
      <SearchIcon />

      <span className="sr-only">Search</span>
    </Button>
  )
}
