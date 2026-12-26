"use client"

import { memo, useId, useState } from "react"
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleDashedIcon,
  LoaderCircleIcon,
  SparklesIcon,
  SquareIcon,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"

import { SPRING } from "./agent-mark"
import { answerWords, formatMs, type AgentReply } from "./agent-state"

/** One reply from the agent: the answer, and what it did on the page. */
export const AgentReplyView = memo(function AgentReplyView({
  reply,
  onRevisit,
}: {
  reply: AgentReply
  onRevisit: (target: string) => void
}) {
  const isBusy = reply.status === "thinking" || reply.status === "working"
  const words = answerWords(reply.answer).slice(0, reply.shownWords)
  const sources = reply.status === "done" ? sourcesOf(reply) : []

  return (
    <div className="flex gap-2.5">
      <SparklesIcon
        aria-hidden
        className={cn(
          "mt-1 size-4.5 shrink-0 text-brand-strong",
          isBusy && "motion-safe:animate-pulse"
        )}
      />
      <div className="min-w-0 flex-1 pt-0.5">
        {reply.status === "thinking" && <Shimmer>Thinking…</Shimmer>}

        {words.length > 0 && (
          <p className="text-[0.9375rem]/6 wrap-anywhere text-foreground">
            {words.map((word, index) => (
              // Each word fades in as it arrives, so the stream feels smooth.
              <span
                key={index}
                className="animate-in duration-500 fade-in motion-reduce:animate-none"
              >
                {word}{" "}
              </span>
            ))}
          </p>
        )}

        {reply.status === "stopped" && !reply.answer && (
          <p className="text-sm text-muted-foreground">Stopped.</p>
        )}

        {sources.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Go back to">
            {sources.map((source) => (
              <li key={source.target}>
                <button
                  type="button"
                  onClick={() => onRevisit(source.target)}
                  className="group inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-xl border border-rule-2 px-3 py-1 text-left text-sm wrap-anywhere text-foreground transition-colors hover:bg-paper-3 pointer-coarse:min-h-11"
                >
                  {source.label}
                  <ArrowUpRightIcon
                    className="size-3 text-muted-foreground transition-[color,translate] group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-brand-strong"
                    aria-hidden
                  />
                </button>
              </li>
            ))}
          </ul>
        )}

        {reply.intent && <Trace reply={reply} />}
      </div>
    </div>
  )
})

/** The agent's small badge, which pulses while it works. */
export function Shimmer({ children }: { children: React.ReactNode }) {
  return (
    <p className="w-fit animate-shimmer bg-[linear-gradient(90deg,var(--color-muted-foreground)_40%,var(--color-foreground)_50%,var(--color-muted-foreground)_60%)] bg-size-[200%_100%] bg-clip-text text-sm text-transparent motion-reduce:animate-none forced-colors:text-[CanvasText]">
      {children}
    </p>
  )
}

/** A fold-out record of how the agent answered: intent, model and steps. */
function Trace({ reply }: { reply: AgentReply }) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  const isWorking = reply.status === "working"
  const stepsMs = reply.steps.reduce((sum, step) => sum + (step.ms ?? 0), 0)
  const count = reply.steps.length
  const doneCount = reply.steps.filter((step) => step.status === "done").length
  const summary =
    count === 0
      ? "How I answered"
      : isWorking
        ? "Showing you on the page"
        : doneCount < count
          ? `Stopped after ${doneCount} of ${count} steps`
          : `View ${count} ${count === 1 ? "step" : "steps"}`

  return (
    <div className="mt-1">
      <div className="flex items-center justify-between gap-1">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
          className="-mx-1 inline-flex min-h-9 items-center gap-1.5 rounded-lg p-1 text-left text-xs text-muted-ink transition-colors hover:bg-accent hover:text-foreground pointer-coarse:min-h-11"
        >
          {isWorking ? (
            <LoaderCircleIcon
              className="size-3.5 text-brand-strong motion-safe:animate-spin"
              aria-hidden
            />
          ) : doneCount < count ? (
            <SquareIcon
              className="size-3 fill-current text-muted-foreground"
              aria-hidden
            />
          ) : (
            <CheckIcon className="size-3.5 text-success" aria-hidden />
          )}
          {summary}
          <ChevronDownIcon
            className={cn(
              "size-3.5 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
            aria-hidden
          />
        </button>
        {!isWorking && reply.answer && (
          <CopyButton
            text={reply.answer}
            variant="ghost"
            className="size-9 shrink-0 text-muted-ink hover:text-ink pointer-coarse:size-11"
            title="Copy answer"
            aria-label="Copy answer"
          />
        )}
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={SPRING}
            className="overflow-hidden"
          >
            <div className="mt-2 space-y-1.5 rounded-[10px] border border-rule bg-paper-2 p-3 text-xs">
              <p className="flex gap-2 text-muted-foreground">
                <span>Intent</span>
                <span className="truncate font-mono text-info">
                  {reply.intent}
                </span>
                <span className="ml-auto shrink-0 tabular-nums">
                  {formatMs(reply.planMs)}
                </span>
              </p>
              {reply.steps.map((step, index) => (
                <p key={index} className="flex items-center gap-2">
                  {step.status === "done" ? (
                    <CheckIcon
                      className="size-3.5 shrink-0 text-success"
                      aria-hidden
                    />
                  ) : step.status === "running" ? (
                    <LoaderCircleIcon
                      className="size-3.5 shrink-0 text-brand-strong motion-safe:animate-spin"
                      aria-hidden
                    />
                  ) : (
                    <CircleDashedIcon
                      className="size-3.5 shrink-0 text-muted-foreground/50"
                      aria-hidden
                    />
                  )}
                  <span
                    className={cn(
                      "truncate",
                      step.status === "pending"
                        ? "text-muted-foreground/60"
                        : "text-foreground"
                    )}
                  >
                    {step.label}
                  </span>
                  {step.ms !== undefined && (
                    <span className="ml-auto shrink-0 text-muted-foreground tabular-nums">
                      {formatMs(step.ms)}
                    </span>
                  )}
                </p>
              ))}
              <p className="flex justify-between gap-2 pt-1 text-muted-ink">
                <span className="truncate">{reply.engine}</span>
                <span className="shrink-0 tabular-nums">
                  {formatMs(reply.planMs + stepsMs)} total
                </span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/**
 * The things a reply showed on the page, as links back to them. Scrolling to
 * a whole section is left out: the links are for specific things.
 */
function sourcesOf(reply: AgentReply) {
  const seen = new Set<string>()
  return reply.steps.flatMap((step) => {
    if (!step.target || step.target.startsWith("#") || seen.has(step.target)) {
      return []
    }
    seen.add(step.target)
    const label = step.label.replace(/^(Find|Open) /, "")
    return [
      { target: step.target, label: label[0].toUpperCase() + label.slice(1) },
    ]
  })
}
