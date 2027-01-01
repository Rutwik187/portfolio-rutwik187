"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { useAtomValue } from "jotai"
import { useTheme } from "next-themes"

import { useMetaColor } from "@/hooks/use-meta-color"

import { groundAt, isSkyOpening, watchSky } from "./daylight/sky"
import { xRayPhaseAtom } from "./x-ray/x-ray-state"

/** Without a running sky, each of these stands on its own ground. */
const BLOCKS = "main section[data-field], footer[data-field]"

/** On phones the open menu is a sheet of night, and the bar joins it. */
const OPEN_MENU = "[aria-label='Menu'][data-popup-open]"

/**
 * The bar has no colour of its own. Each part of it (`data-part`) is inked for
 * the ground right under it, so a circle that opens the night can pass behind
 * the links one by one. Text that scrolls up fades out under the bar.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { resolvedTheme } = useTheme()
  const { setMetaColor } = useMetaColor()
  const isXRay = useAtomValue(xRayPhaseAtom) !== "off"
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = ref.current
    if (!header) return
    let frame = 0
    let browserBar = ""

    function paint() {
      frame = 0
      if (!header) return
      const middle = header.offsetHeight / 2
      const isMenu = innerWidth < 640 && !!header.querySelector(OPEN_MENU)
      const own = isMenu
        ? "night"
        : (groundAt(innerWidth / 2, 0) ?? blockAt(middle))
      // The code of the X-ray mode hides the circle, so the bar keeps one ink.
      const isOnePiece = isMenu || isXRay
      const parts = [...header.querySelectorAll<HTMLElement>("[data-part]")]
      const grounds = parts.map((part) => {
        if (isOnePiece) return own
        const box = part.getBoundingClientRect()
        return groundAt(box.left + box.width / 2, box.top + box.height / 2)
      })

      parts.forEach((part, i) => setField(part, grounds[i] ?? own))
      setField(header, own)
      header.toggleAttribute("data-open", isSkyOpening() && !isOnePiece)
      header.toggleAttribute("data-still", isStill())
      header.toggleAttribute("data-menu", isMenu)

      const color = getComputedStyle(header).getPropertyValue("--paper")
      if (color !== browserBar) setMetaColor((browserBar = color))
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(paint)
    }

    schedule()
    const stop = watchSky(paint)
    const menu = new MutationObserver(schedule)
    menu.observe(header, {
      subtree: true,
      attributeFilter: ["data-popup-open"],
    })
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      stop()
      menu.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [pathname, resolvedTheme, setMetaColor, isXRay])

  return (
    <header
      ref={ref}
      data-field="day"
      className="sticky top-0 z-50 bg-transparent! text-ink before:pointer-events-none before:absolute before:inset-0 before:-bottom-7 before:-z-1 before:bg-linear-to-b before:from-paper before:from-55% before:to-transparent before:transition-opacity before:duration-300 data-menu:bg-paper! data-menu:before:hidden data-still:before:opacity-0 forced-colors:bg-[Canvas]! data-open:before:hidden"
    >
      {children}
    </header>
  )
}

function setField(element: HTMLElement, field: string) {
  if (element.dataset.field !== field) element.dataset.field = field
}

/** At the top, and on a pinned screen, no text goes under the bar. */
function isStill() {
  return (
    window.scrollY < 1 ||
    [...document.querySelectorAll("[data-stage], [data-pinned]")].some(
      (stage) => Math.abs(stage.getBoundingClientRect().top) < 1
    )
  )
}

/** The ground of the section that crosses this height of the screen. */
function blockAt(y: number) {
  for (const block of document.querySelectorAll<HTMLElement>(BLOCKS)) {
    const { top, bottom } = block.getBoundingClientRect()
    if (top <= y && bottom > y) return block.dataset.field ?? "day"
  }
  return "day"
}
