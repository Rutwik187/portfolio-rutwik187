"use client"

import { useId, useMemo, useState } from "react"
import { decodeEmail } from "@/utils/string"
import { LoaderIcon, SendIcon } from "lucide-react"

import { fireConfetti } from "@/lib/confetti"
import { trackEvent } from "@/lib/events"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XRayFileLabel } from "@/components/x-ray/x-ray-file-label"
import { USER } from "@/features/portfolio/data/user"

import { BRIEF_KINDS, type BriefKind } from "./hire-brief"

export type BriefStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; name: string; email: string }
  | { state: "error"; message: string }

/**
 * The project brief: a name, an email, what it is about and a few lines. It
 * goes straight to Rutwik's inbox through /api/brief. The dialog and the
 * contact section both use this one form; the parent owns the status, so
 * each can show its own "sent" state.
 */
export function BriefForm({
  status,
  onStatusChange,
  variant = "dialog",
}: {
  status: BriefStatus
  onStatusChange: (status: BriefStatus) => void
  variant?: "dialog" | "inline"
}) {
  const [kind, setKind] = useState<BriefKind>(BRIEF_KINDS[0])
  const ids = useId()
  const email = useMemo(() => decodeEmail(USER.emailB64), [])
  const isInline = variant === "inline"

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const brief = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      kind,
      message: String(form.get("message") ?? ""),
      website: String(form.get("website") ?? ""),
    }

    onStatusChange({ state: "sending" })
    try {
      const response = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(brief),
      })
      const result = (await response.json().catch(() => ({}))) as {
        error?: string
      }
      if (!response.ok) {
        throw new Error(result.error ?? "The brief could not be sent.")
      }

      trackEvent({ name: "send_hire_brief", properties: { kind } })
      fireConfetti()
      onStatusChange({
        state: "sent",
        name: brief.name.trim().split(/\s+/)[0],
        email: brief.email.trim(),
      })
    } catch (error) {
      onStatusChange({
        state: "error",
        message:
          error instanceof Error
            ? error.message
            : "The brief could not be sent.",
      })
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor={`${ids}-name`}>
          <input
            id={`${ids}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            data-agent={isInline ? "hire" : undefined}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Your email" htmlFor={`${ids}-email`}>
          <input
            id={`${ids}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            className={INPUT_CLASS}
          />
        </Field>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">It is about</legend>
        <div className="flex flex-wrap gap-2">
          {BRIEF_KINDS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={kind === option}
              onClick={() => setKind(option)}
              className={cn(
                "h-11 rounded-full border px-4 text-sm transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] sm:h-9 sm:px-3.5",
                kind === option
                  ? "border-ink bg-ink text-paper"
                  : "border-rule-2 bg-card text-ink-2 hover:border-ink hover:text-foreground"
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <Field label="A few lines about it" htmlFor={`${ids}-message`}>
        <textarea
          id={`${ids}-message`}
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          placeholder="What are you building, who is it for, and when do you need it?"
          className={cn(
            INPUT_CLASS,
            "h-auto resize-none py-0 text-base/[28px]",
            isInline
              ? "ruled bg-card [--ruled-offset:-0.125rem]"
              : "py-2.5 text-[0.9375rem]/relaxed"
          )}
        />
      </Field>

      {/* Only bots see and fill this in. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="sr-only"
        aria-hidden
      />

      <div className="space-y-3">
        {isInline ? (
          <div className="relative -mx-(--gutter) flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 px-(--gutter) sm:-mx-6 sm:px-6 md:-mx-8 md:px-8">
            {/* The seam: past it, the brief is in Rutwik's inbox. */}
            <span
              className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-brand-2"
              aria-hidden
            />
            <SubmitButton status={status} className="relative h-12 px-6" />
            <span className="relative rounded-full border-[1.5px] border-ink bg-paper px-3 py-1.5 type-label text-foreground">
              Goes straight to Rutwik’s inbox
              <XRayFileLabel file="brief-form.tsx" />
            </span>
          </div>
        ) : (
          <SubmitButton status={status} className="w-full" size="lg" />
        )}

        <p
          className={cn(
            "text-sm",
            !isInline && "text-center",
            status.state === "error"
              ? "text-destructive"
              : "text-muted-foreground"
          )}
          aria-live="polite"
        >
          {status.state === "error" && `${status.message} `}
          {status.state === "error" ? "Write to " : "Or write to "}
          <a
            href={`mailto:${email}`}
            className="text-foreground underline decoration-rule-2 underline-offset-4 hover:decoration-brand-2"
          >
            {email}
          </a>
        </p>
      </div>
    </form>
  )
}

function SubmitButton({
  status,
  className,
  size = "pill",
}: {
  status: BriefStatus
  className?: string
  size?: "pill" | "lg"
}) {
  const isSending = status.state === "sending"
  return (
    <Button
      type="submit"
      variant="brand"
      size={size}
      className={cn("border-[1.5px] border-ink", className)}
      disabled={isSending}
    >
      {isSending ? (
        <LoaderIcon className="animate-spin" data-icon="inline-start" />
      ) : (
        <SendIcon data-icon="inline-start" />
      )}
      {isSending ? "Sending…" : "Send brief"}
    </Button>
  )
}

const INPUT_CLASS =
  "h-11 w-full rounded-lg border border-input bg-card px-3 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  )
}

/** A tick in reviewer's ink, drawn once beside "Sent". */
export function SentTick({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn(
        "doodle size-8 fill-none stroke-ballpoint stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]",
        className
      )}
      aria-hidden
    >
      <path pathLength={1} d="M3 13 C6 15 8 18 9.5 21 C12 13 16 7 22 2" />
    </svg>
  )
}
