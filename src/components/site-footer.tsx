import Link from "next/link"
import { Gamepad2Icon } from "lucide-react"

import { TEMPLATE_CREDIT } from "@/config/site"
import { RutwikLogo } from "@/components/rutwik-mark"
import { USER } from "@/features/portfolio/data/user"

const BUILD_YEAR = new Date(
  process.env.BUILD_TIMESTAMP ?? Date.now()
).getFullYear()

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-rule pt-8 pb-[calc(4rem+env(safe-area-inset-bottom,0))] lg:mt-24 lg:pb-10">
      <div className="page-container flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <Link href="/#top" aria-label="Back to the top">
            <RutwikLogo />
          </Link>
          <p className="text-sm text-muted-foreground">
            © {BUILD_YEAR} {USER.displayName}
            <br />
            Built in Pune on cutting chai.
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground [&_a]:underline-offset-4 [&_a:hover]:underline"
        >
          <a href={TEMPLATE_CREDIT.url} target="_blank" rel="noopener">
            Template credit
          </a>
          <a href="/llms.txt" target="_blank">
            llms.txt
          </a>
          <Link
            href="/play"
            className="flex items-center gap-2 font-medium text-foreground"
          >
            <Gamepad2Icon className="size-5" aria-hidden /> Play snake
          </Link>
        </nav>
      </div>
    </footer>
  )
}
