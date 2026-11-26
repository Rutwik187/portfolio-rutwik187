import dynamic from "next/dynamic"

import { SiteBottomNav } from "@/components/site-bottom-nav"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

const ScrollToTop = dynamic(() =>
  import("@/components/scroll-to-top").then((mod) => mod.ScrollToTop)
)

const HireDialog = dynamic(() =>
  import("@/features/portfolio/components/hire/hire-dialog").then(
    (mod) => mod.HireDialog
  )
)

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    // References:
    // - https://base-ui.com/react/overview/quick-start#portals
    // - https://base-ui.com/react/overview/quick-start#ios-26-safari
    <div className="group/layout relative isolate">
      <SiteHeader />
      <main className="max-w-screen overflow-x-clip">{children}</main>
      <SiteFooter />
      <SiteBottomNav />
      <ScrollToTop />
      <HireDialog />
    </div>
  )
}
