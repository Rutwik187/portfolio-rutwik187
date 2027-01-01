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
                className="group -mr-3 flex-col gap-1.5"
              />
            }
          >
            <span
              aria-hidden
              className="h-0.5 w-5 bg-current group-data-popup-open:translate-y-1 group-data-popup-open:rotate-45 motion-safe:transition-transform"
            />
            <span
              aria-hidden
              className="h-0.5 w-5 bg-current group-data-popup-open:-translate-y-1 group-data-popup-open:-rotate-45 motion-safe:transition-transform"
            />
          </PopoverTrigger>
          {/* A piece of the night, hung under the header. */}
          <PopoverContent
            aria-label="Site menu"
            data-field="night"
            anchor={() => document.querySelector("header")}
            align="end"
            sideOffset={0}
            collisionPadding={0}
            className="max-h-(--available-height) w-screen gap-0 overflow-y-auto overscroll-contain rounded-none p-0 shadow-card max-sm:min-h-(--available-height) sm:mr-4 sm:mb-4 sm:max-h-[calc(var(--available-height)-1rem)] sm:w-96 sm:rounded-3xl sm:border sm:border-rule"
          >
            <nav aria-label="All sections" className="grid px-5 py-4 sm:p-6">
              {items.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className="group/link flex items-center justify-between gap-4 rounded-lg py-1 type-display text-[clamp(2.75rem,12vw,3.5rem)] leading-[1.12] sm:text-[2.5rem]"
                  onClick={() => changeMenu(false)}
                >
                  {link.title}
                  <span
                    aria-hidden
                    className="size-[0.34em] scale-0 rounded-full bg-brand group-hover/link:scale-100 group-focus-visible/link:scale-100 group-aria-[current=location]/link:scale-100 motion-safe:transition-[scale] motion-safe:duration-300 motion-safe:ease-out"
                  />
                </Link>
              ))}
            </nav>

            <button
              type="button"
              className="flex h-14 shrink-0 cursor-pointer items-center gap-3 border-t border-rule px-5 font-medium hover:bg-paper-2 focus-visible:-outline-offset-4 sm:px-6"
              onClick={() => openSearch()}
            >
              <SearchIcon aria-hidden className="size-[1.1em]" />
              Search
              <kbd
                aria-hidden
                className="ml-auto font-sans text-muted-ink pointer-coarse:hidden"
              >
                /
              </kbd>
            </button>

            <div className="grid grid-cols-2 items-center justify-items-start border-t border-rule p-2 sm:px-3">
              <XRayToggle onToggle={() => changeMenu(false)} />
              <Button
                variant="ghost"
                size="lg"
                className="px-3"
                nativeButton={false}
                render={<Link href="/play" onClick={() => changeMenu(false)} />}
              >
                <Gamepad2Icon aria-hidden />
                Play snake
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="px-3"
                role="switch"
                aria-checked={sound}
                aria-label="Sound effects"
                onClick={() => setSound(!sound)}
              >
                <VolumeIcon aria-hidden />
                Sound {sound ? "on" : "off"}
              </Button>
              <PuneClock className="px-3 text-muted-ink" />
            </div>
          </PopoverContent>
        </Popover>
      )}
    />
  )
}
