"use client"

import { useId, useMemo, useState } from "react"
import { decodeEmail } from "@/utils/string"
import { LoaderIcon, SendIcon } from "lucide-react"

import { fireConfetti } from "@/lib/confetti"
import { trackEvent } from "@/lib/events"
import { cn } from "@/lib/utils"
import { useIsClient } from "@/hooks/use-is-client"
import { Button } from "@/components/ui/button"
import { USER } from "@/features/portfolio/data/user"

import { BRIEF_KINDS, briefSchema, type BriefKind } from "./hire-brief"
import styles from "./postcard.module.css"

type BriefField = "name" | "email" | "message"
type FieldErrors = Partial<Record<BriefField, string>>

function validateField(name: BriefField, value: string) {
  const result = briefSchema.shape[name].safeParse(value)
  return result.error?.issues[0]?.message
}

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
  const [errors, setErrors] = useState<FieldErrors>({})
  const ids = useId()
  const fieldProps = (name: BriefField) => ({
    id: `${ids}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${ids}-${name}-error` : undefined,
    onChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
      if (!errors[name]) return
      const error = validateField(name, event.currentTarget.value)
      if (errors[name] !== error)
        setErrors((current) => ({ ...current, [name]: error }))
    },
  })
  const email = useMemo(() => decodeEmail(USER.emailB64), [])
  const isInline = variant === "inline"

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status.state === "sending") return
    const invalid: FieldErrors = {}
    let firstError: HTMLInputElement | HTMLTextAreaElement | undefined
    for (const name of ["name", "email", "message"] as const) {
      const field = event.currentTarget.elements.namedItem(name)
      if (
        !(
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement
        )
      )
        continue
      const error = validateField(name, field.value)
      if (error) {
        invalid[name] = error
        firstError ??= field
      }
    }
    setErrors(invalid)
    if (firstError) {
      const field = firstError
      field.focus({ preventScroll: true })
      // Let inline errors take their space before scrolling past the sticky header.
      requestAnimationFrame(() =>
        field.scrollIntoView({ block: "nearest", behavior: "instant" })
      )
      return
    }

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
    <form
      className={isInline ? styles.form : "space-y-6"}
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor={`${ids}-name`} error={errors.name}>
          <input
            {...fieldProps("name")}
            autoComplete="name"
            required
            maxLength={80}
            data-agent={isInline ? "hire" : undefined}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Your email" htmlFor={`${ids}-email`} error={errors.email}>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            className={INPUT_CLASS}
          />
        </Field>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">
          What would you like to discuss?
        </legend>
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

      <Field label="Message" htmlFor={`${ids}-message`} error={errors.message}>
        <textarea
          {...fieldProps("message")}
          required
          minLength={10}
          maxLength={3000}
          rows={isInline ? 3 : 5}
          placeholder={
            kind === "Full-time role"
              ? "What would I work on with your team?"
              : "What are you building, and when do you need it?"
          }
          className={cn(INPUT_CLASS, "h-auto resize-y py-3 text-base/relaxed")}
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
        <SubmitButton
          status={status}
          className="h-12 w-full rounded-xl text-base"
        />
        {(!isInline || status.state === "error") && (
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
        )}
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
  const ready = useIsClient()
  const isSending = status.state === "sending"
  return (
    <Button
      type="submit"
      variant="default"
      size={size}
      className={className}
      disabled={!ready || isSending}
    >
      {isSending ? (
        <LoaderIcon className="animate-spin" data-icon="inline-start" />
      ) : (
        <SendIcon data-icon="inline-start" />
      )}
      {isSending ? "Sending…" : "Send message"}
    </Button>
  )
}

const INPUT_CLASS =
  "h-11 w-full scroll-mt-[calc(var(--header-height)+3rem)] scroll-mb-14 rounded-lg border border-rule-2 bg-card px-3 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p
          role="alert"
          id={`${htmlFor}-error`}
          className="mt-1 text-sm text-destructive"
        >
          {error}
        </p>
      )}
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
