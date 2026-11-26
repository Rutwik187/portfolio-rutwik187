"use client"

import { useEffect, useRef, useState, type RefObject } from "react"
import { useAtomValue, useSetAtom } from "jotai"
import { ArrowUpIcon, SparklesIcon } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { trackEvent } from "@/lib/events"
import { cn } from "@/lib/utils"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

import { ASK_PLACEHOLDERS, ASK_SUGGESTIONS } from "./agent-questions"
import {
  agentChatOpenAtom,
  agentMessagesAtom,
  askAgentAtom,
} from "./agent-state"

/** How long each example question stays in the empty field. */
const PLACEHOLDER_MS = 3400

/**
 * The hero's ask bar: a real field that opens the agent chat with the
 * question in it. The empty field cycles through example questions and
 * the suggestion chips ask one in a tap.
 *
 * While it is on screen, the floating "Ask the agent" pill stays hidden;
 * `[data-agent=prompt]` is how the chat finds it.
 */
export function AgentAskBar({ className }: { className?: string }) {
  const ask = useSetAtom(askAgentAtom)
  const openChat = useSetAtom(agentChatOpenAtom)
  const hasChat = useAtomValue(agentMessagesAtom).length > 0
  const [value, setValue] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const isOnScreen = useIsOnScreen(formRef)
  const prefersReducedMotion = useReducedMotion()

  const isCycling =
    isOnScreen && !value && !isFocused && prefersReducedMotion === false
  const placeholderIndex = useCycle(
    ASK_PLACEHOLDERS.length,
    PLACEHOLDER_MS,
    isCycling
  )
  const canSend = value.trim().length > 0

  const send = (question: string, method: "typed" | "suggestion") => {
    ask(question)
    trackEvent({ name: "open_agent_chat", properties: { method } })
  }

  return (
    <form
      ref={formRef}
      data-agent="prompt"
      className={cn("w-full", className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (!canSend) {
          inputRef.current?.focus()
          return
        }
        send(value.trim(), "typed")
        setValue("")
        inputRef.current?.blur()
      }}
    >
      <div
        className={cn(
          "relative flex h-14 items-center gap-2.5 rounded-2xl border border-rule-2 bg-card/92 px-2 shadow-[0_18px_48px_-28px] shadow-brand-deep/45 transition-[border-color,box-shadow] duration-200 hover:border-brand-2 motion-reduce:transition-none dark:bg-paper-2/92 dark:shadow-black/60",
          "focus-within:border-brand-2 focus-within:shadow-[0_0_0_4px] focus-within:shadow-brand/22 dark:focus-within:shadow-brand/18",
          "sm:h-15 sm:pl-2.5"
        )}
      >
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-brand-foreground"
          aria-hidden
        >
          <SparklesIcon className="size-4.5" />
        </span>

        <div className="relative h-full min-w-0 flex-1">
          <label htmlFor="agent-question" className="sr-only">
            Ask my agent about Rutwik&apos;s work. It answers, then shows you
            around the page.
          </label>
          <input
            ref={inputRef}
            id="agent-question"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            maxLength={200}
            autoComplete="off"
            enterKeyHint="send"
            className="absolute inset-0 bg-transparent text-base text-foreground outline-none"
          />
          {!value && (
            <span
              className="pointer-events-none absolute inset-0 flex items-center overflow-hidden"
              aria-hidden
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={placeholderIndex}
                  initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="truncate text-base text-muted-foreground"
                >
                  {ASK_PLACEHOLDERS[placeholderIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          )}
        </div>

        <KbdGroup
          className="hidden gap-0.5 pointer-fine:md:in-[.os-macos_&]:flex"
          aria-hidden
        >
          <Kbd className="size-6 min-w-auto text-xs">⌘</Kbd>
          <Kbd className="size-6 min-w-auto text-xs">I</Kbd>
        </KbdGroup>
        <KbdGroup
          className="hidden gap-0.5 pointer-fine:md:not-[.os-macos_&]:flex"
          aria-hidden
        >
          <Kbd className="h-6 text-xs">Ctrl</Kbd>
          <Kbd className="size-6 min-w-auto text-xs">I</Kbd>
        </KbdGroup>

        <button
          type="submit"
          aria-label="Ask"
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl transition-[background-color,color,scale,opacity] duration-200 ease-out active:scale-95",
            canSend
              ? "bg-brand-gradient text-brand-foreground"
              : "bg-paper-3 text-muted-foreground"
          )}
        >
          <ArrowUpIcon className="size-4.5" aria-hidden />
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2 max-sm:-mx-(--gutter) max-sm:no-scrollbar max-sm:overflow-x-auto max-sm:mask-x-from-[calc(100%-1rem)] max-sm:mask-x-to-100% max-sm:px-(--gutter) sm:flex-wrap">
        {hasChat ? (
          <button
            type="button"
            onClick={() => {
              openChat(true)
              trackEvent({
                name: "open_agent_chat",
                properties: { method: "prompt" },
              })
            }}
            className="shrink-0 type-label text-brand-strong underline decoration-brand-2/40 underline-offset-4 hover:decoration-brand-2"
          >
            Back to the chat
          </button>
        ) : (
          <span className="shrink-0 type-label text-muted-foreground max-sm:hidden">
            Try
          </span>
        )}
        {ASK_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion.label}
            type="button"
            title={suggestion.question}
            onClick={() => send(suggestion.question, "suggestion")}
            className="h-8 shrink-0 rounded-full border border-rule-2 bg-background/70 px-3 text-sm text-ink-2 transition-colors duration-150 hover:border-brand-2 hover:bg-card hover:text-foreground"
          >
            <span className="sr-only">Ask: </span>
            {suggestion.label}
          </button>
        ))}
      </div>
    </form>
  )
}

/** True while the element is on screen; effects pause when it is not. */
function useIsOnScreen(ref: RefObject<HTMLElement | null>) {
  const [isOnScreen, setIsOnScreen] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) =>
      setIsOnScreen(entry.isIntersecting)
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  return isOnScreen
}

/** Counts 0, 1, … length - 1 and round again, every `ms`, while running. */
function useCycle(length: number, ms: number, isRunning: boolean) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!isRunning) return
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % length),
      ms
    )
    return () => clearInterval(timer)
  }, [isRunning, length, ms])

  return index
}
