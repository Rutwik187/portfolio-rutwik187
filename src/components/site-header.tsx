import dynamic from "next/dynamic"
import Link from "next/link"

import { MAIN_NAV } from "@/config/site"
import { NavDesktop } from "@/components/nav-desktop"
import { RutwikLogo } from "@/components/rutwik-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { HireButton } from "@/features/portfolio/components/hire/hire-button"
import { WORK } from "@/features/portfolio/data/work"

import { HeaderShell } from "./header-shell"

const SiteMenu = dynamic(() => import("./site-menu"))

export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="flex h-(--header-height) w-full items-center justify-between px-(--gutter) max-[22rem]:px-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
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
        <div className="flex shrink-0 items-center justify-end gap-1.5 min-[23rem]:gap-3 md:gap-4 [&_svg]:size-4.5">
          <ThemeToggle />
          <HireButton
            source="header"
            className="h-10 rounded-full bg-ink px-4.5 text-[0.9375rem] font-bold text-paper hover:bg-ink/85 max-md:h-9 max-md:px-3.5 max-md:text-sm"
          >
            Let’s talk
          </HireButton>
          <SiteMenu
            items={MAIN_NAV}
            projects={WORK.map(({ id, title }) => ({ id, title }))}
          />
        </div>
      </div>
    </HeaderShell>
  )
}
