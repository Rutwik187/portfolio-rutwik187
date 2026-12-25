import type { Metadata } from "next"
import type { ProfilePage, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import { getAgentCatalog } from "@/components/agent/agent-catalog"
import { AgentChat } from "@/components/agent/agent-chat"
import sky from "@/components/sky/sky.module.css"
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

      <div className="relative">
        <XRaySection id="hero">
          <ProfileHeader />
        </XRaySection>

        <XRaySection id="work">
          <Work />
        </XRaySection>

        <XRaySection id="experience" className="py-16 md:py-24">
          <Experiences />
        </XRaySection>

        <XRaySection
          id="github"
          className="rounded-none border-y border-rule bg-paper-2/40 py-12 md:py-18"
        >
          <div className="page-container">
            <GitHubContributions />
          </div>
        </XRaySection>

        <XRaySection id="stack" className={`${sky.flight} py-16 md:py-24`}>
          <TechStack />
        </XRaySection>

        <XRaySection id="about">
          <Hello />
        </XRaySection>

        <XRaySection id="contact" className="pt-16 md:pt-24">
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
    dateModified: process.env.BUILD_TIMESTAMP,
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}
