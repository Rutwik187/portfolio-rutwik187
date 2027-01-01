import Image from "next/image"
import assistantDog from "@/assets/assistant-dog.webp"

import { cn } from "@/lib/utils"

/**
 * Small pieces the agent's always-loaded parts share with its lazy chat
 * panel. They live here so the launcher never pulls the panel in.
 */

export const SPRING = { type: "spring", bounce: 0, duration: 0.4 } as const

/** Where the panel, the status card and the launcher sit on the screen. */
export const DOCK_POSITION =
  "fixed right-4 bottom-4 max-sm:right-2 max-sm:bottom-2 max-sm:left-2"

export function AgentMark({
  isBusy,
  className,
}: {
  isBusy?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        "relative inline-grid size-6 shrink-0 place-items-center",
        className
      )}
      aria-hidden
    >
      <Image
        src={assistantDog}
        alt=""
        loading="eager"
        sizes="56px"
        className="h-auto w-full"
      />
      {isBusy && (
        <span className="absolute -inset-1 rounded-full border border-ink border-t-transparent border-r-transparent motion-safe:animate-spin" />
      )}
    </span>
  )
}
