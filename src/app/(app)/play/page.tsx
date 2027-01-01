import type { Metadata } from "next"

import { Sun } from "@/components/daylight/sun"
import { SnakeGame } from "@/components/snake-game"
import styles from "@/components/snake-game.module.css"

const title = "Play Snake on a contribution graph"
const description =
  "Play Snake on a GitHub-style contribution graph. Steer with the arrow keys or WASD on desktop, or swipe on your phone."

const ogImage = `/og/simple?${new URLSearchParams({ title: "Snake.exe", description })}`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/play",
  },
  openGraph: {
    url: "/play",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
}

export default function PlayPage() {
  return (
    <section data-scene data-ground data-field="day" className={styles.game}>
      <h1 aria-label="Snake.exe" className={`type-display ${styles.title}`}>
        Snake
        <Sun className={styles.dot} />
        exe
      </h1>
      <SnakeGame />
      <div className={styles.intro}>
        <p>
          I built my first Snake game back in 2021. This one eats suns off a
          contribution graph instead of apples.
        </p>
        <p>
          Arrow keys or WASD to steer, Space to pause. On a phone, swipe or use
          the buttons.
        </p>
      </div>
    </section>
  )
}
