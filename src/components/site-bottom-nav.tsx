import dynamic from "next/dynamic"

import { MOBILE_NAV } from "@/config/site"
import { AgentNavButton } from "@/components/agent/agent-nav-button"
import { HireButton } from "@/features/portfolio/components/hire/hire-button"

const CommandMenu = dynamic(() => import("@/components/command-menu"))
const NavMobile = dynamic(() => import("@/components/nav-mobile"))

/**
 * The thumb dock, below 1024px: Ask, Search, Menu and Hire, in reach of a
 * thumb. Opaque, full width, and clear of the home indicator.
 */
export function SiteBottomNav() {
  return (
    <nav
      aria-label="Dock"
      className="fixed! inset-x-0 bottom-0 z-50 border-t border-rule bg-background pb-[env(safe-area-inset-bottom,0)] lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-xl grid-cols-4 items-center px-2 *:data-[slot=command-menu-trigger]:h-16 *:data-[slot=command-menu-trigger]:w-full *:data-[slot=command-menu-trigger]:justify-center *:data-[slot=command-menu-trigger]:rounded-none *:data-[slot=command-menu-trigger]:text-foreground *:data-[slot=command-menu-trigger]:active:scale-none">
        <AgentNavButton />
        <CommandMenu />
        <NavMobile items={MOBILE_NAV} />
        <HireButton
          source="dock"
          variant="brand"
          size="sm"
          className="mx-1 h-11 rounded-full border-[1.5px] border-ink text-[0.9375rem]"
        >
          Hire
        </HireButton>
      </div>
    </nav>
  )
}
