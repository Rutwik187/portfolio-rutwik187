import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { MAIN_NAV, MOBILE_NAV } from "@/config/site"
import { NavDesktop } from "@/components/nav-desktop"
import { PuneClock } from "@/components/pune-clock"
import { RutwikLogo } from "@/components/rutwik-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { XRayToggle } from "@/components/x-ray/x-ray-toggle"
import { HireButton } from "@/features/portfolio/components/hire/hire-button"
import { WORK } from "@/features/portfolio/data/work"

import { ScrollProgress } from "./scroll-progress"

const CommandMenu = dynamic(() => import("@/components/command-menu"))
const NavMobile = dynamic(() => import("@/components/nav-mobile"))

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background/95 backdrop-blur-md">
      <div className="page-container flex h-(--header-height) items-center justify-between max-[22rem]:px-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex min-w-0 items-center gap-1.5 max-lg:flex-1 min-[23rem]:gap-3 sm:gap-5 sm:pr-5">
          <Link
            href="/#top"
            aria-label="Rutwik Shinde, home"
            className="shrink-0"
          >
            <RutwikLogo className="h-8 w-auto max-sm:h-6.5" />
          </Link>
          <div
            id="agent-header-slot"
            className="peer min-w-0 empty:hidden sm:flex-1"
          />
          <PuneClock className="hidden border-l border-rule-2 pl-5 font-mono text-xs text-muted-foreground peer-not-empty:hidden sm:block" />
        </div>
        <NavDesktop items={MAIN_NAV} />
        <div className="flex shrink-0 items-center justify-end gap-1 max-[23rem]:gap-0 md:gap-2 [&_svg]:size-4.5">
          <CommandMenu
            enabledHotkeys
            projects={WORK.map(({ id, title }) => ({ id, title }))}
          />
          <XRayToggle className="max-md:hidden" />
          <ThemeToggle />
          <HireButton
            source="header"
            className="ml-2 h-11 gap-2.5 rounded-full px-5 text-[0.9375rem] hover:bg-brand hover:text-brand-foreground max-sm:h-9 max-sm:px-3 max-sm:text-[0.8125rem]"
          >
            Let’s talk{" "}
            <ArrowUpRightIcon className="max-[24rem]:hidden" aria-hidden />
          </HireButton>
          <div className="ml-1 lg:hidden">
            <NavMobile items={MOBILE_NAV} />
          </div>
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}
