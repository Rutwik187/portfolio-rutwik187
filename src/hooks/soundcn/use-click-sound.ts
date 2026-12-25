import { useAtomValue } from "jotai"

import { clickSoftSound } from "@/lib/soundcn/click-soft"

import { soundEnabledAtom } from "./sound-preference"
import { useSound } from "./use-sound"

export function useClickSound() {
  const soundEnabled = useAtomValue(soundEnabledAtom)
  return useSound(clickSoftSound, { volume: 0.3, soundEnabled })
}
