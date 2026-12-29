import { SITE_ORIGIN } from "@/config/origin"

export { cn } from "cn"

export function absoluteUrl(path: string) {
  return `${SITE_ORIGIN}${path}`
}
