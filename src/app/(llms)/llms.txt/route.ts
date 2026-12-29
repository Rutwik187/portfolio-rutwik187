import { SITE_INFO } from "@/config/site"
import { USER } from "@/features/portfolio/data/user"
import { WORK } from "@/features/portfolio/data/work"

const content = `# ${USER.displayName}

> ${USER.bio}

## Hiring and background

- [Hire Rutwik Shinde](${SITE_INFO.url}/hire): Freelance services and full-time engineering roles in Pune, India.
- [Contact](${SITE_INFO.url}/#contact)
- [Complete portfolio in Markdown](${SITE_INFO.url}/llms-full.txt)
- [About](${SITE_INFO.url}/about.md): A quick intro to me, my tech stack, and how to connect.
- [Experience](${SITE_INFO.url}/experience.md): Where I have worked and what I built there.
- [Education](${SITE_INFO.url}/education.md): Where I studied and what I built along the way.
- [Projects](${SITE_INFO.url}/projects.md): Selected client work, then more projects.

## Case studies

${WORK.map(({ id, title, summary }) => `- [${title}](${SITE_INFO.url}/work/${id}): ${summary}`).join("\n")}
`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  })
}
