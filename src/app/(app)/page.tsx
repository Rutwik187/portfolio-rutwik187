import type { Metadata } from "next"
import type { ProfilePage, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import { getAgentCatalog } from "@/components/agent/agent-catalog"
import { AgentChat } from "@/components/agent/agent-chat"
import { XRayController } from "@/components/x-ray/x-ray-controller"
import { XRaySection } from "@/components/x-ray/x-ray-section"
import { Contact } from "@/features/portfolio/components/contact"
import { Experiences } from "@/features/portfolio/components/experiences"
import { Hello } from "@/features/portfolio/components/hello"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { Work } from "@/features/portfolio/components/work"
import { USER } from "@/features/portfolio/data/user"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={getProfilePageJsonLd()} />
      <XRayController />
      <AgentChat catalog={getAgentCatalog()} />

      <div className="relative isolate">
        <XRaySection id="hero">
          <ProfileHeader />
        </XRaySection>

        <div className="h-8 sm:h-10 md:h-14 3xl:h-20" aria-hidden />
        <XRaySection id="work">
          <Work />
        </XRaySection>

        <SectionGap />
        <XRaySection id="stack">
          <TechStack />
        </XRaySection>

        <SectionGap />
        <XRaySection id="experience">
          <Experiences />
        </XRaySection>

        <SectionGap />
        <XRaySection id="about">
          <Hello />
        </XRaySection>

        <SectionGap />
        <XRaySection id="contact">
          <Contact />
        </XRaySection>
      </div>
    </>
  )
}

function getProfilePageJsonLd(): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/"),
    dateCreated: new Date(USER.dateCreated).toISOString(),
    dateModified: new Date().toISOString(),
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}

/** The one space between sections, so every seam reads the same. */
function SectionGap() {
  return <div className="h-18 md:h-24 lg:h-28 3xl:h-32" aria-hidden />
}
