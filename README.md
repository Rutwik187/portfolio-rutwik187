# Rutwik Shinde

Personal portfolio of Rutwik Shinde, a Full Stack AI Developer from Pune, India.

## What is on the site

- **One day in Pune.** The page turns from day to night and back while you scroll, and one sun travels through it. It rises over the desk, glows behind the projects as the moon, and sets at the end of the page.
- **Interactive terminal.** The skills section has a working terminal. Type `help` to see the commands, `work` to open a project, or `hire`. There are a few hidden ones too.
- **Selected work.** Five projects share one stage, each as a short drawn scene in front of the moon with the real product in it. Open one for screenshots, highlights, the stack and, for the Knowledge Hub, how its RAG pipeline works.
- **Let's talk.** A short letter to fill in, in a dialog and in the contact section. It goes straight to the inbox.
- **Profile.** About, experience, stack, and education, all driven by data files.
- **GitHub contributions graph.** Live data, drawn as a skyline of Pune, a calendar or an orbit.
- **Snake.** `/play` is a Snake game played on a contribution graph. The snake eats suns.
- **Easter eggs.** Try the Konami code, or open the command menu (`⌘K` or `/`) and brew a chai.
- **Light and dark themes**, an installable web app manifest, a downloadable vCard, and a generated Open Graph image.
- **AI-readable.** `/llms.txt` and the `.md` routes give agents a plain-text version of the profile.

## Stack

- Next.js 16 (App Router)
- React 19 and TypeScript
- Tailwind CSS v4 and shadcn/ui on Base UI
- Motion for animation, and Lenis for an even mouse wheel

## Edit your details

All personal content lives in `src/features/portfolio/data/`:

| File              | What it holds                                         |
| ----------------- | ----------------------------------------------------- |
| `user.ts`         | Name, bio, location, email, avatar, rotating taglines |
| `work.ts`         | Selected work: copy, highlights, and screenshots      |
| `social-links.ts` | GitHub, LinkedIn, and any other profiles              |
| `experiences.tsx` | Work history                                          |
| `projects.tsx`    | Small builds, for the terminal and the text pages     |
| `education.ts`    | Education                                             |
| `tech-stack.tsx`  | The stack section, grouped by category                |

Screenshots live in `src/assets/work/<project>/` as WebP: desktop shots 1600 px wide, phone shots 640 px wide. Admin screens use invented demo data, never real customers. `SELECTED_WORK` at the end of `work.ts` names the five projects of the home page, and each has its scene in `src/features/portfolio/components/work/scenes/`.

The terminal commands live in `src/features/portfolio/components/hero-terminal.tsx`.

## Run it locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Then open http://localhost:3000. See [DEVELOPMENT.md](./DEVELOPMENT.md) for more.

## Credits

This site started from [chanhdai.com](https://github.com/ncdai/chanhdai.com) by Nguyen Chanh Dai, under the MIT license. The original name, logo, and personal content have been replaced, and the design has been reworked.

## License

[MIT](./LICENSE)
