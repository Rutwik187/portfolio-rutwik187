import { Suspense } from "react"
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
        <XRaySection id="hero">
          <ProfileHeader />
        </XRaySection>

        {/* Let React hydrate the hero independently of the project gallery and lower sections. */}
        <Suspense>
          <XRaySection id="work">
            <Work />
          </XRaySection>
        </Suspense>
        <Suspense>
          <XRaySection id="experience">
            <Experiences />
          </XRaySection>

          <XRaySection id="github">
            <GitHubContributions />
          </XRaySection>

          <XRaySection id="stack">
            <TechStack />
          </XRaySection>

          <XRaySection
            className="[contain-intrinsic-size:auto_48rem] [content-visibility:auto]"
            id="about"
          >
            <Hello />
          </XRaySection>

          <XRaySection
            className="[contain-intrinsic-size:auto_56rem] [content-visibility:auto]"
            id="contact"
          >
            <Contact />
          </XRaySection>
        </Suspense>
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
