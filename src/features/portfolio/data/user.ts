import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Rutwik",
  lastName: "Shinde",
  displayName: "Rutwik Shinde",
  username: "rutwik187",
  gender: "male",
  pronouns: "he/him",
  bio: "Full-stack AI engineer in Pune with 5+ years building web and mobile products for 50+ clients. I lead a team of 12 at GlobalBees.",
  flipSentences: [
    "Full-stack AI engineer.",
    "I turn ideas into shipped products.",
    "Next.js by day, LLMs by night.",
    "Powered by cutting chai.",
  ],
  address: "Pune, Maharashtra, India",
  emailB64: "cnV0d2lrc2hpbmRlMzRAZ21haWwuY29t", // base64 encoded
  website: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  jobTitle: "Full-stack AI engineer",
  jobs: [
    {
      title: "Senior Software Engineer",
      company: "GlobalBees",
      website: "https://www.globalbees.com",
      experienceId: "globalbees",
    },
  ],
  buildingSince: 2019,
  clientCount: "50+",
  about: `- I’m based in Pune. Since 2019, I’ve built apps for 50+ clients, from online shops to AI assistants that work offline. I now lead 12 engineers at [GlobalBees](/#experience-globalbees).
- For Govats, I built a way for volunteers to check thousands of meal passes a day, even on a weak connection.
- Springer published my AI research. I won Waving the Web, a national hackathon with over 500 teams, and reached the Smart India Hackathon finals.
- Outside work, I walk my dog, play games and learn songs on guitar.
`,
  avatar: "https://avatars.githubusercontent.com/u/86617402?v=4",
  ogImage: "/og/simple",
  timeZone: "Asia/Kolkata",
  keywords: [
    "rutwik",
    "rutwik shinde",
    "rutwik187",
    "full stack developer pune",
    "ai developer pune",
    "next.js developer",
    "software developer india",
  ],
  dateCreated: "2026-10-21", // YYYY-MM-DD
}
