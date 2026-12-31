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
import { MarigoldDot } from "./marigold"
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
          {/* A block of ink that hangs from the header, flush with the page edge. */}
          <PopoverContent
            aria-label="Site menu"
            data-field="ink"
            anchor={() => document.querySelector("header")}
            align="end"
            sideOffset={0}
            collisionPadding={0}
            className="max-h-(--available-height) w-screen gap-0 overflow-y-auto overscroll-contain p-0 max-sm:min-h-(--available-height) sm:w-104"
          >
            <button
              type="button"
              className="flex h-14 shrink-0 cursor-pointer items-center gap-3 border-b-2 border-ink px-5 font-semibold hover:bg-ink hover:text-paper focus-visible:-outline-offset-4 sm:px-8"
              onClick={() => openSearch()}
            >
              <SearchIcon aria-hidden className="size-5" />
              Search
              <kbd
                aria-hidden
                className="ml-auto font-sans pointer-coarse:hidden"
              >
                /
              </kbd>
            </button>

            <nav aria-label="All sections" className="grid p-5 sm:px-8">
              {items.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className="group/link flex items-center gap-4 type-poster text-[clamp(3rem,2.6rem+1vw,3.75rem)] leading-[1.06] hover:text-brand aria-[current=location]:text-brand"
                  onClick={() => changeMenu(false)}
                >
                  {link.title}
                  <MarigoldDot className="size-[0.42em] scale-0 group-hover/link:scale-100 group-aria-[current=location]/link:scale-100 motion-safe:-rotate-90 motion-safe:transition-[scale,rotate] motion-safe:duration-300 motion-safe:group-hover/link:rotate-0 motion-safe:group-aria-[current=location]/link:rotate-0" />
                </Link>
              ))}
            </nav>

            <div className="grid grid-cols-2 items-center justify-items-start border-t-2 border-ink p-2 sm:px-5">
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
