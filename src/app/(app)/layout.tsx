import dynamic from "next/dynamic"

import { Daylight } from "@/components/daylight/daylight"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ThemeCut } from "@/components/theme-cut"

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
      <SmoothScroll />
      <ThemeCut />
      <Daylight />
      <SiteHeader />
      <main className="relative isolate -mt-(--header-height) max-w-screen overflow-x-clip pt-(--header-height)">
        {children}
      </main>
      <SiteFooter />
      <ScrollToTop />
      <HireDialog />
    </div>
  )
}
