import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "globalbees",
    companyName: "GlobalBees",
    location: "Pune",
    isCurrentEmployer: true,
    positions: [
      {
        id: "senior-engineer",
        title: "Senior Software Engineer",
        headline: "Commerce and creator tools",
        employmentPeriod: { start: "08.2026" },
        description: `- Lead 12 engineers across web and mobile teams. I plan releases, review code and make architecture decisions.
- Built a marketplace where brands find creators, share briefs and track campaigns.
- Replaced purchasing and inventory spreadsheets with software that records each change from order to warehouse.`,
        skills: ["Next.js", "React Native", "AWS"],
        isExpanded: true,
      },
    ],
  },
  {
    id: "alphanext",
    companyName: "Alphanext",
    location: "Indore",
    positions: [
      {
        id: "software-engineer",
        title: "Software Engineer",
        headline: "AI search for research teams",
        employmentPeriod: { start: "08.2025", end: "08.2026" },
        description: `- Built a research chat app for a Swedish firm. It keeps each organisation’s data separate and searches documents synced from Google Drive.
- Added web search, image generation and background processing for long tasks.
- Led six junior developers and built a hiring system that pulls résumés from inboxes, Drive and job boards.`,
        skills: ["LLMs", "RAG", "Vector search", "Google Drive API"],
      },
    ],
  },
  {
    id: "aiedx",
    companyName: "AIEdX",
    companyWebsite: "https://aiedx.com",
    location: "Remote",
    positions: [
      {
        id: "full-stack",
        title: "Full Stack Developer",
        headline: "Private AI that works offline",
        employmentPeriod: { start: "01.2024", end: "08.2025" },
        description: `- Built research assistants that run entirely on the user’s device. People can ask questions about private files while offline.
- Built tools for configuring and deploying custom AI assistants, including the first [BubblSpace](https://bubblspace.com) chat prototype.
- Deployed services on AWS and integrated payment and voice APIs.`,
        skills: ["TypeScript", "Next.js", "Python", "AWS Lambda", "PostgreSQL"],
      },
    ],
  },
  {
    id: "priyam-it",
    companyName: "Priyam IT Services",
    location: "Pune",
    positions: [
      {
        id: "full-stack",
        title: "Full Stack Developer",
        headline: "Digital storefronts for local shops",
        employmentPeriod: { start: "06.2021", end: "01.2024" },
        description: `- Moved offline business systems to the cloud and built storefronts and inventory tools for 10+ businesses.
- Shipped mobile apps with online payments and live order tracking.`,
        skills: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
      },
    ],
  },
]
