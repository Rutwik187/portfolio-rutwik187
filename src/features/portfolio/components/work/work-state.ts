import { atom } from "jotai"

/**
 * The work item in the details dialog. `id` stays set while the dialog closes,
 * so its content does not vanish during the exit animation. `shot` is the
 * screenshot to open on, so the hero can open the gallery at the review step.
 */
export const workDialogAtom = atom<{
  id: string | null
  open: boolean
  shot?: number
}>({
  id: null,
  open: false,
})

/**
 * Sent to an element of a project, it brings that project on stage. The chat
 * uses it before it points at one.
 */
export const SHOW_PROJECT = "show-project"
