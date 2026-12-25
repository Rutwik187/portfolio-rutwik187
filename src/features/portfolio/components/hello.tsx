import Image from "next/image"
import portrait from "@/assets/rutwik.webp"

import { Markdown } from "@/components/markdown"
import { XRaySection } from "@/components/x-ray/x-ray-section"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { USER } from "@/features/portfolio/data/user"

import { AboutDoodles } from "./about-doodles"
import { HeroTerminal } from "./hero-terminal"
import { SectionHead } from "./section-head"

const ID = "about"

export function Hello() {
  return (
    <section
      id={ID}
      aria-labelledby={`${ID}-title`}
      className="border-y border-rule bg-paper-2 py-12 md:py-16 lg:py-20"
    >
      <div className="page-container grid items-center gap-y-10 md:grid-cols-8 md:gap-x-(--gap-columns) lg:grid-cols-12">
        <div className="min-w-0 md:col-span-8 lg:col-span-6">
          <div className="flex items-center gap-6">
            <SectionHead id="about-title" href="#about" title="About me" />
            <Image
              src={portrait}
              alt={USER.displayName}
              sizes="80px"
              className="size-16 rotate-6 rounded-md border-4 border-white object-cover shadow-md motion-safe:transition-transform motion-safe:hover:scale-110 motion-safe:hover:rotate-0 sm:size-20"
            />
          </div>
          <div className="mt-6 max-w-[60ch] space-y-5 text-base/relaxed text-ink-2 lg:text-[1.0625rem]/relaxed [&_a]:text-foreground [&_a]:underline [&_a]:decoration-rule-2 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand-2 [&_li]:list-none [&_ul]:space-y-5 [&_ul]:p-0">
            <Markdown>{USER.about}</Markdown>
          </div>

          <AboutDoodles className="mt-5 max-sm:hidden" />
        </div>

        <div className="min-w-0 md:col-span-8 lg:col-span-6">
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
