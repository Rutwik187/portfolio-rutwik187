import type { Route } from "next"

import type { NavItem } from "@/types/nav"
import { SITE_ORIGIN } from "@/config/origin"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  url: SITE_ORIGIN,
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

/** The sun and the ink of the page, for places CSS cannot reach. */
export const BRAND_COLOR = "#fd5403"
export const INK_COLOR = "#141312"

/** The ground by day and by night. The header updates it on scroll. */
export const META_THEME_COLORS = {
  light: "#efeeeb",
  dark: "#0e0e0e",
}

/** Sections on the home page; the header links jump to them. */
export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "Work",
    href: "/#work",
  },
  {
    title: "About",
    href: "/#about",
  },
  {
    title: "Experience",
    href: "/#experience",
  },
  { title: "Skills", href: "/#stack" },
  { title: "GitHub", href: "/#github" },
  {
    title: "Contact",
    href: "/#contact",
  },
]

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/#top",
  },
  ...MAIN_NAV,
  { title: "Play snake", href: "/play" },
]

export const GITHUB_USERNAME = SOCIAL.github.handle
export const LINKEDIN_URL = SOCIAL.linkedin.href

/** The open-source template this site started from (MIT). */
export const TEMPLATE_CREDIT = {
  name: "chanhdai.com",
  url: "https://github.com/ncdai/chanhdai.com",
}

export const UTM_PARAMS = {
  utm_source: "rutwik-portfolio",
}
