"use client"

import Image from "next/image"
import computer from "@/assets/desktop.webp"
import { useSetAtom } from "jotai"

import { trackEvent } from "@/lib/events"
import { agentChatOpenAtom } from "@/components/agent/agent-state"

import { ComputerScreen } from "./computer-screen"
import styles from "./profile-header.module.css"

export function DesktopAssistant() {
  const openChat = useSetAtom(agentChatOpenAtom)

  return (
    <button
      className={styles.desktop}
      type="button"
      data-agent="prompt"
      aria-label="Ask my AI about my work"
      onClick={() => {
        openChat(true)
        trackEvent({
          name: "open_agent_chat",
          properties: { method: "prompt" },
        })
      }}
    >
      <span className={styles.machine}>
        <Image src={computer} alt="" preload unoptimized draggable={false} />
        <ComputerScreen />
        <svg
          viewBox="0 0 42 44"
          aria-hidden
          className={styles.rays}
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="round"
        >
          <path d="M37 17 32 2M24 25 5 11M17 39 2 37" />
        </svg>
      </span>
      <span className={styles.note}>
        Ask my AI
        <svg
          viewBox="0 0 84 66"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.15}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path
            pathLength="1"
            d="M77 3C83 27 60 52 45 42C31 32 64 20 55 42C50 54 26 61 5 51M16 45 3 51 12 63"
          />
        </svg>
      </span>
    </button>
  )
}
