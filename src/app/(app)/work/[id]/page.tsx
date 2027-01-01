import type { CSSProperties } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"
import type { CreativeWork, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { SITE_INFO } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sun } from "@/components/daylight/sun"
import { CaseArt } from "@/features/portfolio/components/work/case-art"
import styles from "@/features/portfolio/components/work/case-page.module.css"
import { CaseProcess } from "@/features/portfolio/components/work/case-process"
import { CaseScreens } from "@/features/portfolio/components/work/case-screens"
import { CaseVignette } from "@/features/portfolio/components/work/case-vignette"
import { WORK } from "@/features/portfolio/data/work"

export const dynamicParams = false

export function generateStaticParams() {
  return WORK.map(({ id }) => ({ id }))
}

async function project({ params }: PageProps<"/work/[id]">) {
  const { id } = await params
  return WORK.find((work) => work.id === id) ?? notFound()
}

export async function generateMetadata(
  props: PageProps<"/work/[id]">
): Promise<Metadata> {
  const { id, title, summary, stack } = await project(props)
  const url = `/work/${id}`
  const description = `${summary}. A case study by ${SITE_INFO.name} using ${stack.slice(0, 3).join(", ")}.`
  const image = `/og/simple?${new URLSearchParams({ title, description: summary })}`
  return {
    title: `${title} case study`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: SITE_INFO.name,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", images: [image] },
  }
}

/** A rough length of a name in em, so the stylesheet can fill a line with it. */
function lengthOf(text: string) {
  const sum = [...text].reduce((total, letter) => {
    if (/[iltfrjI ]/.test(letter)) return total + 0.3
    if (/[mwMWQ]/.test(letter)) return total + 0.8
    return total + (/[A-Z]/.test(letter) ? 0.65 : 0.56)
  }, 0)
  return Number((sum * 1.05).toFixed(2))
}

function titleSize(title: string) {
  return {
    "--length": lengthOf(title),
    "--word": Math.max(...title.split(" ").map(lengthOf)),
  } as CSSProperties
}

export default async function ProjectPage(props: PageProps<"/work/[id]">) {
  const work = await project(props)
  const next = WORK[(WORK.indexOf(work) + 1) % WORK.length]
  const path = `/work/${work.id}`
  const shot =
    work.shots.find((item) => item.src === work.cover?.src) ?? work.shots[0]
  const data: WithContext<CreativeWork> = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: work.title,
    description: work.description,
    author: { "@id": JSON_LD_ID.person },
    isPartOf: { "@id": JSON_LD_ID.website },
    url: absoluteUrl(path),
    image: absoluteUrl(shot.src.src),
    keywords: work.stack,
  }
  return (
    <article>
      <JsonLdScript data={data} />
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Portfolio", href: "/" },
          { name: work.title, href: path },
        ])}
      />

      <section data-scene data-ground data-field="day" className={styles.top}>
        <div className="page-container">
          <div className={styles.bar}>
            <Link href={`/#case-${work.id}`} className={styles.back}>
              <ArrowLeftIcon aria-hidden />
              Selected work
            </Link>
            <p>
              {work.kind} · {work.year}
              {work.role && ` · ${work.role}`}
            </p>
          </div>
          <h1
            className={`type-display ${styles.title}`}
            style={titleSize(work.title)}
          >
            {work.title}
          </h1>
          <div className={styles.lead}>
            <p className={styles.summary}>{work.summary}</p>
            <ProjectLinks work={work} />
          </div>
          <CaseArt work={work} />
        </div>
      </section>

      <div data-ground data-field="day">
        <div className={styles.story}>
          <section className="rail">
            <h2 className="rail-title">What I built</h2>
            <p className={styles.summary}>{work.description}</p>
          </section>
          <section className="rail">
            <h2 className="rail-title">{work.checkpoint.label}</h2>
            <div className={styles.body}>
              <p>{work.highlights[work.checkpoint.highlight]}</p>
              <CaseVignette data={work.vignette} className={styles.proof} />
            </div>
          </section>
          <section className="rail">
            <h2 className="rail-title">Implementation details</h2>
            <ul className={`${styles.body} ${styles.details}`}>
              {work.highlights.map(
                (text, i) =>
                  i !== work.checkpoint.highlight && <li key={text}>{text}</li>
              )}
            </ul>
          </section>
          {work.process && (
            <section className="rail">
              <h2 className={`rail-title ${styles.wide}`}>
                {work.process.title}
              </h2>
              <CaseProcess process={work.process} className={styles.wide} />
            </section>
          )}
        </div>

        <CaseScreens>
          {work.shots.map(({ src, alt, caption, device }) => (
            <figure
              key={src.src}
              data-device={device}
              style={{ "--ratio": src.width / src.height } as CSSProperties}
            >
              <Image
                src={src}
                alt={alt}
                sizes={
                  device === "phone"
                    ? "(width < 48rem) 48vw, 16vw"
                    : "(width < 48rem) 100vw, 54vw"
                }
              />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </CaseScreens>
      </div>

      {/* The sun lands on the way to the next project. */}
      <div data-scene data-ground data-field="day">
        <div className={styles.story}>
          <section className="rail">
            <h2 className="rail-title">Tools and technologies</h2>
            <div>
              <ul className={`type-name ${styles.credits}`}>
                {work.stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <p>
                I’m open to freelance projects, contracts and full-time roles.{" "}
                <Link href="/hire">See how we can work together</Link>.
              </p>
            </div>
          </section>
        </div>
        <section aria-label="Next case study" className="page-container">
          <div className={styles.next}>
            <p className={styles.label}>Next project</p>
            <p
              className={`type-display ${styles.title}`}
              style={titleSize(next.title)}
            >
              <Link href={`/work/${next.id}`}>{next.title}</Link>
            </p>
            <div className={styles.arrow} aria-hidden>
              <Sun />
              <ArrowRightIcon />
            </div>
          </div>
        </section>
      </div>
    </article>
  )
}

function ProjectLinks({ work }: { work: (typeof WORK)[number] }) {
  return (
    <div className={styles.links}>
      {work.links.map((link, i) => (
        <Button
          key={link.href}
          size="pill"
          variant={i === 0 ? "default" : "outline"}
          nativeButton={false}
          render={
            <a href={link.href}>
              {link.label} <ArrowUpRightIcon />
            </a>
          }
        />
      ))}
    </div>
  )
}
