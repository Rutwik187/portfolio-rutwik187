import { Markdown } from "@/components/markdown"
import { XRaySection } from "@/components/x-ray/x-ray-section"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { HelloTitle } from "@/features/portfolio/components/hello-title"
import { USER } from "@/features/portfolio/data/user"

import { AboutDoodles } from "./about-doodles"
import { HeroTerminal } from "./hero-terminal"

const ID = "about"

/**
 * About, on a page of its own paper: the greeting and the bio, doodles in
 * the margin, the shell beside them, and a year of commits across the foot.
 */
export function Hello() {
  return (
    <section
      id={ID}
      aria-labelledby={`${ID}-title`}
      className="border-y border-rule bg-paper-2 py-14 md:py-18 lg:py-24"
    >
      <div className="page-container grid gap-y-12 md:grid-cols-8 md:gap-x-(--gap-columns) lg:grid-cols-12">
        <div className="min-w-0 md:col-span-8 lg:col-span-6">
          <h2 id={`${ID}-title`} className="sr-only">
            About
          </h2>
          <HelloTitle />

          <div className="mt-8 max-w-[56ch] space-y-5 text-lg/relaxed text-ink-2 [&_a]:text-foreground [&_a]:underline [&_a]:decoration-rule-2 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand-2 [&_li]:list-none [&_ul]:space-y-5 [&_ul]:p-0">
            <Markdown>{USER.about}</Markdown>
          </div>

          <AboutDoodles className="mt-8" />
        </div>

        <div className="min-w-0 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:self-end">
          <HeroTerminal className="h-80 bg-card md:h-96" />
          <p className="mt-3 text-sm text-muted-foreground">
            Run <code className="font-mono text-foreground">help</code> to list
            the commands.
          </p>
        </div>

        <XRaySection
          id="github"
          className="min-w-0 md:col-span-8 lg:col-span-12"
        >
          <GitHubContributions />
        </XRaySection>
      </div>
    </section>
  )
}
