import { getGitHubContributions } from "@/features/portfolio/data/github-contributions"

import { DeferredGraph } from "./deferred-graph"

export function GitHubContributions() {
  // An unavailable activity feed should leave the profile link usable.
  const contributions = getGitHubContributions().catch(() => [])

  return <DeferredGraph contributions={contributions} />
}
