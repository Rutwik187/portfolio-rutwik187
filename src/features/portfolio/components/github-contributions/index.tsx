import { Suspense } from "react"

import { getGitHubContributions } from "@/features/portfolio/data/github-contributions"

import { GitHubContributionFallback, GitHubContributionGraph } from "./graph"

export function GitHubContributions() {
  // An unavailable activity feed should leave the profile link usable.
  const contributions = getGitHubContributions().catch(() => [])

  return (
    <div id="github" className="scroll-mt-(--header-height)">
      <Suspense fallback={<GitHubContributionFallback />}>
        <GitHubContributionGraph contributions={contributions} />
      </Suspense>
    </div>
  )
}
