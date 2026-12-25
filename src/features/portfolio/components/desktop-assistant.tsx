"use client"

import { useState, type MouseEvent } from "react"
import { useSetAtom } from "jotai"
import { HeartIcon } from "lucide-react"
import { flushSync } from "react-dom"

import { trackEvent } from "@/lib/events"
import { agentChatOpenAtom } from "@/components/agent/agent-state"
import { useSwitchTheme } from "@/components/theme-toggle"

import { ComputerScreen } from "./computer-screen"
import styles from "./profile-header.module.css"

export function DesktopAssistant() {
  const openChat = useSetAtom(agentChatOpenAtom)
  const switchTheme = useSwitchTheme()
  const [pets, setPets] = useState(0)

  function changeSky(event: MouseEvent<HTMLButtonElement>) {
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      switchTheme()
      return
    }
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect()
    const root = document.documentElement
    root.style.setProperty(
      "--sun-center",
      `${left + width / 2}px ${top + height / 2}px`
    )
    const transition = document.startViewTransition(() =>
      flushSync(switchTheme)
    )
    transition.finished.finally(() => root.style.removeProperty("--sun-center"))
  }

  return (
    <div className={styles.studio}>
      <div
        className={styles.scene}
        role="group"
        aria-label="A walk in the hills outside Pune"
      >
        <button
          className={styles.sun}
          type="button"
          onClick={changeSky}
          aria-label="Switch between day and night"
        >
          <span className="dark:hidden">See the night sky</span>
          <span className="hidden dark:inline">See the sunrise</span>
        </button>
        <button
          className={styles.walker}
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
          <span>Ask my AI</span>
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
          <HeartIcon className={styles.hint} aria-hidden />
          {pets > 0 && (
            <span key={pets} className={styles.hearts} aria-hidden>
              <HeartIcon />
              <HeartIcon />
              <HeartIcon />
            </span>
          )}
        </button>
      </div>
    </div>
  )
}

export function DeskIllustration() {
  const openChat = useSetAtom(agentChatOpenAtom)
  return (
    <div className={styles.desk}>
      <button
        className={styles.computer}
        type="button"
        aria-label="Open the AI assistant from the computer"
        onClick={() => {
          openChat(true)
          trackEvent({
            name: "open_agent_chat",
            properties: { method: "prompt" },
          })
        }}
      >
        <ComputerScreen />
      </button>
    </div>
  )
}
