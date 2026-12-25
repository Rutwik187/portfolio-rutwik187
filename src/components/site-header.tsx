import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { MAIN_NAV } from "@/config/site"
import { NavDesktop } from "@/components/nav-desktop"
import { RutwikLogo } from "@/components/rutwik-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { HireButton } from "@/features/portfolio/components/hire/hire-button"
import { WORK } from "@/features/portfolio/data/work"

import { ScrollProgress } from "./scroll-progress"

const SiteMenu = dynamic(() => import("./site-menu"))

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 forced-colors:bg-[Canvas] noscript:bg-paper">
      <div className="page-container flex h-(--header-height) items-center justify-between max-[22rem]:px-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-5 sm:pr-6">
          <Link
            href="/#top"
            aria-label="Rutwik Shinde, home"
            className="flex h-11 shrink-0 items-center"
          >
            <RutwikLogo className="h-8 w-auto max-md:h-6.5" />
          </Link>
          <div
            id="agent-header-slot"
            className="max-w-64 min-w-0 flex-1 empty:hidden"
          />
        </div>
        <NavDesktop items={MAIN_NAV} />
        <div className="flex shrink-0 items-center justify-end gap-2 min-[23rem]:gap-4 md:gap-6 [&_svg]:size-4.5">
          <ThemeToggle />
          <HireButton
            source="header"
            variant="link"
            className="h-11 gap-1.5 px-0 text-[0.9375rem] font-medium tracking-tight decoration-brand underline-offset-4 max-md:text-sm"
          >
            Let’s talk
            <ArrowUpRightIcon className="text-brand-strong" aria-hidden />
          </HireButton>
          <SiteMenu
            items={MAIN_NAV}
            projects={WORK.map(({ id, title }) => ({ id, title }))}
          />
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}
