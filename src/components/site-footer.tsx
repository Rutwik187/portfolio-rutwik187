import Link from "next/link"

import { TEMPLATE_CREDIT } from "@/config/site"
import { RutwikMark } from "@/components/rutwik-mark"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

const KONAMI_HINT = ["↑", "↑", "↓", "↓", "←", "→", "←", "→", "B", "A"]

/** Stamped by `next.config.ts`, so the year only moves when the site is rebuilt. */
const BUILD_YEAR = new Date(
  process.env.BUILD_TIMESTAMP ?? Date.now()
).getFullYear()

const LINK =
  "underline decoration-rule-2 underline-offset-4 hover:decoration-brand-2"

/** The colophon. A plain rule above it; no seam, nothing to check here. */
export function SiteFooter() {
  return (
    <footer className="mt-24 max-w-screen overflow-x-clip border-t border-rule pb-[calc(5rem+env(safe-area-inset-bottom,0))] lg:mt-36 lg:pb-14">
      <div className="page-container grid gap-y-8 pt-12 md:grid-cols-8 md:gap-x-(--gap-columns) lg:grid-cols-12 lg:pt-16">
        <div className="flex items-start gap-3 md:col-span-8 lg:col-span-5">
          <RutwikMark className="size-8 shrink-0" />
          <div>
            <p className="type-display text-title">{USER.displayName}</p>
            <p className="mt-1 max-w-[44ch] text-[0.9375rem] text-pretty text-muted-foreground">
              Designed and built in Pune, on cutting chai. © {BUILD_YEAR}.
              Started from{" "}
              <a
                className={`text-foreground ${LINK}`}
                href={TEMPLATE_CREDIT.url}
                target="_blank"
                rel="noopener"
              >
                {TEMPLATE_CREDIT.name}
              </a>{" "}
              (MIT).
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="md:col-span-8 lg:col-span-7">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[0.9375rem] lg:justify-end">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  className={LINK}
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                >
                  {link.title}
                </a>
              </li>
            ))}
            <li>
              <Link className={LINK} href="/play">
                Snake
              </Link>
            </li>
            <li>
              <a className={LINK} href="/llms.txt" target="_blank">
                <span className="text-muted-foreground">For agents: </span>
                /llms.txt
              </a>
            </li>
          </ul>
        </nav>

        <p
          className="flex flex-wrap items-center gap-1 border-t border-rule pt-6 type-label text-muted-foreground md:col-span-8 lg:col-span-12"
          title="Try it on a keyboard"
          aria-label="Hint: type the Konami code"
        >
          <span className="mr-1">psst</span>
          {KONAMI_HINT.map((key, index) => (
            <kbd
              key={index}
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-rule-2 px-1 text-xs/none"
            >
              {key}
            </kbd>
          ))}
        </p>
      </div>
    </footer>
  )
}
