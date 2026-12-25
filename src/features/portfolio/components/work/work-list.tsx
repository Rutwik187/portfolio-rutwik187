"use client"

import { useState } from "react"
import { useAtom } from "jotai"
import { LayoutGridIcon, ListIcon } from "lucide-react"

import type { Work } from "../../types/work"
import { SectionHead } from "../section-head"
import { workFilterAtom } from "./work-state"
import styles from "./work.module.css"

const filters = ["All", "Web", "AI", "Mobile"] as const

export function WorkList({
  projects,
}: {
  projects: { kind: Work["kind"]; card: React.ReactNode }[]
}) {
  const [filter, setFilter] = useAtom(workFilterAtom)
  const [list, setList] = useState(false)
  const visible = projects.filter((p) => filter === "All" || p.kind === filter)
  return (
    <>
      <div className={styles.bar}>
        <SectionHead id="work-title" href="#work" title="Selected work" />
        <div className={styles.controls}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((kind) => (
              <button
                key={kind}
                type="button"
                aria-pressed={filter === kind}
                onClick={() => setFilter(kind)}
              >
                {kind}
                <span aria-hidden>
                  {kind === "All"
                    ? projects.length
                    : projects.filter((project) => project.kind === kind)
                        .length}
                </span>
              </button>
            ))}
          </div>
          <div className={styles.view} role="group" aria-label="Project layout">
            <button
              type="button"
              onClick={() => setList(false)}
              aria-pressed={!list}
              aria-label="Grid view"
            >
              <LayoutGridIcon />
            </button>
            <button
              type="button"
              onClick={() => setList(true)}
              aria-pressed={list}
              aria-label="List view"
            >
              <ListIcon />
            </button>
          </div>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        {visible.length} projects
      </span>
      <div
        data-editorial={(filter === "All" && !list) || undefined}
        className={list ? styles.list : styles.grid}
      >
        {visible.map((project) => project.card)}
      </div>
    </>
  )
}
