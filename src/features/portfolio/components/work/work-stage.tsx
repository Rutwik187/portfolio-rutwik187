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
const ease = (t: number) => t * t * (3 - 2 * t)

/** How much of one step the last project keeps before the stage lets go. */
const REST = 0.45

function readSteps(track: HTMLElement, count: number) {
  const step = (track.offsetHeight - window.innerHeight) / (count - 1 + REST)
  return { step, at: -track.getBoundingClientRect().top / step }
}

/**
 * The projects share one stage, which stays while the page scrolls. The moon
 * hangs still, and the scene in front of it changes. With less motion, without
 * script and on a very low screen this is a plain list: the styles decide, and
 * this reads them.
 */
export function WorkStage({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  const isPinned = () =>
    stage.current !== null &&
    getComputedStyle(stage.current).position === "sticky"

  const readItems = () => [
    ...(stage.current?.querySelectorAll<HTMLElement>("[data-step]") ?? []),
  ]

  function bring(item: HTMLElement, behavior: ScrollBehavior) {
    if (!track.current) return
    const items = readItems()
    const { step, at } = readSteps(track.current, items.length)
    window.scrollBy({
      top: (items.indexOf(item) + 0.06 - at) * step,
      behavior,
    })
  }

  /** A turned phone has other heights, and the same project on stage. */
  const keep = useEffectEvent((item: HTMLElement) => {
    if (isPinned()) bring(item, "instant")
    else item.scrollIntoView({ behavior: "instant" })
  })

  useEffect(() => {
    const element = track.current
    if (!element) return
    const items = readItems()
    const names = [...element.querySelectorAll<HTMLElement>("nav a")]
    const readSize = () => `${element.offsetWidth} ${element.offsetHeight}`
    let size = readSize()
    let onStage: HTMLElement | null = null
    let frame = 0

    function update() {
      frame = 0
      if (!element) return
      let active = 0
      if (isPinned()) {
        const { at } = readSteps(element, items.length)
        active = Math.min(items.length - 1, Math.max(0, Math.floor(at + 0.3)))
        items.forEach((item, i) => {
          const enter = i === 0 ? 1 : ease(clamp((at - i + 0.38) / 0.38))
          const isLast = i === items.length - 1
          const leave = isLast ? 0 : ease(clamp((at - i - 0.46) / 0.3))
          item.style.setProperty("--in", enter.toFixed(4))
          item.style.setProperty("--out", leave.toFixed(4))
          item.style.setProperty("--t", clamp(at - i + 0.38).toFixed(4))
          item.toggleAttribute("data-off", enter === 0 || leave === 1)
        })
      } else {
        // In the list the project nearest to the middle of the screen plays.
        const middle = window.innerHeight / 2
        const away = items.map((item) => {
          const { top, bottom } = item.getBoundingClientRect()
          return Math.max(top - middle, middle - bottom, 0)
        })
        active = away.indexOf(Math.min(...away))
        items.forEach((item) => item.removeAttribute("data-off"))
      }
      const { top, bottom } = element.getBoundingClientRect()
      const isSeen = top < 0.7 * window.innerHeight && bottom > 0
      onStage = top <= 0 && bottom >= window.innerHeight ? items[active] : null
      items.forEach((item, i) => {
        item.toggleAttribute("data-active", i === active)
        item.toggleAttribute("data-playing", i === active && isSeen)
      })
      names.forEach((name, i) =>
        name.setAttribute("aria-current", String(i === active))
      )
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    function resize() {
      // The bar of a phone browser also resizes the window, but not the track.
      const isTurned = readSize() !== size
      size = readSize()
      if (isTurned && onStage) keep(onStage)
      schedule()
    }

    /** The eyes and the depth of a scene follow the mouse. */
    function look({ clientX, clientY, pointerType }: PointerEvent) {
      if (pointerType !== "mouse" || !stage.current) return
      const { left, top, width, height } = stage.current.getBoundingClientRect()
      const x = clamp((clientX - left) / width) * 2 - 1
      const y = clamp((clientY - top) / height) * 2 - 1
      stage.current.style.setProperty("--look-x", x.toFixed(3))
      stage.current.style.setProperty("--look-y", y.toFixed(3))
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", resize)
    element.addEventListener("pointermove", look, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", resize)
      element.removeEventListener("pointermove", look)
    }
  }, [])

  /** Brings a project on stage, unless it is there or nothing is pinned. */
  function show(target: EventTarget, behavior: ScrollBehavior) {
    const item = (target as HTMLElement).closest<HTMLElement>("[data-step]")
    if (item && !item.hasAttribute("data-active") && isPinned())
      bring(item, behavior)
  }

  const showFromChat = useEffectEvent(({ target }: Event) => {
    if (target) show(target, "smooth")
  })

  /** An address such as `/#case-govats` names a project on the stage. */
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
      onClick={(event: MouseEvent) => {
        const isPlain = !(event.metaKey || event.ctrlKey || event.shiftKey)
        const link = (event.target as Element).closest("nav a")
        const id = link?.getAttribute("href")?.slice(1)
        const item = id && document.getElementById(id)
        if (!item || !isPlain || !isPinned()) return
        event.preventDefault()
        bring(item, "smooth")
      }}
    >
      <div ref={stage} data-pinned className={styles.stage}>
        {children}
      </div>
    </div>
  )
}
