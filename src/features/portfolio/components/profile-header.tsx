import { AgentPrompt } from "@/components/agent/agent-prompt"
import { USER } from "@/features/portfolio/data/user"

import { AvailabilityStrip } from "./availability-strip"
import { EmailButton } from "./email-button"
import { HeroFieldCanvas } from "./hero-field/hero-field-canvas"
import { HeroFieldIndex } from "./hero-field/hero-field-index"
import { HireButton } from "./hire/hire-button"
import { ReviewLine } from "./review-line/review-line"

/**
 * The first screen: who Rutwik is and how to hire him, on a field of
 * particles. The particles are a messy request; a saffron seam, the
 * checkpoint, sweeps across them, and behind it they lock into a shipped
 * product. Right under the field, the proof: one real checkpoint from a
 * shipped AI product.
 *
 * The name is the h1 and the largest paint. The field is a canvas that loads
 * after the page and never moves the layout: its box is sized in CSS.
 *
 * Phones: the name, the role and the actions, then the field as a band
 * across the screen. Tablets: the name beside the role, the field as a wide
 * band below. Laptops and up: the identity on the left, the field filling
 * the right of the first screen, with the proof's first line peeking in.
 */
export function ProfileHeader() {
  return (
    <div>
      <section
        aria-labelledby="hero-title"
        className="relative isolate pb-4 md:pb-10 lg:pb-0"
      >
        <HeroFieldCanvas className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 mask-b-from-82% mask-b-to-100%" />

        <div className="page-container grid gap-y-5 pt-5 md:grid-cols-8 md:gap-x-(--gap-columns) md:gap-y-8 md:pt-10 lg:min-h-[min(calc(100svh-var(--header-height)-3.5rem),64rem)] lg:grid-cols-12 lg:gap-y-0 lg:pt-10 lg:pb-6 3xl:grid-cols-16 3xl:pt-16">
          {/* Identity. On laptops it is one column; below, it spreads out. */}
          <div className="grid gap-y-5 md:col-span-8 md:grid-cols-8 md:gap-x-(--gap-columns) lg:col-span-5 lg:flex lg:flex-col lg:gap-y-0 3xl:col-span-6">
            <div className="flex items-start justify-between gap-4 md:col-span-4 lg:items-end lg:justify-start lg:gap-6">
              <h1
                id="hero-title"
                className="type-marquee wrap-normal text-foreground"
              >
                <span className="block">{USER.firstName}</span>{" "}
                <span className="block">{USER.lastName}</span>
              </h1>
              <img
                className="mt-1 size-14 shrink-0 rounded-full object-cover outline-1 -outline-offset-1 outline-foreground/10 select-none lg:mb-2 lg:size-18"
                src={USER.avatar}
                alt=""
                width={72}
                height={72}
              />
            </div>

            <div className="flex flex-col gap-5 md:col-span-4 md:justify-end md:gap-6 lg:mt-7">
              <p className="max-w-[26ch] font-display text-title font-[560] tracking-[-0.01em] text-pretty text-muted-foreground lg:max-w-[28ch]">
                <span className="text-foreground">
                  Full stack AI developer in Pune.
                </span>{" "}
                I{" "}build AI agents, web apps and mobile apps.
              </p>

              <div className="flex flex-wrap gap-3">
                <HireButton
                  source="intro"
                  variant="brand"
                  size="pill"
                  className="h-12 px-6 text-base max-sm:flex-1"
                >
                  Hire me
                </HireButton>
                <EmailButton
                  variant="outline"
                  size="pill"
                  className="h-12 bg-background/80 px-6 text-base max-sm:flex-1"
                />
              </div>

              <AvailabilityStrip className="max-w-[46ch] max-md:hidden" />
            </div>

            <AgentPrompt className="mt-auto hidden pt-8 lg:block" />
          </div>

          <HeroFieldStage className="md:col-span-8 lg:col-span-7 3xl:col-span-10" />

          <AvailabilityStrip className="md:hidden" />
        </div>
      </section>

      <ReviewLine className="page-container mt-4 lg:mt-0" />
    </div>
  )
}

/**
 * The field's box: where the form is built, the seam that sweeps it, and
 * the index of what Rutwik builds. The canvas behind the hero draws into it.
 */
function HeroFieldStage({ className }: { className?: string }) {
  return (
    <div className={`flex min-w-0 flex-col gap-3 ${className ?? ""}`}>
      <div
        data-hero-field
        className="group/field relative -mx-(--gutter) h-[min(68vw,19rem)] md:mx-0 md:h-[clamp(18rem,40svh,24rem)] lg:h-auto lg:min-h-80 lg:flex-1"
        aria-hidden
      >
        <div
          data-hero-field-seam
          data-edge="middle"
          className="group/seam absolute inset-y-0 left-0 w-0 opacity-0 transition-opacity duration-700 will-change-transform group-data-ready/field:opacity-100"
        >
          <span className="absolute inset-y-7 -left-px w-[2px] bg-brand-2 mask-y-from-85% mask-y-to-100%" />
          <span className="absolute top-0 left-0 -translate-x-1/2 rounded-full border-[1.5px] border-ink bg-brand px-2.5 py-0.5 type-label whitespace-nowrap text-brand-foreground group-data-[edge=end]/seam:-translate-x-[calc(100%-1rem)] group-data-[edge=start]/seam:-translate-x-4">
            Checkpoint
          </span>
          <span className="absolute bottom-0 left-0 flex -translate-x-full items-center gap-1.5 pr-2.5 type-label whitespace-nowrap text-foreground transition-opacity group-data-[edge=start]/seam:opacity-0">
            <span className="text-brand-strong">←</span> Shipped
          </span>
          <span className="absolute bottom-0 left-0 flex items-center gap-1.5 pl-2.5 type-label whitespace-nowrap text-muted-foreground transition-opacity group-data-[edge=end]/seam:opacity-0">
            Request <span>→</span>
          </span>
        </div>
      </div>

      <HeroFieldIndex className="justify-start md:justify-end" />
    </div>
  )
}
