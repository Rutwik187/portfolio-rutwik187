"use client"

import { useState } from "react"
import type { Route } from "next"
import Link from "next/link"
import { useAtom } from "jotai"
import {
  Gamepad2Icon,
  SearchIcon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react"

import type { NavItem } from "@/types/nav"
import { haptic } from "@/lib/haptic"
import { soundEnabledAtom } from "@/hooks/soundcn/sound-preference"
import { useActiveSection } from "@/hooks/use-active-section"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { CommandMenu } from "./command-menu"
import { PuneClock } from "./pune-clock"
import { XRayToggle } from "./x-ray/x-ray-toggle"

export default function SiteMenu({
  items,
  projects,
}: {
  items: NavItem<Route>[]
  projects: { id: string; title: string }[]
}) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(items, open)
  const [sound, setSound] = useAtom(soundEnabledAtom)
  const VolumeIcon = sound ? Volume2Icon : VolumeXIcon

  function changeMenu(next: boolean) {
    haptic()
    setOpen(next)
  }

  return (
    <CommandMenu
      enabledHotkeys
      projects={projects}
      onOpen={() => setOpen(false)}
      renderTrigger={(openSearch) => (
        <Popover open={open} onOpenChange={changeMenu} modal>
          <PopoverTrigger
            aria-label="Menu"
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="group -mr-3 flex-col gap-1.5 rounded-full hover:bg-ink/5"
              />
            }
          >
            <span
              aria-hidden
              className="h-px w-5 bg-current group-data-popup-open:translate-y-[3.5px] group-data-popup-open:rotate-45 motion-safe:transition-transform"
            />
            <span
              aria-hidden
              className="h-px w-5 bg-current group-data-popup-open:translate-y-[-3.5px] group-data-popup-open:-rotate-45 motion-safe:transition-transform"
            />
          </PopoverTrigger>
          <PopoverContent
            aria-label="Site menu"
            align="end"
            sideOffset={6}
            className="max-h-[min(var(--available-height),calc(100dvh-1rem))] w-[min(22.5rem,calc(100vw-1.5rem))] gap-2 overflow-y-auto overscroll-contain rounded-2xl p-3 sm:w-76"
          >
            <Button
              variant="ghost"
              className="h-11 justify-start gap-3 text-muted-ink"
              onClick={() => openSearch()}
            >
              <SearchIcon aria-hidden />
              Search
              <kbd
                aria-hidden
                className="ml-auto font-mono text-xs pointer-coarse:hidden"
              >
                /
              </kbd>
            </Button>

            <nav
              aria-label="All sections"
              className="border-y border-rule py-2"
            >
              {items.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className="flex min-h-11 items-center gap-4 rounded-lg px-3 text-[0.9375rem] hover:bg-ink/5 aria-[current=location]:bg-ink/5 aria-[current=location]:font-medium"
                  onClick={() => changeMenu(false)}
                >
                  <span
                    aria-hidden
                    className="font-mono text-xs text-brand-strong"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {link.title}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-between">
              <XRayToggle onToggle={() => changeMenu(false)} />
              <Link
                className="flex h-11 items-center gap-2 rounded-lg px-3 text-sm hover:bg-ink/5"
                href="/play"
                onClick={() => changeMenu(false)}
              >
                <Gamepad2Icon aria-hidden className="size-4" />
                Play snake
              </Link>
            </div>
            <div className="flex items-center justify-between border-t border-rule pt-1 text-xs text-muted-ink">
              <PuneClock className="pl-3" />
              <button
                type="button"
                role="switch"
                aria-checked={sound}
                aria-label="Sound effects"
                className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-ink/5 hover:text-ink"
                onClick={() => setSound(!sound)}
              >
                <VolumeIcon aria-hidden className="size-4" />
                Sound {sound ? "on" : "off"}
              </button>
            </div>
          </PopoverContent>
        </Popover>
      )}
    />
  )
}
