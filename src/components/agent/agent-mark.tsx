import { SparklesIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Small pieces the agent's always-loaded parts share with its lazy chat
 * panel. They live here so the launcher never pulls the panel in.
 */

export const SPRING = { type: "spring", bounce: 0, duration: 0.4 } as const

/** Where the panel, the status card and the launcher sit on the screen. */
export const DOCK_POSITION =
  "fixed inset-x-2 bottom-[calc(--spacing(2)+env(safe-area-inset-bottom,0))] sm:inset-x-auto sm:right-4 sm:bottom-4 lg:right-8 lg:bottom-8"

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
        "relative flex size-6 shrink-0 items-center justify-center rounded-full border border-rule-2 text-brand-strong",
        className
      )}
      aria-hidden
    >
      <SparklesIcon
        className={cn("size-3.5", isBusy && "motion-safe:animate-pulse")}
      />
      {isBusy && (
        <span className="absolute -inset-0.5 rounded-full border-2 border-brand/70 border-t-transparent border-r-transparent motion-safe:animate-spin" />
      )}
    </span>
  )
}
