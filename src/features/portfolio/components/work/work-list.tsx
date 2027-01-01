"use client"

import {
  useEffect,
  useEffectEvent,
  useRef,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
} from "react"

import { SHOW_PROJECT } from "./work-state"
import styles from "./work.module.css"

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** How far into the list the page is, in projects. */
function readSteps(track: HTMLElement) {
  const count = track.querySelectorAll("[data-step]").length
  // The last project rests for a moment before the stage lets go.
  const step = (track.offsetHeight - window.innerHeight) / (count - 0.65)
  return { step, at: -track.getBoundingClientRect().top / step }
}

/**
 * On a large screen the projects share one stage, which stays while the page
 * scrolls. Each picture opens out of the moon behind it. On a phone, and with
 * less motion, this is a plain list: the styles decide, and this reads them.
 */
export function WorkList({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  const isPinned = () =>
    stage.current !== null &&
    getComputedStyle(stage.current).position === "sticky"

  useEffect(() => {
    const element = track.current
    if (!element) return
    const items = [...element.querySelectorAll<HTMLElement>("[data-step]")]
    let frame = 0

    function update() {
      frame = 0
      if (!element || !isPinned()) return
      const { at } = readSteps(element)
      const opened = items.map((_, i) =>
        i === 0 ? 1 : clamp((at - (i - 0.66)) / 0.54)
      )
      const active = opened.findLastIndex((open) => open > 0.5)
      items.forEach((item, i) => {
        item.style.setProperty("--open", opened[i].toFixed(4))
        item.style.setProperty("--leave", (opened[i + 1] ?? 0).toFixed(4))
        item.toggleAttribute("data-active", i === active)
      })
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])

  function bring(item: Element, behavior: ScrollBehavior) {
    if (!track.current) return
    const items = [...track.current.querySelectorAll("[data-step]")]
    const { step, at } = readSteps(track.current)
    window.scrollBy({
      top: (items.indexOf(item) + 0.08 - at) * step,
      behavior,
    })
  }

  /** Brings a project on stage, unless it is there or nothing is pinned. */
  function show(target: EventTarget, behavior: ScrollBehavior) {
    const item = (target as HTMLElement).closest("[data-step]")
    if (!item || item.hasAttribute("data-active") || !isPinned()) return false
    bring(item, behavior)
    return true
  }

  const showFromChat = useEffectEvent(({ target }: Event) => {
    if (target) show(target, "smooth")
  })

  /** An address such as `/#case-disha` names a project on the stage. */
  const showFromAddress = useEffectEvent(() => {
    const item = document.getElementById(location.hash.slice(1))
    if (item?.matches("[data-step]") && isPinned()) bring(item, "instant")
  })

  useEffect(() => {
    const element = track.current
    if (!element) return
    // The browser and the router scroll to the address first.
    const timer = setTimeout(showFromAddress, 60)
    element.addEventListener(SHOW_PROJECT, showFromChat)
    window.addEventListener("hashchange", showFromAddress)
    return () => {
      clearTimeout(timer)
      element.removeEventListener(SHOW_PROJECT, showFromChat)
      window.removeEventListener("hashchange", showFromAddress)
    }
  }, [])

  return (
    <div
      ref={track}
      className={styles.track}
      onFocusCapture={(event: FocusEvent) => {
        if (event.target.matches(":focus-visible"))
          show(event.target, "instant")
      }}
      onClickCapture={(event: MouseEvent) => {
        // A click on a name further down goes there first. The keyboard and
        // the chat, which click without a pointer, open the case at once.
        if (event.detail === 0 || !(event.target as Element).closest("h3"))
          return
        if (show(event.target, "smooth")) {
          event.preventDefault()
          event.stopPropagation()
        }
      }}
    >
      <div ref={stage} data-pinned className={styles.stage}>
        {children}
      </div>
    </div>
  )
}
