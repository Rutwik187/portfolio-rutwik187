"use client"

import { useEffect, useRef, type ReactNode } from "react"

import { cn } from "@/lib/utils"

import styles from "./case-devices.module.css"

export function CaseCheckpoint({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const connector = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = connector.current
    const tag = label.current
    const article = root?.closest("article")
    const stage = article?.querySelector<HTMLElement>("[data-device-stage]")
    if (!root || !tag || !article || !stage) return

    const desktop = window.matchMedia("(min-width: 48rem)")
    function fit() {
      if (!root || !tag || !stage) return
      const origin = root.getBoundingClientRect()
      const source = tag.getBoundingClientRect()
      const target = stage.getBoundingClientRect()
      const startY = (source.top + source.bottom) / 2
      const startX = source.right - 2
      const endX = desktop.matches
        ? target.left + 1
        : Math.min(
            target.right - 13,
            Math.max(startX + 16, target.left + target.width * 0.76)
          )
      const endY = desktop.matches
        ? Math.max(target.top + 12, Math.min(startY, target.bottom - 12))
        : target.top + 1
      const drop = endY - startY
      const angle = Math.atan2(
        endX - target.left - target.width / 2,
        target.top + target.height / 2 - endY
      )

      root.style.setProperty(
        "--wire-left",
        `${Math.min(startX, endX) - origin.left}px`
      )
      root.style.setProperty("--wire-end", `${endX - origin.left}px`)
      root.style.setProperty("--wire-run", `${Math.max(0, endX - startX)}px`)
      root.style.setProperty("--wire-top", `${startY - origin.top}px`)
      root.style.setProperty(
        "--wire-drop-top",
        `${Math.min(startY, endY) - origin.top}px`
      )
      root.style.setProperty("--wire-drop", `${Math.abs(drop)}px`)
      root.style.setProperty("--wire-hinge", drop >= 0 ? "top" : "bottom")
      stage.style.setProperty("--checkpoint-angle", `${angle}rad`)
    }

    fit()
    const resize = new ResizeObserver(fit)
    for (const element of [article, root, tag, stage]) resize.observe(element)
    desktop.addEventListener("change", fit)
    return () => {
      resize.disconnect()
      desktop.removeEventListener("change", fit)
    }
  }, [])

  return (
    <div ref={connector} className={cn(styles.checkpoint, className)}>
      <i className={styles.wire} aria-hidden />
      <i className={styles.drop} aria-hidden />
      <div ref={label} className="relative min-w-0">
        {children}
      </div>
    </div>
  )
}
