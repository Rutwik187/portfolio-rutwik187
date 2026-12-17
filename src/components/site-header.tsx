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
      <div className="page-container flex h-(--header-height) items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center gap-5">
          <Link href="/" aria-label="Rutwik Shinde, home" className="shrink-0">
            <RutwikLogo className="h-6 w-auto max-sm:h-5" />
          </Link>
          <PuneClock className="hidden border-l border-rule-2 pl-5 font-mono text-xs text-muted-foreground sm:block" />
        </div>
        <NavDesktop items={MAIN_NAV} />
        <div className="flex items-center justify-end gap-1 max-[360px]:gap-0 [&_svg]:size-4">
          <CommandMenu
            enabledHotkeys
            projects={WORK.map(({ id, title }) => ({ id, title }))}
          />
          <XRayToggle className="max-[380px]:hidden" />
          <ThemeToggle />
          <HireButton
            source="header"
            className="ml-2 h-10 gap-2 rounded-full px-4 text-sm max-sm:h-9 max-sm:px-3 max-sm:text-[0.8125rem]"
          >
            Let’s talk <ArrowUpRightIcon aria-hidden />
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
