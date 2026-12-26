"use client"

import { useRef, useState } from "react"
import { useAtomValue, useSetAtom } from "jotai"

import { trackEvent } from "@/lib/events"
import { AgentAskBar } from "@/components/agent/agent-ask-bar"
import { STARTER_QUESTIONS } from "@/components/agent/agent-questions"
import { agentChatOpenAtom, askAgentAtom } from "@/components/agent/agent-state"

import styles from "./profile-header.module.css"

const TOPICS: { label: string; question: string }[] = [
  { label: "AI work", question: STARTER_QUESTIONS.ai },
  { label: "Mobile apps", question: STARTER_QUESTIONS.mobile },
  { label: "Availability", question: STARTER_QUESTIONS.availability },
  { label: "GitHub", question: STARTER_QUESTIONS.github },
]

export function HeroAsk() {
  const ask = useSetAtom(askAgentAtom)
  const chatOpen = useAtomValue(agentChatOpenAtom)

  const [open, setOpen] = useState(false)
  const input = useRef<HTMLInputElement | null>(null)

  return (
    <div
      className={styles.ask}
      onFocus={(event) => {
        if (event.target instanceof HTMLInputElement) {
          input.current = event.target
          setOpen(true)
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          input.current?.focus()
          setOpen(false)
        }
      }}
    >
      <AgentAskBar />
      <ul
        hidden={!open || chatOpen}
        className={styles.topics}
        aria-label="Example questions"
      >
        {TOPICS.map(({ label, question }) => (
          <li key={label}>
            <button
              type="button"
              title={question}
              aria-label={`${label} – ${question}`}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => {
                input.current?.blur()
                setOpen(false)
                ask(question)
                trackEvent({
                  name: "open_agent_chat",
                  properties: { method: "topic" },
                })
              }}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
