import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon, FileTextIcon } from "lucide-react"
import type { Service, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { SITE_INFO } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { SunPortrait } from "@/features/portfolio/components/sun-portrait"
import { HIRING_INTRO, SERVICES } from "@/features/portfolio/data/hiring"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"
import { WORK } from "@/features/portfolio/data/work"

import styles from "./hire.module.css"

const title = "Freelance full-stack developer in Pune"
const description =
  "Hire Rutwik Shinde for web development, React Native apps or private AI search. See client projects, review his résumé or discuss a full-time role in Pune."
const image = `/og/simple?${new URLSearchParams({ title, description, portrait: "1" })}`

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
      <section data-scene data-ground data-field="day">
        <div className={styles.offer}>
          <div>
            <h1 className="type-display">
              Freelance <span className="whitespace-nowrap">full-stack</span>{" "}
              developer in Pune
            </h1>
            <p className={styles.pitch}>{HIRING_INTRO}</p>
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
          <SunPortrait
            className={styles.portrait}
            sizes="(width < 64rem) 110vw, 50vw"
            isFirst
          />
        </div>
      </section>

      <div data-ground data-field="day">
        <section className={`rail ${styles.services}`}>
          <h2 className="rail-title">What I do</h2>
          <ul>
            {SERVICES.map(({ name, description, projectId }) => {
              const project = WORK.find(({ id }) => id === projectId)
              if (!project) throw new Error(`Missing case study: ${projectId}`)
              const shot =
                project.shots.find(({ src }) => src === project.cover?.src) ??
                project.shots[0]
              return (
                <li key={projectId} className={styles.service}>
                  <div>
                    <h3 className="type-name">
                      <Link href={`/work/${projectId}`}>{name}</Link>
                    </h3>
                    <p>{description}</p>
                    <p className={styles.more}>
                      {project.title} case study
                      <ArrowRightIcon aria-hidden />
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
                          ? "(width < 48rem) 40vw, 14vw"
                          : "(width < 48rem) 92vw, 32vw"
                      }
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section className={`rail ${styles.job}`}>
          <h2 className="rail-title">Hiring for your team?</h2>
          <div>
            <p className={styles.pitch}>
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
      </div>
    </article>
  )
}
