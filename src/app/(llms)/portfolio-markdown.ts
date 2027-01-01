import { SITE_ORIGIN } from "@/config/origin"
import { EDUCATION } from "@/features/portfolio/data/education"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"
import { PROJECTS } from "@/features/portfolio/data/projects"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { TECH_STACK } from "@/features/portfolio/data/tech-stack"
import { USER } from "@/features/portfolio/data/user"
import { WORK } from "@/features/portfolio/data/work"

export const about = `# About

${USER.about.trim().replaceAll("](/", `](${SITE_ORIGIN}/`)}

## Personal Information

- First Name: ${USER.firstName}
- Last Name: ${USER.lastName}
- Display Name: ${USER.displayName}
- Location: ${USER.address}
- Website: ${USER.website}

## Social Links

${SOCIAL_LINKS.map((item) => `- [${item.title}](${item.href})`).join("\n")}

## Tech Stack

${TECH_STACK.map((item) => `- [${item.title}](${item.href})`).join("\n")}\n`

export const experience = `# Experience

${EXPERIENCES.map((item) =>
  item.positions
    .map((position) => {
      const skills = position.skills?.map((skill) => skill).join(", ") || "N/A"
      return `## ${position.title} | ${item.companyName}\n\nDuration: ${position.employmentPeriod.start} - ${position.employmentPeriod.end || "Present"}\n\nSkills: ${skills}\n\n${position.description?.trim()}`
    })
    .join("\n\n")
).join("\n\n")}
`

export const education = `# Education

${EDUCATION.map((item) => {
  const heading =
    [item.degree, item.fieldOfStudy].filter(Boolean).join(", ") || item.school
  const school = heading === item.school ? "" : ` | ${item.school}`
  const skills = item.skills?.length
    ? `\n\nSkills: ${item.skills.join(", ")}`
    : ""
  const description = item.description ? `\n\n${item.description.trim()}` : ""
  return `## ${heading}${school}\n\nDuration: ${item.period.start} - ${item.period.end || "Present"}${skills}${description}`
}).join("\n\n")}
`

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n")

const featured = WORK.map((item) => {
  const role = item.role ? `\nRole: ${item.role}` : ""
  const links = item.links
    .map((link) => `[${link.label}](${link.href})`)
    .join(", ")
  const process = item.process
    ? `\n\n${item.process.title}:\n\n${item.process.lanes
        .map(
          (lane) =>
            `${lane.title}:\n\n${lane.steps
              .map(
                (step, index) => `${index + 1}. ${step.title}: ${step.detail}`
              )
              .join("\n")}`
        )
        .join("\n\n")}`
    : ""

  return `### [${item.title}](${SITE_ORIGIN}/work/${item.id}) (${item.client ?? "my own product"}, ${item.year})

${item.description}

Brief: ${item.brief}
Checkpoint: ${item.checkpoint.label}. ${item.highlights[item.checkpoint.highlight]}
${role}
Links: ${links}

${list(item.highlights)}${process}

Stack: ${item.stack.join(", ")}`
}).join("\n\n")

const more = PROJECTS.map((item) => {
  const skills = `\n\nSkills: ${item.skills.join(", ")}`
  const description = item.description ? `\n\n${item.description.trim()}` : ""
  return `### ${item.title}\n\nProject URL: ${item.link}${skills}${description}`
}).join("\n\n")

export const projects = `# Projects

## Selected work

${featured}

## More projects

${more}
`
