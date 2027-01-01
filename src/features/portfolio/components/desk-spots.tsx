"use client"

import { useState } from "react"
import { useSetAtom } from "jotai"
import { HeartIcon } from "lucide-react"

import { trackEvent } from "@/lib/events"
import { agentChatOpenAtom } from "@/components/agent/agent-state"
import { useSwitchTheme } from "@/components/theme-toggle"

import { ComputerScreen } from "./computer-screen"
import styles from "./desk-spots.module.css"

/** The live parts of the desk drawing. They lie on it in the same box. */
export function DeskSpots({ className }: { className: string }) {
  const openChat = useSetAtom(agentChatOpenAtom)
  const switchTheme = useSwitchTheme()
  const [pets, setPets] = useState(0)

  return (
    <div
      className={`${styles.spots} ${className}`}
      role="group"
      aria-label="At the desk in Pune"
    >
      <button
        className={styles.computer}
        type="button"
        aria-label="Ask my AI about my work"
        onClick={() => {
          openChat(true)
          trackEvent({
            name: "open_agent_chat",
            properties: { method: "prompt" },
          })
        }}
      >
        <ComputerScreen />
        <span className={styles.hint} aria-hidden>
          Ask my AI
        </span>
      </button>
      <button
        type="button"
        className={styles.sun}
        onClick={switchTheme}
        aria-label="Switch between day and night"
      >
        <span className={`${styles.hint} dark:hidden`} aria-hidden>
          Turn off the day
        </span>
        <span className={`${styles.hint} hidden dark:block`} aria-hidden>
          Turn on the day
        </span>
      </button>
      <button
        type="button"
        className={styles.dog}
        aria-label="Pet the dog"
        onClick={() => setPets((count) => count + 1)}
      >
        <span className="sr-only" role="status">
          {pets > 0 && `Happy dog! Pets: ${pets}`}
        </span>
        <span className={styles.hint} aria-hidden>
          Pet the dog
        </span>
        {pets > 0 && (
          <span key={pets} className={styles.hearts} aria-hidden>
            <HeartIcon />
            <HeartIcon />
            <HeartIcon />
          </span>
        )}
      </button>
    </div>
  )
}
