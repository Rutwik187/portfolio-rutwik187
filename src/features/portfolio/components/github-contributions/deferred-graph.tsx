"use client"

import { useRef } from "react"
import dynamic from "next/dynamic"
import { useInView } from "motion/react"

import type { Activity } from "@/components/kit/contribution-graph"
import { SOCIAL } from "@/features/portfolio/data/social-links"

import { SectionHead } from "../section-head"
import styles from "./github.module.css"
import { SkylineHint, ViewSwitch, YearTable } from "./graph-parts"
import skyline from "./skyline.module.css"

/**
 * The finished section in outline. It takes the same room, so a jump to a later
 * section does not stop short when the graph arrives.
 */
function Outline() {
  return (
    <>
      <div className={styles.head}>
        <div>
          <SectionHead
            id="github-title"
            href="#github"
            title="GitHub activity"
            className="text-tile"
          />
          <p className={styles.meta}>
            <a className={styles.profile} href={SOCIAL.github.href}>
              @{SOCIAL.github.handle}
            </a>
            <span className="invisible" aria-hidden>
              00 Nov 0000 – 00 Nov 0000
            </span>
          </p>
        </div>
        <div className="invisible">
          <ViewSwitch view="3d" />
        </div>
      </div>
      <div className="invisible" aria-hidden>
        <div className={skyline.frame}>
          <div className={skyline.viewport}>
            <div className={skyline.landscape} />
          </div>
        </div>
        <div className={styles.day}>
          <div className={styles.step}>
            <button type="button" />
            <p />
            <button type="button" />
          </div>
          <SkylineHint />
        </div>
        <YearTable records={BLANK_YEAR} />
      </div>
    </>
  )
}

// About as wide as a real year, so that the cells wrap in the same places.
const BLANK_YEAR = [
  { label: "Contributions", value: "1,000" },
  { label: "Active days", value: "100" },
  { label: "Longest streak", value: "10", unit: "days" },
  { label: "Busiest day", value: "100", unit: "on 1 Nov" },
]

const Graph = dynamic(
  () => import("./graph").then((mod) => mod.GitHubContributionGraph),
  { loading: Outline }
)

export function DeferredGraph({
  contributions,
}: {
  contributions: Promise<Activity[]>
}) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { once: true, margin: "800px 0px" })
  return (
    <section
      id="github"
      ref={ref}
      aria-label="GitHub activity"
      data-scene
      data-ground
      data-field="day"
      className={styles.github}
    >
      {near ? <Graph contributions={contributions} /> : <Outline />}
    </section>
  )
}
