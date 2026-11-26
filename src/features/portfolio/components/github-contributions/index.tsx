import { Suspense } from "react"

import { getGitHubContributions } from "@/features/portfolio/data/github-contributions"

import { GitHubContributionFallback, GitHubContributionGraph } from "./graph"

export function GitHubContributions() {
  const contributions = getGitHubContributions()

  return (
    <Suspense fallback={<GitHubContributionFallback />}>
      <GitHubContributionGraph contributions={contributions} />
    </Suspense>
  )
}
