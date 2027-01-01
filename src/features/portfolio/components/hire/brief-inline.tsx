"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import mailDog from "@/assets/mail-dog.webp"

import { BriefForm, type BriefStatus } from "./brief-form"
import { Postage } from "./postage"
import styles from "./postcard.module.css"

/**
 * The brief, written in place on the contact section. When it
 * sends, the form gives way to a thank-you, and focus moves to its heading so
 * a keyboard or screen reader user lands on the result, not on the page body.
 */
export function BriefInline() {
  const [status, setStatus] = useState<BriefStatus>({ state: "idle" })
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const wasSentRef = useRef(false)

  const isSent = status.state === "sent"

  useEffect(() => {
    if (isSent) headingRef.current?.focus()
    // After "Write another", start again in the first field.
    else if (wasSentRef.current)
      formRef.current?.querySelector<HTMLElement>("input")?.focus()
    wasSentRef.current = isSent
  }, [isSent])

  return (
    <div className={styles.letter}>
      {/* One live region that outlives the form, so the result is heard. */}
      <p className="sr-only" aria-live="polite">
        {status.state === "sent" ? "Your brief is sent." : ""}
      </p>

      {status.state === "sent" ? (
        <div className={styles.sent}>
          <Image src={mailDog} alt="" unoptimized />
          <div>
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="type-display text-display-s outline-none"
            >
              Sent. Thanks, {status.name}
            </h3>
            <p className="mt-3 text-lg text-pretty text-muted-foreground">
              Your brief is in my inbox. I will reply to {status.email}.
            </p>
            <button
              type="button"
              onClick={() => setStatus({ state: "idle" })}
              className="mt-4 min-h-11 cursor-pointer underline decoration-rule-2 underline-offset-4 hover:decoration-ink"
            >
              Write another
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.salutation}>
            <p>Dear Rutwik,</p>
            <Postage />
          </div>
          <div ref={formRef}>
            <BriefForm
              variant="inline"
              status={status}
              onStatusChange={setStatus}
            />
          </div>
        </>
      )}
    </div>
  )
}
