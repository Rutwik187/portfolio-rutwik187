"use client"

import { useRef, useState, type ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import type { Work } from "../../types/work"
import styles from "./case-page.module.css"

/** The strip of screens, with buttons for people who scroll with a wheel. */
export function CaseScreens({
  field,
  children,
}: {
  field: Work["field"]
  children: ReactNode
}) {
  const strip = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState<"start" | "end" | null>("start")

  function go(direction: 1 | -1) {
    const el = strip.current
    el?.scrollBy({ left: direction * el.clientWidth * 0.7 })
  }

  function findEdge() {
    const el = strip.current
    if (!el) return
    const left = el.scrollWidth - el.clientWidth - el.scrollLeft
    setEdge(el.scrollLeft < 4 ? "start" : left < 4 ? "end" : null)
  }

  return (
    <section
      data-field={field}
      aria-labelledby="screens-title"
      className={styles.screens}
    >
      <div className={styles.head}>
        <h2 id="screens-title" className="type-poster">
          The screens
        </h2>
        <div className={styles.arrows}>
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Earlier screens"
            disabled={edge === "start"}
            focusableWhenDisabled
            onClick={() => go(-1)}
          >
            <ArrowLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Later screens"
            disabled={edge === "end"}
            focusableWhenDisabled
            onClick={() => go(1)}
          >
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
      <div
        ref={strip}
        role="region"
        aria-labelledby="screens-title"
        tabIndex={0}
        onScroll={findEdge}
        className={styles.strip}
      >
        {children}
      </div>
    </section>
  )
}
