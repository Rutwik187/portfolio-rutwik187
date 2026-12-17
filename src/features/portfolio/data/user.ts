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
  about: `- I’m Rutwik, a full-stack AI engineer based in Pune. I started building software in 2019. My work ranges from storefronts for local businesses to AI assistants that run offline.
- I like problems where the details matter. How do you serve thousands of meals with a patchy connection? What happens when 20 people try to book the last room?
- My applied AI research has been published by Springer. I also took first place at Waving the Web, a national hackathon with over 500 teams, and made the Smart India Hackathon finals.
- Away from the keyboard, I’m usually playing a game, walking my dog or learning a song on guitar.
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
