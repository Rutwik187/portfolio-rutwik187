"use client"

import { useRef } from "react"
import dynamic from "next/dynamic"
import { useInView } from "motion/react"

import type { Activity } from "@/components/kit/contribution-graph"
import { SOCIAL } from "@/features/portfolio/data/social-links"

import { SectionHead } from "../section-head"
import styles from "./github.module.css"

function Profile() {
  return (
    <div className={`min-h-120 ${styles.head}`}>
      <div className="self-start">
        <SectionHead id="github-title" href="#github" title="GitHub activity" />
        <p className={styles.meta}>
          <a className={styles.profile} href={SOCIAL.github.href}>
            @{SOCIAL.github.handle}
          </a>
        </p>
      </div>
    </div>
  )
}

const Graph = dynamic(
  () => import("./graph").then((mod) => mod.GitHubContributionGraph),
  { loading: Profile }
)

export function DeferredGraph({
  contributions,
}: {
  contributions: Promise<Activity[]>
}) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { once: true, margin: "800px 0px" })
  return (
    <div id="github" ref={ref} className={styles.github}>
      {near ? <Graph contributions={contributions} /> : <Profile />}
    </div>
  )
}
