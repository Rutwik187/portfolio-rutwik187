import type { MetadataRoute } from "next"

import { SITE_INFO } from "@/config/site"
import { WORK } from "@/features/portfolio/data/work"

export const revalidate = false
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/hire", "/play", ...WORK.map(({ id }) => `/work/${id}`)].map(
    (route) => ({
      url: `${SITE_INFO.url}${route}`,
    })
  )
}
