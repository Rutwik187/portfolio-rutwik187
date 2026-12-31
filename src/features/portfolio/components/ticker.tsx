import { PauseIcon, PlayIcon } from "lucide-react"

import { MarigoldDot } from "@/components/marigold"

import { USER } from "../data/user"
import styles from "./ticker.module.css"

const FACTS = [
  `${USER.clientCount} clients since ${USER.buildingSince}`,
  "Leading 12 engineers at GlobalBees",
  "AI research published by Springer",
  "Won a national hackathon with 500+ teams",
  "Open to freelance and full-time work",
  "Based in Pune, India",
]

/** One running line of facts. The checkbox pauses it without any script. */
export function Ticker() {
  return (
    <div data-field="band" className={styles.band}>
      <div className={styles.window}>
        <Facts />
        <Facts copy />
      </div>
      <label className={styles.pause}>
        <input type="checkbox" className="sr-only" />
        <span className="sr-only">Pause the moving text</span>
        <PauseIcon aria-hidden />
        <PlayIcon aria-hidden />
      </label>
    </div>
  )
}

function Facts({ copy }: { copy?: boolean }) {
  return (
    <ul className={styles.facts} aria-hidden={copy}>
      {FACTS.map((fact) => (
        <li key={fact}>
          {fact}
          <MarigoldDot />
        </li>
      ))}
    </ul>
  )
}
