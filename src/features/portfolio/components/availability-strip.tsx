import Link from "next/link"

import { cn } from "@/lib/utils"

import { USER } from "../data/user"

/**
 * One plain line under the hero's actions: that Rutwik is open to work, and
 * the facts a visitor would otherwise dig for. The numbers live in the user
 * data, so the page, the agent and llms.txt all say the same thing.
 */
export function AvailabilityStrip({ className }: { className?: string }) {
  return (
    <p className={cn("type-label text-muted-foreground", className)}>
      <span
        className="mr-2 inline-block size-1.5 translate-y-[-0.1em] bg-brand"
        aria-hidden
      />
      <Link
        href="#contact"
        className="text-foreground underline decoration-rule-2 underline-offset-4 hover:decoration-brand-2 sm:whitespace-nowrap"
      >
        Open to freelance, contract and full-time
      </Link>
      <span aria-hidden> · </span>
      <span className="whitespace-nowrap">{USER.clientCount} clients</span>
      <span aria-hidden> · </span>
      <span className="whitespace-nowrap">
        building since {USER.buildingSince}
      </span>
      <span aria-hidden> · </span>
      <span className="whitespace-nowrap">Pune, UTC+5:30</span>
    </p>
  )
}
