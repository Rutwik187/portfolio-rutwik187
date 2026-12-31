"use client"

import { useState } from "react"
import Image from "next/image"
import day from "@/assets/pune-day.webp"
import night from "@/assets/pune-night.webp"
import { useSetAtom } from "jotai"
import { HeartIcon } from "lucide-react"

import { trackEvent } from "@/lib/events"
import { agentChatOpenAtom } from "@/components/agent/agent-state"
import { useSwitchTheme } from "@/components/theme-toggle"

import { ComputerScreen } from "./computer-screen"
import styles from "./desktop-assistant.module.css"

export function DesktopAssistant({ className }: { className?: string }) {
  const openChat = useSetAtom(agentChatOpenAtom)
  const switchTheme = useSwitchTheme()
  const [pets, setPets] = useState(0)

  return (
    <div
      className={`${styles.scene} ${className ?? ""}`}
      role="group"
      aria-label="At my desk in Pune"
    >
      {/* Both load as the desk comes near, so the sun can switch at once. */}
      {[
        { src: day, theme: styles.day },
        { src: night, theme: styles.night },
      ].map(({ src, theme }) => (
        <Image
          key={src.src}
          src={src}
          alt=""
          sizes="(min-width: 64rem) 66vw, 112vw"
          className={`${styles.drawing} ${theme}`}
        />
      ))}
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
          See the night sky
        </span>
        <span className={`${styles.hint} hidden dark:block`} aria-hidden>
          See the sunrise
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
