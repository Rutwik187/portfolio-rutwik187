import { atom } from "jotai"

import type { Work } from "../../types/work"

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

export const workFilterAtom = atom<"All" | Work["kind"]>("All")
