import { ArrowUpRightIcon, MapPinIcon } from "lucide-react"

import { AgentAskCard } from "@/components/agent/agent-ask-card"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import { EmailButton } from "./email-button"
import { BriefInline } from "./hire/brief-inline"
import { CurrentLocalTimeItem } from "./overview/current-local-time-item"

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="page-container grid gap-10 lg:grid-cols-2 lg:gap-24"
    >
      <div>
        <h2
          id="contact-title"
          className="font-display text-[clamp(3.25rem,5.6vw,5.5rem)] leading-[0.98] font-[730] tracking-[-0.065em]"
        >
          <span className="block reveal">Let’s work</span>{" "}
          <span className="block reveal">
            together<span className="text-brand">.</span>
          </span>
        </h2>
        <p className="mt-5 max-w-[40ch] text-lg text-pretty text-muted-foreground">
          I’m open to full-time roles, freelance projects and contracts.
        </p>
        <EmailButton
          variant="link"
          showAddress
          className="mt-5 h-auto max-w-full px-0 text-base font-medium wrap-anywhere whitespace-normal underline decoration-brand underline-offset-5 sm:text-lg"
        />
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <MapPinIcon className="size-4" />
            {USER.address}
          </span>
          <CurrentLocalTimeItem timeZone={USER.timeZone} />
        </div>
        <div className="mt-5 flex gap-5">
          {SOCIAL_LINKS.map(({ title, href }) => (
            <a
              className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {title}
              <ArrowUpRightIcon className="size-4" aria-hidden />
            </a>
          ))}
        </div>
        <div className="max-w-sm max-lg:hidden">
          <AgentAskCard />
        </div>
      </div>
      <div className="self-start rounded-3xl border border-rule bg-paper-2 p-5 sm:p-8">
        <BriefInline />
      </div>
    </section>
  )
}
