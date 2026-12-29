// Preview deployments should point search engines to the public site.
export const SITE_ORIGIN =
  process.env.NODE_ENV === "production" || !process.env.NEXT_PUBLIC_APP_URL
    ? "https://www.rutwikshinde.com"
    : new URL(process.env.NEXT_PUBLIC_APP_URL).origin
