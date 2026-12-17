import { cn } from "@/lib/utils"
import { PIXEL_SMILE } from "@/components/rutwik-mark"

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
        "relative flex size-6 shrink-0 items-center justify-center rounded-[30%] bg-neutral-900 text-brand",
        className
      )}
      aria-hidden
    >
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden
        className={cn("size-[72%]", isBusy && "motion-safe:animate-pulse")}
      >
        <path d={PIXEL_SMILE} />
      </svg>
      {isBusy && (
        <span className="absolute -inset-0.5 rounded-full border-2 border-brand/70 border-t-transparent border-r-transparent motion-safe:animate-spin" />
      )}
    </span>
  )
}
