"use client"

import { useState } from "react"
import { ArrowUpIcon } from "lucide-react"
import { useMotionValueEvent, useScroll } from "motion/react"

import { cn } from "@/lib/utils"
import { useIsScrolled } from "@/hooks/use-is-scrolled"
import { Button } from "@/components/ui/button"

export function ScrollToTop({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const { scrollY } = useScroll()

  const visible = useIsScrolled() === true
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down")

  useMotionValueEvent(scrollY, "change", (latestValue) => {
    const prev = scrollY.getPrevious() ?? 0
    const diff = latestValue - prev
    setScrollDirection(diff > 0 ? "down" : "up")
  })

  return (
    <Button
      data-visible={visible}
      data-scroll-direction={scrollDirection}
      className={cn(
        // Below 1024px the dock holds Hire in the same corner, so the dock's
        // own controls are the way round the page there.
        "fixed right-8 bottom-[calc(2rem+env(safe-area-inset-bottom,0))] z-40 max-lg:hidden",
        "transition-[background-color,opacity,visibility] duration-300 data-[scroll-direction=down]:opacity-30 data-[scroll-direction=up]:opacity-100 data-[visible=false]:invisible data-[visible=false]:opacity-0",
        "data-[scroll-direction=down]:hover:opacity-100",
        "border-none shadow-[inset_0_0_1px] shadow-foreground/20",
        className
      )}
      variant="secondary"
      size="icon-sm"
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
      <ArrowUpIcon />
    </Button>
  )
}
