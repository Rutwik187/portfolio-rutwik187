"use client"

import { useCallback, useState } from "react"
import type { Route } from "next"
import Link from "next/link"

import type { NavItem } from "@/types/nav"
import { haptic } from "@/lib/haptic"
import { useActiveSection } from "@/hooks/use-active-section"
import { useMediaQuery } from "@/hooks/use-media-query"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function NavMobile({
  items,
}: {
  items: (NavItem<Route> & { chapter?: string; note?: string })[]
}) {
  const [open, setOpen] = useState(false)

  const isDesktop = useMediaQuery("(min-width: 72rem)")

  const active = useActiveSection(items, open && !isDesktop)

  const handleOpenChange = useCallback((open: boolean) => {
    haptic()
    setOpen(open)
  }, [])

  if (isDesktop) {
    return <NavMobileTrigger />
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange} modal>
      <PopoverTrigger render={<NavMobileTrigger />} />

      <PopoverContent
        className="max-h-[min(var(--available-height),calc(100dvh-1rem))] w-[min(22rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-2xl p-1.5"
        side="bottom"
        align="end"
        sideOffset={8}
        finalFocus={false}
      >
        <div className="flex flex-col">
          {items.map((link) => {
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? "location" : undefined}
                className="flex min-h-12 items-center gap-2 rounded-xl px-3 text-[0.9375rem] aria-[current=location]:bg-accent aria-[current=location]:font-medium"
                onClick={() => handleOpenChange(false)}
              >
                {link.chapter && (
                  <span
                    aria-hidden
                    className="font-mono text-xs text-brand-strong"
                  >
                    {link.chapter}
                  </span>
                )}
                {link.title}
                {link.note && (
                  <span
                    aria-hidden
                    className="ml-auto text-right text-xs font-normal text-muted-ink max-[22rem]:text-[0.6875rem]"
                  >
                    {link.note}
                  </span>
                )}
              </Link>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default NavMobile

function NavMobileTrigger(
  props: Omit<React.ComponentProps<typeof Button>, "children">
) {
  return (
    <Button
      className="group relative flex size-9 touch-manipulation items-center justify-center gap-2 rounded-none border-none text-sm font-medium active:scale-none aria-expanded:bg-accent"
      variant="ghost"
      aria-label="Menu"
      {...props}
    >
      <span className="flex flex-col gap-1" aria-hidden>
        <span className="flex h-0.5 w-4 transform rounded-[1px] bg-foreground transition-transform group-data-popup-open:translate-y-0.75 group-data-popup-open:rotate-45" />
        <span className="flex h-0.5 w-4 transform rounded-[1px] bg-foreground transition-transform group-data-popup-open:-translate-y-0.75 group-data-popup-open:-rotate-45" />
      </span>
    </Button>
  )
}
