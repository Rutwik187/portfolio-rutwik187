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

    // Keep the old page still while the new sky spreads from the sun.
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
        aria-label="At my desk in Pune"
      >
        <div className={styles.illustration} />
        <svg
          aria-hidden
          className={styles.orbit}
          viewBox="0 0 740 412"
          fill="none"
        >
          <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
            <path d="M490 99C557 72 592 50 586 40C580 26 504 42 441 58M263 119C197 145 155 164 160 174C165 186 218 179 269 166" />
            <path
              opacity=".55"
              d="M503 87C566 60 576 45 569 41M177 160Q162 175 197 175"
            />
          </g>
          <g fill="currentColor">
            <circle cx="201" cy="145.5" r="4" />
            <circle cx="538" cy="37.5" r="2.5" />
            <path d="M551 53Q552 71 566 70Q552 71 551 87Q550 71 536 70Q550 69 551 53Z" />
          </g>
        </svg>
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
          <span className={styles.note}>
            Ask my AI
            <svg
              viewBox="0 0 80 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path
                pathLength="1"
                d="M6 5C1 31 36 49 48 29C58 13 18 14 32 40Q41 57 69 60M57 49L71 60L56 66"
              />
            </svg>
          </span>
        </button>
        <button
          type="button"
          className={styles.sun}
          onClick={changeSky}
          aria-label="Switch between day and night"
        >
          <span className="dark:hidden">See the night sky</span>
          <span className="hidden dark:inline">See the sunrise</span>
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
