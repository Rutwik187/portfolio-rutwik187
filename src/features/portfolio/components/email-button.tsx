"use client"

import { decodeEmail } from "@/utils/string"
import { MailIcon } from "lucide-react"

import { useIsClient } from "@/hooks/use-is-client"
import { USER } from "@/features/portfolio/data/user"

/** Decode the address in the browser, keeping it out of the page HTML. */
export function EmailButton({ className }: { className?: string }) {
  const isClient = useIsClient()
  const email = isClient ? decodeEmail(USER.emailB64) : null

  return (
    <a className={className} href={email ? `mailto:${email}` : undefined}>
      <MailIcon aria-hidden />
      {email ?? "Email me"}
    </a>
  )
}
