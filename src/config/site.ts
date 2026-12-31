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

/** The saffron and the ink of the page, for places CSS cannot reach. */
export const BRAND_COLOR = "#f4500f"
export const INK_COLOR = "#1f060b"

/** The opening block by day and by night. The header updates it on scroll. */
export const META_THEME_COLORS = {
  light: BRAND_COLOR,
  dark: "#4a0b18",
}

/** Sections on the home page; the header links jump to them. */
export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "Work",
    href: "/#work",
  },
  {
    title: "Experience",
    href: "/#experience",
  },
  { title: "GitHub", href: "/#github" },
  { title: "Skills", href: "/#stack" },
  {
    title: "About",
    href: "/#about",
  },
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
