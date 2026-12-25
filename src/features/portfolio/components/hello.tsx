import Image from "next/image"
import portrait from "@/assets/rutwik.webp"

import { Markdown } from "@/components/markdown"
import { USER } from "@/features/portfolio/data/user"

import { AboutDoodles } from "./about-doodles"
import { SectionHead } from "./section-head"

const ID = "about"

export function Hello() {
  return (
    <section
      id={ID}
      aria-labelledby={`${ID}-title`}
      className="border-y border-rule bg-paper-2 py-12 md:py-16 lg:py-20"
    >
      <div className="page-container grid items-center gap-y-7 md:grid-cols-[38%_1fr] md:gap-x-[6%]">
        <div className="flex items-center justify-between md:col-start-2">
          <SectionHead id="about-title" href="#about" title="About me" />
          <Image
            src={portrait}
            alt={USER.displayName}
            sizes="72px"
            className="size-18 rotate-6 rounded-sm border-4 border-white object-cover shadow-md md:hidden"
          />
        </div>
        <figure className="relative row-span-2 row-start-1 mx-auto hidden w-3/4 max-w-76 -rotate-5 bg-white p-3 shadow-xl md:block">
          <div
            aria-hidden
            className="absolute -top-3 left-1/2 h-8 w-28 -translate-x-1/2 rotate-8 bg-brand/45"
          />
          <Image
            src={portrait}
            alt={USER.displayName}
            sizes="320px"
            className="aspect-square w-full object-cover"
          />
          <figcaption className="py-3 text-center font-handwritten text-xl text-neutral-800">
            Rutwik · Pune, India
          </figcaption>
        </figure>
        <div className="md:col-start-2">
          <div className="max-w-[60ch] space-y-5 text-base/relaxed text-ink-2 lg:text-lg/relaxed [&_a]:text-foreground [&_a]:underline [&_a]:decoration-rule-2 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand-2 [&_li]:list-none [&_ul]:space-y-5 [&_ul]:p-0">
            <Markdown>{USER.about}</Markdown>
          </div>

          <AboutDoodles className="mt-5 max-sm:hidden" />
        </div>
      </div>
    </section>
  )
}
