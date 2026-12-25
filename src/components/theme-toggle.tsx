"use client"

import { useAtomValue } from "jotai"
import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { flushSync } from "react-dom"
import { useHotkeys } from "react-hotkeys-hook"

import { META_THEME_COLORS } from "@/config/site"
import { prepareBladeSound } from "@/lib/soundcn/blade"
import { soundEnabledAtom } from "@/hooks/soundcn/sound-preference"
import { useMetaColor } from "@/hooks/use-meta-color"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { Button } from "./ui/button"
import { Kbd } from "./ui/kbd"

// Both the sky and the header can switch themes during the same cut.
let active: { transition: ViewTransition; target: string } | undefined

export function useSwitchTheme() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme()
  const { setMetaColor } = useMetaColor()
  const sound = useAtomValue(soundEnabledAtom)

  return () => {
    const root = document.documentElement
    const next = (active?.target ?? resolvedTheme) === "dark" ? "light" : "dark"
    const apply = () => {
      setTheme(next === systemTheme ? "system" : next)
      setMetaColor(META_THEME_COLORS[next])
    }

    if (active) {
      active.transition.skipTransition()
      active = undefined
      delete root.dataset.themeCut
      apply()
      return
    }

    if (
      !document.startViewTransition ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce), (forced-colors: active)"
      ).matches
    ) {
      apply()
      return
    }

    const play = sound ? prepareBladeSound() : undefined
    root.dataset.themeCut = "capture"
    const transition = document.startViewTransition(() => {
      if (active?.transition !== transition) return
      root.dataset.themeCut = "animate"
      flushSync(apply)
    })
    active = { transition, target: next }
    // A skipped snapshot rejects ready, but the theme still changes.
    void transition.ready.then(play).catch(() => {})
    void transition.finished.then(() => {
      if (active?.transition !== transition) return
      delete root.dataset.themeCut
      active = undefined
    })
  }
}

export function ThemeToggle() {
  const switchTheme = useSwitchTheme()
  useHotkeys("d", (event) => {
    if (!event.repeat) switchTheme()
  })

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            className="relative touch-manipulation border-none"
            variant="ghost"
            size="icon-sm"
            aria-label="Toggle mode"
            onClick={switchTheme}
          >
            <span
              className="absolute size-12 pointer-fine:hidden"
              aria-hidden
            />
            <MoonIcon className="dark:hidden" aria-hidden />
            <SunIcon className="hidden dark:block" aria-hidden />
          </Button>
        }
      />
      <TooltipContent className="pr-2 pl-3">
        <div className="flex items-center gap-3">
          Toggle mode
          <Kbd>D</Kbd>
        </div>
      </TooltipContent>
    </Tooltip>
  )
}
