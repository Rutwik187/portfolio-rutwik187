"use client"

import { useCallback } from "react"
import { useSetAtom } from "jotai"

import { trackEvent } from "@/lib/events"

import { workDialogAtom } from "./work-state"

/**
 * Opens a project's details dialog from anywhere on the home page, and records
 * where it was opened from. The dialog itself is rendered by the work section.
 */
export function useOpenWork() {
  const setDialog = useSetAtom(workDialogAtom)

  return useCallback(
    (id: string, source: string, shot?: number) => {
      setDialog({ id, open: true, shot })
      trackEvent({ name: "open_work", properties: { id, source } })
    },
    [setDialog]
  )
}
