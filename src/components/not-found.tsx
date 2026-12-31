import type { CSSProperties } from "react"
import Link from "next/link"
import { ArrowRightIcon, Gamepad2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Marigold } from "@/components/marigold"
import { RutwikLogo } from "@/components/rutwik-mark"

import styles from "./not-found.module.css"

const SNAKE_LENGTH = 13

/** Squares missing from the last digit, counted from its top left corner. */
const BITES = [
  { x: 3.37, y: -0.03 },
  { x: 4.37, y: -0.03 },
  { x: 4.37, y: 0.97 },
]

export function NotFound() {
  return (
    <main data-field="poster" className={styles.page}>
      <Link href="/" aria-label="Rutwik Shinde, home" className={styles.logo}>
        <RutwikLogo />
      </Link>

      <h1 aria-label="404" className={styles.number}>
        <span className={styles.digit}>
          <b>4</b>
        </span>
        <Marigold
          className={styles.flower}
          line="var(--paper)"
          petals={["var(--marigold)", "var(--cream)"]}
        />
        <span className={styles.digit}>
          <b>4</b>
          {BITES.map(({ x, y }) => (
            <span
              key={`${x}-${y}`}
              className={styles.bite}
              style={{
                left: `calc(var(--cell) * ${x})`,
                top: `calc(var(--cell) * ${y})`,
              }}
            />
          ))}
          <span className={styles.loop}>
            {Array.from({ length: SNAKE_LENGTH }, (_, i) => (
              <i key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </span>
        </span>
      </h1>

      <div className={styles.foot}>
        <p className={`type-poster ${styles.line}`}>
          This page got eaten by the snake.
        </p>
        <div className={styles.revenge}>
          <p>Want revenge?</p>
          <div className={styles.actions}>
            <Button
              size="lg"
              nativeButton={false}
              render={
                <Link href="/play">
                  <Gamepad2Icon />
                  Play Snake
                </Link>
              }
            />
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={
                <Link href="/">
                  Go home
                  <ArrowRightIcon />
                </Link>
              }
            />
          </div>
        </div>
      </div>
    </main>
  )
}
