import { useTiks } from "@rexa-developer/tiks/react"
import { useAtomValue } from "jotai"
import { useReducedMotion } from "motion/react"

import { soundEnabledAtom } from "./sound-preference"

const silent = { success: () => {}, error: () => {} }

export function useFeedbackSounds() {
  const sounds = useTiks()
  const enabled = useAtomValue(soundEnabledAtom)
  const reducedMotion = useReducedMotion()

  return enabled && !reducedMotion ? sounds : silent
}
