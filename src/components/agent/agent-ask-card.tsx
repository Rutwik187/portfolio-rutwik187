"use client"

import { useSetAtom } from "jotai"

import { askAgentAtom } from "./agent-state"

const QUESTIONS = [
  "What would my project cost?",
  "Can he join a team full-time?",
  "Show me his best work",
]

/** For visitors who want answers before they write a brief. */
export function AgentAskCard() {
  const ask = useSetAtom(askAgentAtom)

  return (
    <div className="mt-10">
      <h3 className="type-display text-title">Questions first?</h3>
      <p className="mt-1.5 text-[0.9375rem] text-pretty text-muted-foreground">
        Ask my AI agent. It knows my work and answers in seconds.
      </p>

      <ul className="mt-4 flex flex-col gap-2" aria-label="Ask the agent">
        {QUESTIONS.map((question) => (
          <li key={question}>
            <button
              type="button"
              onClick={() => ask(question)}
              className="flex min-h-11 w-full items-center justify-between gap-3 rounded-[8px] border border-rule-2 px-4 text-left text-[0.9375rem] text-ink-2 transition-colors duration-150 hover:border-ink hover:text-foreground"
            >
              {question}
              <span className="text-brand-strong" aria-hidden>
                →
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
