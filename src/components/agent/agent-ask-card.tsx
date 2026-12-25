"use client"

import { useSetAtom } from "jotai"

import { trackEvent } from "@/lib/events"

import { AgentMark } from "./agent-mark"
import { agentChatOpenAtom } from "./agent-state"

export function AgentAskCard() {
  const openChat = useSetAtom(agentChatOpenAtom)
  return (
    <button
      type="button"
      className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 underline-offset-4 hover:underline"
      onClick={() => {
        openChat(true)
        trackEvent({
          name: "open_agent_chat",
          properties: { method: "prompt" },
        })
      }}
    >
      <AgentMark /> Ask my AI
    </button>
  )
}
