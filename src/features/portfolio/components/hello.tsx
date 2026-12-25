import { Markdown } from "@/components/markdown"
import { USER } from "@/features/portfolio/data/user"

import { AboutDoodles } from "./about-doodles"
import { PortraitStack } from "./portrait-stack"
import { SectionHead } from "./section-head"

const ID = "about"

export function Hello() {
  return (
    <section
      id={ID}
      aria-labelledby={`${ID}-title`}
      className="border-y border-rule bg-paper-2/40 py-12 md:py-16 lg:py-20"
    >
      <div className="page-container grid items-center gap-y-7 md:grid-cols-[38%_1fr] md:gap-x-[6%]">
        <SectionHead
          id="about-title"
          href="#about"
          title="About me"
          className="md:col-start-2 md:self-end"
        />
        <PortraitStack />
        <div className="md:col-start-2 md:self-start">
          <div className="max-w-[60ch] space-y-5 text-base/relaxed text-ink-2 lg:text-lg/relaxed [&_a]:text-foreground [&_a]:underline [&_a]:decoration-rule-2 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand-2 [&_li]:list-none [&_ul]:space-y-5 [&_ul]:p-0">
            <Markdown>{USER.about}</Markdown>
          </div>

          <AboutDoodles className="mt-5 max-sm:hidden" />
        </div>
      </div>
    </section>
  )
}
