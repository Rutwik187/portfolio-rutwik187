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
  const { id, title, summary, stack, field } = await project(props)
  const url = `/work/${id}`
  const description = `${summary}. A case study by ${SITE_INFO.name} using ${stack.slice(0, 3).join(", ")}.`
  const image = `/og/simple?${new URLSearchParams({ title, description: summary, field })}`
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

/** The stylesheet sizes a title by its letters, and by its longest word on phones. */
function titleSize(title: string) {
  const word = Math.max(...title.split(" ").map(({ length }) => length))
  return { "--letters": title.length, "--word": word } as CSSProperties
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

      <section data-field={work.field} className={styles.top}>
        <div className={styles.bar}>
          <Link href="/#work" className={styles.back}>
            <ArrowLeftIcon aria-hidden />
            Selected work
          </Link>
          <p>
            {work.kind} · {work.year}
            {work.role && ` · ${work.role}`}
          </p>
        </div>
        <h1
          className={`type-poster ${styles.title}`}
          style={titleSize(work.title)}
        >
          {work.title}
        </h1>
        <div className={styles.lead}>
          <p className={styles.summary}>{work.summary}</p>
          <ProjectLinks work={work} />
        </div>
        <CaseArt work={work} opening />
      </section>

      <div className={styles.story}>
        <section className={styles.row}>
          <h2 className="type-poster">What I built</h2>
          <div className={styles.body}>
            <p>{work.description}</p>
          </div>
        </section>
        <section className={styles.row}>
          <h2 className="type-poster">{work.checkpoint.label}</h2>
          <div className={styles.body}>
            <p>{work.highlights[work.checkpoint.highlight]}</p>
            <CaseVignette data={work.vignette} className={styles.proof} />
          </div>
        </section>
        <section className={styles.row}>
          <h2 className="type-poster">Implementation details</h2>
          <ul className={`${styles.body} ${styles.details}`}>
            {work.highlights.map(
              (text, i) =>
                i !== work.checkpoint.highlight && <li key={text}>{text}</li>
            )}
          </ul>
        </section>
        {work.process && (
          <section className={styles.row}>
            <h2 className={`type-poster ${styles.wide}`}>
              {work.process.title}
            </h2>
            <CaseProcess process={work.process} className={styles.wide} />
          </section>
        )}
      </div>

      <CaseScreens field={work.field}>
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
                  ? "(width < 48rem) 48vw, 15vw"
                  : "(width < 48rem) 100vw, 50vw"
              }
            />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </CaseScreens>

      <div className={styles.story}>
        <section className={styles.row}>
          <h2 className="type-poster">Tools and technologies</h2>
          <ul className={styles.credits}>
            {work.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </section>
        <div className={styles.row}>
          <p className={styles.summary}>
            I’m open to freelance projects, contracts and full-time roles.
          </p>
          <div className={styles.links}>
            <Button
              size="pill"
              nativeButton={false}
              render={
                <Link href="/hire">
                  Work with Rutwik <ArrowRightIcon />
                </Link>
              }
            />
          </div>
        </div>
      </div>

      <section
        data-field={next.field}
        aria-label="Next case study"
        className={styles.next}
      >
        <div className={styles.label}>
          Next project
          <span aria-hidden>
            <ArrowRightIcon />
          </span>
        </div>
        <p
          className={`type-poster ${styles.title}`}
          style={titleSize(next.title)}
        >
          <Link href={`/work/${next.id}`}>{next.title}</Link>
        </p>
        <div aria-hidden>
          <CaseArt work={next} />
        </div>
      </section>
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
