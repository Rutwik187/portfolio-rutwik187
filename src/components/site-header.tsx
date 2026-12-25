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
import { EXPERIENCES } from "@/features/portfolio/data/experiences"
import { PROJECTS } from "@/features/portfolio/data/projects"
import { TECH_STACK } from "@/features/portfolio/data/tech-stack"
import { WORK } from "@/features/portfolio/data/work"

import { ScrollProgress } from "./scroll-progress"

const CommandMenu = dynamic(() => import("@/components/command-menu"))
const NavMobile = dynamic(() => import("@/components/nav-mobile"))

const chapterNotes: Record<string, string> = {
  "/#work": `${WORK.length} case studies · ${PROJECTS.length} more`,
  "/#experience": `${EXPERIENCES.length} companies`,
  "/#github": "Contribution history",
  "/#stack": `${TECH_STACK.length} tools · live terminal`,
  "/#about": "Life in Pune",
  "/#contact": "Roles and projects",
}

const mobileItems = MOBILE_NAV.map((item) => {
  const chapter = MAIN_NAV.findIndex(({ href }) => href === item.href)
  return chapter < 0
    ? item
    : {
        ...item,
        chapter: String(chapter + 1).padStart(2, "0"),
        note: chapterNotes[item.href],
      }
})

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background/95 backdrop-blur-md">
      <div className="page-container flex h-(--header-height) items-center justify-between max-[22rem]:px-3 min-[72rem]:grid min-[72rem]:grid-cols-[1fr_auto_minmax(17rem,0.8fr)]">
        <div className="flex min-w-0 items-center gap-1.5 max-[72rem]:flex-1 min-[23rem]:gap-3 sm:pr-3 md:gap-5 md:pr-5">
          <Link
            href="/#top"
            aria-label="Rutwik Shinde, home"
            className="shrink-0"
          >
            <RutwikLogo className="h-8 w-auto max-md:h-6.5" />
          </Link>
          <div
            id="agent-header-slot"
            className="peer min-w-0 flex-1 empty:hidden"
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
            className="ml-2 h-11 gap-2.5 rounded-full px-5 text-[0.9375rem] hover:bg-brand hover:text-brand-foreground max-md:h-9 max-md:px-3 max-md:text-[0.8125rem]"
          >
            Let’s talk{" "}
            <ArrowUpRightIcon className="max-[24rem]:hidden" aria-hidden />
          </HireButton>
          <div className="ml-1 min-[72rem]:hidden">
            <NavMobile items={mobileItems} />
          </div>
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}
