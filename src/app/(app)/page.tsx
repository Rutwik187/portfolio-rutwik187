import { Activity } from "react"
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
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { Hello } from "@/features/portfolio/components/hello"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { Work } from "@/features/portfolio/components/work"
import { USER } from "@/features/portfolio/data/user"

export const metadata: Metadata = {
  verification: {
    other: { "msvalidate.01": "56268FAB76E18D3AAA4420DD4D60AA5B" },
    google: "uCnDqHNbLBUxvpthTZWC3bbBzwT3rkRVuOJXKHlekfc",
  },
  alternates: {
    canonical: "/",
    types: { "text/markdown": "/llms-full.txt" },
  },
}

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={getProfilePageJsonLd()} />
      <XRayController />
      <AgentChat catalog={getAgentCatalog()} />

      <div className="relative">
        {/* It starts under the header, so its source button moves down. */}
        <XRaySection id="hero" className="[--x-ray-top:var(--header-height)]">
          <ProfileHeader />
        </XRaySection>

        {/*
          React hydrates each part on its own, the first screen first. Suspense
          would do that too, but it sends a large part hidden and lets a script
          put it in place. Then a link to a section can come too early, and the
          page is almost empty without script.
        */}
        <Activity>
          <XRaySection id="work">
            <Work />
          </XRaySection>
        </Activity>
        <Activity>
          <XRaySection id="about">
            <Hello />
          </XRaySection>

          <XRaySection id="experience">
            <Experiences />
          </XRaySection>

          <XRaySection id="stack">
            <TechStack />
          </XRaySection>

          <XRaySection id="github">
            <GitHubContributions />
          </XRaySection>

          <XRaySection id="contact">
            <Contact />
          </XRaySection>
        </Activity>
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
    name: USER.displayName,
    description: USER.bio,
    isPartOf: { "@id": JSON_LD_ID.website },
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}
