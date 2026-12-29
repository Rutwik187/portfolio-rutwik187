import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Service, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { SITE_INFO } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import { HIRING_INTRO, SERVICES } from "@/features/portfolio/data/hiring"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"
import { WORK } from "@/features/portfolio/data/work"

const title = "Freelance full-stack developer in Pune"
const description =
  "Hire Rutwik Shinde for web development, React Native apps or private AI search. See client projects, review his résumé or discuss a full-time role in Pune."
const image = `/og/simple?${new URLSearchParams({ title, description })}`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/hire" },
  openGraph: {
    title,
    description,
    url: "/hire",
    siteName: SITE_INFO.name,
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
}

const linkStyle =
  "inline-flex min-h-11 items-center gap-2 font-medium underline decoration-brand underline-offset-4 hover:decoration-current"

export default function HirePage() {
  const service: WithContext<Service> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    provider: { "@id": JSON_LD_ID.person },
    serviceType: SERVICES.map(({ name }) => name),
    url: absoluteUrl("/hire"),
    description,
  }
  return (
    <article className="page-container py-12 md:py-20">
      <JsonLdScript data={service} />
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Portfolio", href: "/" },
          { name: "Hire me", href: "/hire" },
        ])}
      />
      <div className="mx-auto max-w-4xl">
        <header className="mb-10">
          <Link
            className="font-mono text-sm text-muted-ink hover:underline"
            href="/"
          >
            {USER.displayName}
          </Link>
          <h1 className="mt-4 font-display text-4xl/tight font-bold tracking-tight text-balance md:text-6xl">
            {title}
            <span className="text-brand-strong">.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-pretty text-ink-2">
            {HIRING_INTRO}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6">
            <Link className={linkStyle} href="/#contact">
              Discuss a project or role{" "}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a className={linkStyle} href="/rutwik-shinde-resume.pdf">
              View résumé (PDF)
            </a>
          </div>
        </header>
        {SERVICES.map(({ name, description, projectId }) => {
          const project = WORK.find(({ id }) => id === projectId)
          if (!project) throw new Error(`Missing case study: ${projectId}`)
          return (
            <section
              key={projectId}
              className="grid gap-3 border-t border-rule py-8 md:grid-cols-3 md:gap-8"
            >
              <h2 className="font-display text-2xl font-semibold">{name}</h2>
              <div className="md:col-span-2">
                <p className="text-lg/relaxed text-ink-2">{description}</p>
                <Link href={`/work/${projectId}`} className={linkStyle}>
                  {project.title} case study{" "}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </section>
          )
        })}
        <section className="border-t border-rule pt-9">
          <h2 className="font-display text-3xl font-semibold">
            Hiring for your team?
          </h2>
          <p className="mt-4 max-w-2xl text-lg/relaxed text-ink-2">
            I lead 12 engineers as a {USER.jobs[0].title} at{" "}
            {USER.jobs[0].company}. Since {USER.buildingSince}, I’ve built
            software for {USER.clientCount} clients. Send me the role, the
            team’s priorities and what you’d like me to build.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <Link className={linkStyle} href="/#experience">
              Work experience
            </Link>
            <a className={linkStyle} href={SOCIAL.linkedin.href}>
              Connect on LinkedIn
            </a>
            <Link className={linkStyle} href="/#contact">
              Contact Rutwik
            </Link>
          </div>
        </section>
      </div>
    </article>
  )
}
