import { SITE_ORIGIN } from "@/config/origin"
import { HIRING_INTRO, SERVICES } from "@/features/portfolio/data/hiring"
import { USER } from "@/features/portfolio/data/user"

import { about, education, experience, projects } from "../portfolio-markdown"

export const dynamic = "force-static"

export function GET() {
  const profile = `# ${USER.displayName}

${HIRING_INTRO}

[Portfolio](${SITE_ORIGIN}/) · [Hiring and services](${SITE_ORIGIN}/hire) · [Contact](${SITE_ORIGIN}/#contact) · [Résumé](${SITE_ORIGIN}/rutwik-shinde-resume.pdf)

## Freelance services

${SERVICES.map(({ name, description, projectId }) => `- [${name}](${SITE_ORIGIN}/work/${projectId}): ${description}`).join("\n")}

${[about, experience, education, projects].map((section) => section.trim().replace(/^#/gm, "##")).join("\n\n")}
`
  return new Response(profile, {
    headers: { "Content-Type": "text/markdown;charset=utf-8" },
  })
}
