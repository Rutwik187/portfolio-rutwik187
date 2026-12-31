import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import portrait from "@/assets/portrait/poster.webp"
import { ArrowRightIcon, ArrowUpRightIcon, FileTextIcon } from "lucide-react"
import type { Service, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { SITE_INFO } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Marigold } from "@/components/marigold"
import { HIRING_INTRO, SERVICES } from "@/features/portfolio/data/hiring"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"
import { WORK } from "@/features/portfolio/data/work"

import styles from "./hire.module.css"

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

/** The title again, broken where the poster sets a new line. */
const HEADLINE = ["Freelance", "full-stack", "developer", "in Pune"]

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
    <article>
      <JsonLdScript data={service} />
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Portfolio", href: "/" },
          { name: "Hire me", href: "/hire" },
        ])}
      />
      <section data-field="poster" className={styles.offer}>
        <h1 className="type-poster" aria-label={title}>
          {HEADLINE.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <div className={styles.pitch}>
          <p>{HIRING_INTRO}</p>
          <div className={styles.actions}>
            <Button
              size="pill"
              nativeButton={false}
              render={
                <Link href="/#contact">
                  Discuss a project or role <ArrowRightIcon />
                </Link>
              }
            />
            <Button
              size="pill"
              variant="outline"
              nativeButton={false}
              render={
                <a href="/rutwik-shinde-resume.pdf">
                  View résumé (PDF) <FileTextIcon />
                </a>
              }
            />
          </div>
        </div>
        <div className={styles.portrait}>
          <Image
            src={portrait}
            alt={`${USER.displayName}, smiling, in a dark suit and an open white shirt`}
            // On phones a little under the true width: nobody can see it at 3x,
            // and the file is a quarter of the size.
            sizes="(width < 48rem) 90vw, 62vw"
            loading="eager"
            fetchPriority="high"
          />
          <Marigold className={styles.pin} />
        </div>
      </section>

      {SERVICES.map(({ name, description, projectId }) => {
        const project = WORK.find(({ id }) => id === projectId)
        if (!project) throw new Error(`Missing case study: ${projectId}`)
        const shot =
          project.shots.find(({ src }) => src === project.cover?.src) ??
          project.shots[0]
        return (
          <section
            key={projectId}
            data-field={project.field}
            className={styles.service}
          >
            <h2 className="type-poster">
              <Link href={`/work/${projectId}`}>{name}</Link>
            </h2>
            <div className={styles.proof}>
              <p>{description}</p>
              <p className={styles.more}>
                <span aria-hidden>
                  <ArrowUpRightIcon />
                </span>
                {project.title} case study
              </p>
            </div>
            <div
              className={styles.screen}
              data-device={shot.device}
              aria-hidden
            >
              <Image
                src={shot.src}
                alt=""
                sizes={
                  shot.device === "phone"
                    ? "(width < 48rem) 45vw, 16vw"
                    : "(width < 48rem) 110vw, 48vw"
                }
              />
            </div>
          </section>
        )
      })}

      <section data-field="wine" className={styles.job}>
        <h2 className="type-poster">Hiring for your team?</h2>
        <div>
          <p>
            I lead 12 engineers as a {USER.jobs[0].title} at{" "}
            {USER.jobs[0].company}. Since {USER.buildingSince}, I’ve built
            software for {USER.clientCount} clients. Send me the role, the
            team’s priorities and what you’d like me to build.
          </p>
          <div className={styles.actions}>
            <Button
              size="pill"
              nativeButton={false}
              render={
                <Link href="/#contact">
                  Contact Rutwik <ArrowRightIcon />
                </Link>
              }
            />
            <Button
              size="pill"
              variant="outline"
              nativeButton={false}
              render={<Link href="/#experience">Work experience</Link>}
            />
            <Button
              size="pill"
              variant="outline"
              nativeButton={false}
              render={
                <a href={SOCIAL.linkedin.href}>
                  Connect on LinkedIn <ArrowUpRightIcon />
                </a>
              }
            />
          </div>
        </div>
      </section>
    </article>
  )
}
