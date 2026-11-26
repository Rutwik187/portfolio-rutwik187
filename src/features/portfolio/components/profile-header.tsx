import { AgentAskBar } from "@/components/agent/agent-ask-bar"

import { AvailabilityStrip } from "./availability-strip"
import { EmailButton } from "./email-button"
import { HeroFieldCanvas } from "./hero-field/hero-field-canvas"
import { HeroFieldIndex } from "./hero-field/hero-field-index"
import { HeroName } from "./hero-name"
import { HireButton } from "./hire/hire-button"

/**
 * The first screen: who Rutwik is and how to hire him, on a field of
 * particles that assemble into web apps, mobile apps and AI agents.
 *
 * The name is the h1 and the largest paint: one flush block that fills its
 * column, under a short note in reviewer's ink. The photo sits with the
 * availability line. The field is a canvas that loads
 * after the page and never moves the layout: its box is sized in CSS. The
 * ask bar puts a question to the agent; it is part of the first screen at
 * every width.
 *
 * Phones: the name as a poster, the role and the actions, the ask bar, then the field
 * as a band, well above the dock.
 * Tablets: the name beside the role, the ask bar across, the field below.
 * Laptops and up: the identity on the left; on the right, the field with
 * the ask bar under it, like a command line for the thing being built.
 */
export function ProfileHeader() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip"
    >
      <HeroFieldCanvas className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 mask-b-from-80% mask-b-to-100%" />

      <div className="page-container grid gap-y-6 pt-7 sm:gap-y-7 sm:pt-12 md:grid-cols-8 md:gap-x-(--gap-columns) md:gap-y-8 md:pt-14 lg:min-h-[clamp(34rem,80svh,62rem)] lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)_auto] lg:gap-y-0 lg:pt-0 3xl:grid-cols-16">
        {/* Identity. On laptops it is one column; on tablets, two. */}
        <div className="grid gap-y-5 md:col-span-8 md:grid-cols-8 md:gap-x-(--gap-columns) lg:col-span-5 lg:row-span-2 lg:flex lg:flex-col lg:justify-center lg:gap-y-0 lg:py-12 3xl:col-span-7">
          <div className="@container md:col-span-4">
            <p
              aria-hidden
              className="mb-1 -ml-0.5 w-fit -rotate-3 ink text-[clamp(1.375rem,1.1rem+1vw,2rem)] leading-none lg:mb-2"
            >
              hi, I&rsquo;m
            </p>
            <HeroName />
          </div>

          <div className="flex flex-col gap-5 md:col-span-4 md:justify-end lg:mt-8 lg:gap-6">
            <p className="max-w-[24ch] font-display text-title font-[560] tracking-[-0.01em] text-pretty text-muted-foreground lg:max-w-[26ch]">
              <span className="text-foreground">
                Full stack AI developer in Pune.
              </span>{" "}
              I&nbsp;build AI agents, web apps and mobile apps.
            </p>

            <div className="flex flex-wrap gap-3">
              <HireButton
                source="intro"
                variant="brand"
                size="pill"
                className="sheen h-12 px-6 text-base max-sm:flex-1"
              >
                Hire me
              </HireButton>
              <EmailButton
                variant="outline"
                size="pill"
                className="h-12 bg-background/80 px-6 text-base max-sm:flex-1"
              />
            </div>

            <AvailabilityStrip />
          </div>
        </div>

        <AgentAskBar className="md:col-span-8 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:max-w-184 lg:pb-12 3xl:col-span-9 3xl:col-start-8" />

        <HeroFieldStage className="md:col-span-8 lg:col-span-7 lg:col-start-6 lg:row-start-1 3xl:col-span-9 3xl:col-start-8" />
      </div>
    </section>
  )
}

/**
 * The canvas draws into this box. The index marks the active form.
 */
function HeroFieldStage({ className }: { className?: string }) {
  return (
    <div className={`relative flex min-w-0 flex-col ${className ?? ""}`}>
      <div
        data-hero-field
        className="relative -mx-(--gutter) h-[clamp(13rem,59vw,19rem)] md:mx-0 md:h-[clamp(18rem,34svh,23rem)] lg:mt-12 lg:mb-6 lg:h-auto lg:min-h-72 lg:flex-1"
        aria-hidden
      >
        <span className="pointer-events-none absolute inset-x-0 inset-y-[-12%] -z-20 hero-aurora" />
      </div>

      <HeroFieldIndex className="max-md:hidden md:justify-end lg:absolute lg:top-4 lg:left-0 lg:justify-start" />
    </div>
  )
}
