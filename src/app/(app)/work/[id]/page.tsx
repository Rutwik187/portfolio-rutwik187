import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import type { CreativeWork, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { SITE_INFO } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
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
    <article className="page-container py-12 md:py-20">
      <JsonLdScript data={data} />
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Portfolio", href: "/" },
          { name: work.title, href: path },
        ])}
      />
      <div className="mx-auto max-w-4xl">
        <Link
          href="/#work"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Selected work
        </Link>
        <header className="mt-10 mb-9">
          <p className="font-mono text-sm text-muted-ink">
            {work.kind} · {work.year}
            {work.role && ` · ${work.role}`}
          </p>
          <h1 className="mt-3 font-display text-4xl/tight font-bold tracking-tight text-balance md:text-6xl">
            {work.title}
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-pretty text-ink-2 md:text-2xl">
            {work.summary}
          </p>
        </header>
        <figure>
          <div className="flex justify-center gap-3 overflow-hidden rounded-2xl border border-rule bg-paper-2 p-3 sm:gap-6 sm:p-6">
            {(shot.device === "phone"
              ? work.shots.filter((s) => s.device === "phone").slice(0, 3)
              : [shot]
            ).map((item, i) => (
              <Image
                key={item.src.src}
                src={item.src}
                alt={item.alt}
                preload={i === 0}
                sizes={
                  item.device === "phone"
                    ? "(min-width: 960px) 240px, 27vw"
                    : "(min-width: 960px) 850px, 90vw"
                }
                className={
                  item.device === "phone"
                    ? "h-auto w-[29%] self-start rounded-lg shadow-md"
                    : "h-auto w-full rounded-lg shadow-md"
                }
              />
            ))}
          </div>
          {shot.device === "desktop" && (
            <figcaption className="mt-3 text-sm text-muted-ink">
              {shot.caption}
            </figcaption>
          )}
        </figure>
        <div className="mx-auto my-12 max-w-2xl space-y-10 text-lg/relaxed text-pretty text-ink-2 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink">
          <section>
            <h2>What I built</h2>
            <p>{work.description}</p>
          </section>
          <section>
            <h2>{work.checkpoint.label}</h2>
            <p>{work.highlights[work.checkpoint.highlight]}</p>
          </section>
          <section>
            <h2>Implementation details</h2>
            <ul className="list-disc space-y-3 pl-5 marker:text-brand">
              {work.highlights.map(
                (text, i) =>
                  i !== work.checkpoint.highlight && <li key={text}>{text}</li>
              )}
            </ul>
          </section>
          <section>
            <h2>Tools and technologies</h2>
            <p>{work.stack.join(" · ")}</p>
          </section>
          <div className="flex flex-wrap gap-x-6">
            <Link
              href="/hire"
              className="inline-flex min-h-11 items-center gap-1 text-base font-medium underline decoration-brand underline-offset-4"
            >
              Work with Rutwik <ArrowRight aria-hidden className="size-4" />
            </Link>
            {work.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center gap-1 text-base font-medium underline decoration-brand underline-offset-4"
              >
                {link.label}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Next case study" className="border-t border-rule pt-6">
          <Link
            href={`/work/${next.id}`}
            className="flex items-center justify-between gap-3 font-display text-xl font-semibold hover:underline"
          >
            <span>
              <span className="mb-2 block font-mono text-xs font-normal text-muted-ink">
                Next project
              </span>
              {next.title}
            </span>
            <ArrowRight aria-hidden className="shrink-0 text-brand-strong" />
          </Link>
        </nav>
      </div>
    </article>
  )
}
