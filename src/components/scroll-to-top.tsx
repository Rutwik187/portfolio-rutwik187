"use client"

import { useState } from "react"
import { useAtomValue } from "jotai"
import { ArrowUpIcon } from "lucide-react"
import { useMotionValueEvent, useScroll } from "motion/react"

import { cn } from "@/lib/utils"
import { useIsScrolled } from "@/hooks/use-is-scrolled"
import { agentChatOpenAtom } from "@/components/agent/agent-state"

/** Sits in the page margin and shows only while the reader scrolls back up. */
export function ScrollToTop({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const { scrollY } = useScroll()

  // The chat docks in the same corner.
  const isChatOpen = useAtomValue(agentChatOpenAtom)
  const visible = useIsScrolled() === true && !isChatOpen
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down")

  useMotionValueEvent(scrollY, "change", (latestValue) => {
    const prev = scrollY.getPrevious() ?? 0
    const diff = latestValue - prev
    setScrollDirection(diff > 0 ? "down" : "up")
  })

  return (
    <button
      type="button"
      data-visible={visible}
      data-scroll-direction={scrollDirection}
      className={cn(
        "fixed right-[max(0.375rem,calc((var(--gutter)-2.75rem)/2))] bottom-6 z-40 grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink bg-paper text-ink max-lg:hidden",
        "transition-[translate,opacity,visibility] duration-300 ease-out hover:bg-ink hover:text-paper",
        "data-[scroll-direction=down]:invisible data-[scroll-direction=down]:translate-y-3 data-[scroll-direction=down]:opacity-0",
        "data-[visible=false]:invisible data-[visible=false]:translate-y-3 data-[visible=false]:opacity-0",
        className
      )}
      aria-label="Scroll to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        })
      }
      {...props}
    >
      <ArrowUpIcon className="size-5" aria-hidden />
    </button>
  )
}
