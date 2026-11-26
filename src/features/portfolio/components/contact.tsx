import { addQueryParams } from "@/utils/url"

import { UTM_PARAMS } from "@/config/site"
import { AgentAskCard } from "@/components/agent/agent-ask-card"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import { EmailButton } from "./email-button"
import { BriefInline } from "./hire/brief-inline"
import { CurrentLocalTimeItem } from "./overview/current-local-time-item"

const ID = "contact"

/**
 * The close. The request side is the brief, written on ruled paper; the seam
 * under it is the one step between the visitor and Rutwik's inbox. Beside it:
 * the address, the local time in Pune, and the agent for questions first.
 */
export function Contact() {
  return (
    <section id={ID} aria-labelledby={`${ID}-title`} className="page-container">
      <header className="mb-10 grid gap-y-4 md:grid-cols-8 md:gap-x-(--gap-columns) lg:mb-14 lg:grid-cols-12">
        <h2
          id={`${ID}-title`}
          className="type-display text-display text-balance md:col-span-8 lg:col-span-9"
        >
          <a
            href={`#${ID}`}
            className="underline-offset-[0.12em] hover:underline"
          >
            Have a product to build, or a role to fill?
          </a>
        </h2>
        <p className="max-w-[48ch] text-lead text-pretty text-muted-foreground md:col-span-6 lg:col-span-6">
          I’m open to freelance projects, contracts and full-time work. A few
          lines about what you need are enough to start.
        </p>
      </header>

      <div className="grid gap-y-12 md:grid-cols-8 md:gap-x-(--gap-columns) lg:grid-cols-12">
        <div className="-mx-(--gutter) border-y border-rule bg-paper-2 px-(--gutter) py-6 sm:mx-0 sm:rounded-[6px] sm:border sm:px-6 md:col-span-8 md:p-8 lg:col-span-7">
          <h3 className="mb-5 type-display text-title">
            Start a project brief
          </h3>
          <BriefInline />
        </div>

        <div className="md:col-span-8 lg:col-span-4 lg:col-start-9 lg:self-end">
          <dl className="text-[0.9375rem]">
            <ContactRow term="Email">
              <EmailButton
                variant="link"
                showAddress
                className="h-auto max-w-full px-0 text-[0.9375rem] font-normal wrap-anywhere whitespace-normal underline decoration-rule-2 underline-offset-4 hover:decoration-brand-2"
              />
            </ContactRow>
            <ContactRow term="Based in">{USER.address}</ContactRow>
            <ContactRow term="Local time">
              <CurrentLocalTimeItem timeZone={USER.timeZone} />
            </ContactRow>
            <ContactRow term="Elsewhere">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.name}>
                    <a
                      href={addQueryParams(item.href, UTM_PARAMS)}
                      target="_blank"
                      rel="noopener"
                      className="underline decoration-rule-2 underline-offset-4 hover:decoration-brand-2"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </ContactRow>
          </dl>
          <AgentAskCard />
        </div>
      </div>
    </section>
  )
}

function ContactRow({
  term,
  children,
}: {
  term: string
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-x-4 border-t border-rule py-3.5 last:border-b sm:grid-cols-[6.5rem_minmax(0,1fr)]">
      <dt className="type-label text-muted-foreground">{term}</dt>
      <dd className="min-w-0 wrap-break-word">{children}</dd>
    </div>
  )
}
