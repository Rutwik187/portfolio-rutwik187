"use client"

import { useState } from "react"
import { useAtom } from "jotai"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

import { BriefForm, SentTick, type BriefStatus } from "./brief-form"
import { hireDialogOpenAtom } from "./hire-state"

/**
 * The project brief in a dialog, for every "Hire me" button. It comes
 * straight to Rutwik's inbox through /api/brief, and a reply goes back to
 * the visitor's email.
 */
export function HireDialog() {
  const [open, setOpen] = useAtom(hireDialogOpenAtom)
  const [status, setStatus] = useState<BriefStatus>({ state: "idle" })

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    // A sent brief leaves the thanks in place until the dialog has closed.
    if (!next && status.state !== "sending") {
      setTimeout(() => setStatus({ state: "idle" }), 300)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-1rem)] gap-0 overflow-y-auto p-6 sm:max-w-lg sm:p-8">
        {status.state === "sent" ? (
          <div
            className="flex flex-col items-start gap-5 py-4 pr-8"
            aria-live="polite"
          >
            <SentTick className="size-11" />
            <div className="space-y-2">
              <DialogTitle className="type-display text-display-s">
                Sent. Thanks, {status.name}
              </DialogTitle>
              <DialogDescription className="text-[0.9375rem] text-pretty">
                Your brief is in my inbox. I will reply to {status.email}.
              </DialogDescription>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2 pr-8">
              <DialogTitle className="type-display text-display-s">
                Start a project brief
              </DialogTitle>
              <DialogDescription className="text-[0.9375rem] text-pretty">
                A few lines are enough. It comes straight to my inbox, and I
                reply by email.
              </DialogDescription>
            </div>
            <BriefForm status={status} onStatusChange={setStatus} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
