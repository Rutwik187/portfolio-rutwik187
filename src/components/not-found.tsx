import Link from "next/link"
import { ArrowRightIcon, Gamepad2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SunOrMoon } from "@/components/daylight/sun"
import { RutwikLogo } from "@/components/rutwik-mark"

import styles from "./not-found.module.css"

/** 404, and the sun is the zero. It goes down behind the line of the page. */
export function NotFound() {
  return (
    <main data-field="day" className={styles.page}>
      <Link href="/" aria-label="Rutwik Shinde, home" className={styles.logo}>
        <RutwikLogo />
      </Link>

      <h1 aria-label="404" className={`type-display ${styles.number}`}>
        <span>4</span>
        <span className={styles.sky}>
          <SunOrMoon className={styles.sun} />
        </span>
        <span>4</span>
      </h1>

      <div className={styles.foot}>
        <p className="type-display text-tile">The sun has set on this page.</p>
        <div className={styles.actions}>
          <Button
            size="pill"
            nativeButton={false}
            render={
              <Link href="/">
                Go home
                <ArrowRightIcon />
              </Link>
            }
          />
          <Button
            size="pill"
            variant="outline"
            nativeButton={false}
            render={
              <Link href="/play">
                <Gamepad2Icon />
                Play Snake
              </Link>
            }
          />
        </div>
      </div>
    </main>
  )
}
