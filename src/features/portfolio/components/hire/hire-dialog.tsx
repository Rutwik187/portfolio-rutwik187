"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import mailDog from "@/assets/mail-dog.webp"
import { useAtom } from "jotai"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Sun } from "@/components/daylight/sun"

import { BriefForm, type BriefStatus } from "./brief-form"
import { hireDialogOpenAtom } from "./hire-state"

/**
 * The project brief in a dialog, for every "Hire me" button. It comes
 * straight to Rutwik's inbox through /api/brief, and a reply goes back to
 * the visitor's email.
 */
export function HireDialog() {
  const [open, setOpen] = useAtom(hireDialogOpenAtom)
  const [status, setStatus] = useState<BriefStatus>({ state: "idle" })
  const titleRef = useRef<HTMLHeadingElement>(null)
  const isSent = status.state === "sent"

  // The send button had the focus and is gone now.
  useEffect(() => {
    if (isSent) titleRef.current?.focus()
  }, [isSent])

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    // A sent brief leaves the thanks in place until the dialog has closed.
    if (!next && status.state !== "sending") {
      setTimeout(() => setStatus({ state: "idle" }), 300)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="block max-h-[calc(100dvh-1rem)] overflow-y-auto p-0 sm:max-w-xl">
        <div className="px-6 pt-7 sm:px-9 sm:pt-9">
          <DialogTitle
            ref={titleRef}
            tabIndex={-1}
            className="pr-8 type-display text-tile outline-none"
          >
            {status.state === "sent" ? (
              `Sent. Thanks, ${status.name}`
            ) : (
              <>
                Let’s talk
                <Sun className="ml-[0.06em] inline-block w-[0.2em]" />
              </>
            )}
          </DialogTitle>
          <DialogDescription
            aria-live="polite"
            className="mt-3 text-lg/snug text-pretty text-ink"
          >
            {status.state === "sent"
              ? `Your brief is in my inbox. I will reply to ${status.email}.`
              : "Tell me about the role or what you’d like to build. I’ll reply by email."}
          </DialogDescription>
        </div>
        {status.state === "sent" ? (
          <div className="px-6 py-10 sm:px-9">
            <Image
              src={mailDog}
              alt=""
              unoptimized
              className="mx-auto w-56 max-w-full"
            />
          </div>
        ) : (
          <div className="@container px-6 pt-7 pb-8 sm:px-9">
            <BriefForm status={status} onStatusChange={setStatus} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
