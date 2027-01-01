"use client"

import dynamic from "next/dynamic"
import { useAtomValue } from "jotai"

import { workDialogAtom } from "./work-state"

// The gallery, its frames and its process diagrams load on the first open.
// `loading` keeps the wait in here. Without it React hides the whole section
// for that moment, and the page jumps.
const WorkDialog = dynamic(
  () => import("./work-dialog").then((mod) => mod.WorkDialog),
  { loading: () => null }
)

/** Mounts the work dialog once a case has been opened, and keeps it after. */
export function WorkDialogLoader() {
  const { id } = useAtomValue(workDialogAtom)
  return id === null ? null : <WorkDialog />
}
