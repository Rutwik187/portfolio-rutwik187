"use client"

import { useRef } from "react"
import { useAtom, useSetAtom } from "jotai"
import { ArrowUpIcon, CornerDownLeftIcon } from "lucide-react"

import { trackEvent } from "@/lib/events"
import { cn } from "@/lib/utils"
import { useIsClient } from "@/hooks/use-is-client"

import styles from "./agent-ask-bar.module.css"
import { AgentMark } from "./agent-mark"
import { ASK_PLACEHOLDERS } from "./agent-questions"
import {
  agentChatOpenAtom,
  agentDraftAtom,
  askAgentAtom,
  QUESTION_LIMIT,
} from "./agent-state"

export type AgentDockProps = {
  isBusy: boolean
  hasUnread: boolean
  onOpen: () => void
}

/** The desk, the header and the full conversation share one draft. */
export function AgentAskBar({ dock }: { dock?: AgentDockProps }) {
  const ready = useIsClient()
  const ask = useSetAtom(askAgentAtom)
  const openChat = useSetAtom(agentChatOpenAtom)
  const [draft, setDraft] = useAtom(agentDraftAtom)
  const inputRef = useRef<HTMLInputElement>(null)
  const question = draft.trim()

  function open() {
    if (dock) return dock.onOpen()
    openChat(true)
    trackEvent({ name: "open_agent_chat", properties: { method: "prompt" } })
  }

  return (
    <form
      data-agent={dock ? "dock" : "prompt"}
      aria-busy={!ready}
      className={cn(styles.bar, dock ? styles.dock : styles.desk)}
      onSubmit={(event) => {
        event.preventDefault()
        if (!question) {
          inputRef.current?.focus()
          return
        }
        inputRef.current?.blur()
        ask(question)
        setDraft("")
        trackEvent({ name: "open_agent_chat", properties: { method: "typed" } })
      }}
    >
      <button
        type="button"
        disabled={!ready}
        data-agent={dock ? "launcher" : undefined}
        className={styles.launcher}
        aria-label={
          dock?.hasUnread ? "Ask my AI, new reply" : "Ask my AI, open chat"
        }
        onClick={open}
      >
        <AgentMark className={styles.pup} />
        {dock && (
          <span className="hidden text-sm font-medium min-[26rem]:block sm:hidden">
            Ask
          </span>
        )}
        <svg
          className={styles.rays}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="m3 11 1-8m5 11 8-10m-3 16 8-2" />
        </svg>
        {(dock?.hasUnread || dock?.isBusy) && (
          <span
            className={cn(
              "absolute top-0 right-0 size-2.5 rounded-full bg-brand ring-2 ring-card",
              dock.isBusy && "motion-safe:animate-pulse"
            )}
            aria-hidden
          />
        )}
      </button>
      <input
        ref={inputRef}
        disabled={!ready}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        maxLength={QUESTION_LIMIT}
        autoComplete="off"
        enterKeyHint="send"
        aria-label={dock ? "Ask Rutwik’s AI" : "Ask about Rutwik’s work"}
        placeholder={dock ? ASK_PLACEHOLDERS.dock : ASK_PLACEHOLDERS.desk}
        className="h-full min-w-0 flex-1 bg-transparent text-base tracking-[-0.015em] text-ellipsis caret-brand-strong outline-none placeholder:text-muted-ink focus:text-clip"
      />
      <button
        type="submit"
        disabled={!ready}
        aria-label={dock ? "Send question" : "Ask a question"}
        className={styles.send}
      >
        <span>
          {dock ? (
            <ArrowUpIcon className="size-5" strokeWidth={2.25} aria-hidden />
          ) : (
            <>
              Ask
              <CornerDownLeftIcon
                className="size-4.5 max-[23rem]:hidden"
                strokeWidth={2.25}
                aria-hidden
              />
            </>
          )}
        </span>
      </button>
    </form>
  )
}
