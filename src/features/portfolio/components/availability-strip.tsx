import Link from "next/link"

import { cn } from "@/lib/utils"

import { USER } from "../data/user"

/**
 * One short line under the hero's actions: that Rutwik is open to work, and
 * the facts a visitor would otherwise dig for. The numbers live in the user
 * data, so the page, the agent and llms.txt all say the same thing.
 */
export function AvailabilityStrip({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground",
        className
      )}
    >
      <Link
        href="#contact"
        className="inline-flex items-center gap-2 font-medium text-foreground underline decoration-transparent underline-offset-4 hover:decoration-brand-2"
      >
        <span className="relative shrink-0" aria-hidden>
          <img
            className="size-7 rounded-full object-cover outline-1 -outline-offset-1 outline-foreground/10 select-none"
            src={USER.avatar}
            alt=""
            width={28}
            height={28}
          />
          <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-brand ring-2 ring-background" />
        </span>
        Open to work
      </Link>
      <span aria-hidden>·</span>
      <span className="whitespace-nowrap">
        {USER.clientCount} clients since {USER.buildingSince}
      </span>
      <span aria-hidden>·</span>
      <span>Pune</span>
    </p>
  )
}
