import dynamic from "next/dynamic"
import Link from "next/link"

import { MAIN_NAV } from "@/config/site"
import { Separator } from "@/components/ui/separator"
import { NavDesktop } from "@/components/nav-desktop"
import { PuneClock } from "@/components/pune-clock"
import { RutwikLogo } from "@/components/rutwik-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { XRayToggle } from "@/components/x-ray/x-ray-toggle"
import { HireButton } from "@/features/portfolio/components/hire/hire-button"

import { ScrollProgress } from "./scroll-progress"

const CommandMenu = dynamic(() => import("@/components/command-menu"))

/**
 * A compact, opaque bar. From 1024px it holds the section links, search,
 * X-ray, theme and "Hire me". Below that it keeps the mark, X-ray and theme;
 * the links, search, the agent and "Hire" move to the thumb dock.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background">
      <div className="page-container flex h-(--header-height) items-center gap-2 lg:gap-6">
        <Link href="/" aria-label="~/rutwik, home" className="shrink-0">
          <RutwikLogo />
        </Link>
        <PuneClock className="type-label text-muted-foreground max-lg:hidden" />

        <div className="flex-1" />

        <NavDesktop items={MAIN_NAV} />

        <div className="flex items-center gap-1 max-lg:*:data-[slot=command-menu-trigger]:hidden">
          <Separator
            orientation="vertical"
            className="mr-2 max-lg:hidden data-vertical:h-5 data-vertical:self-center"
          />
          <CommandMenu enabledHotkeys />
          <XRayToggle />
          <ThemeToggle />
          <HireButton
            source="header"
            size="sm"
            variant="brand"
            className="ml-2 h-9 rounded-full px-4 max-lg:hidden"
          >
            Hire me
          </HireButton>
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}
