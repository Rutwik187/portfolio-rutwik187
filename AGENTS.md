# AI agent guidelines

Next.js 16 (App Router) personal portfolio for Rutwik Shinde.

**Stack**: TypeScript, React 19, Tailwind CSS v4, shadcn/ui on Base UI, Motion, Vitest, pnpm

## Project structure

| Directory                              | Purpose                                                      |
| -------------------------------------- | ------------------------------------------------------------ |
| `src/app/`                             | App Router pages, layouts, OG image, llms.txt and .md routes |
| `src/components/`                      | Shared UI: header, footer, command menu, snake game          |
| `src/components/daylight/`             | The travelling sun and the turns between day and night       |
| `src/components/ui/`                   | shadcn/ui primitives                                         |
| `src/components/kit/`                  | Larger reusable pieces (contribution graph, copy button, …)  |
| `src/features/portfolio/`              | Home page sections, their data, and their types              |
| `src/config/`                          | Site config (`site.ts`) and JSON-LD                          |
| `src/hooks/`, `src/lib/`, `src/utils/` | Hooks, libraries, utilities                                  |

**Key files**: `src/features/portfolio/data/` (all personal content, including `work.ts` for the selected work), `src/assets/work/` (project screenshots), `src/features/portfolio/components/work/scenes/` and `src/assets/scenes/` (the drawn scene of each project), `src/features/portfolio/components/hero-terminal.tsx` (terminal commands), `src/styles/globals.css` (theme tokens), `src/styles/daylight.css` (the two grounds and the turns)

## Coding guidelines

- TypeScript strict mode; explicit types when necessary
- kebab-case file naming
- Descriptive names; comments only for "why", not "what"
- Tailwind CSS v4 syntax; support dark and light modes
- Use the `brand` colour tokens for accents instead of hard-coded orange
- Headings in sentence case

## Design

**One day, one sun.** A page is one ground that turns from day to night and back behind its sections, and one sun that travels over it. Orange means the sun. Everything else is ink on that ground.

- **Ground**: `data-field="day"` or `"night"` re-inks the tokens for everything inside it, and the dark theme makes every ground night. With `data-ground`, a section lies on the shared sky and has no edge. Style with `bg-paper`, `text-ink`, `text-muted-ink` and `border-rule`, and a component works on both grounds.
- **Sun**: every section (`data-scene`) gives one `<Sun>` a job: a full stop, the disc behind a portrait, the marker on a time line. The engine flies it from place to place, along the margin and clear of the text. With `data-route="still"` it hangs in the sky and only the page moves, as between the first screen and the work. Keep one sun on a screen.
- **Turn**: the ground changes on a pinned screen (`data-turn` around `data-stage`), where a circle opens out of the sun. `data-before` and `data-after` hold the same content on the old and the new ground, line for line.
- **Selected work**: the home page shows five projects at most, `SELECTED_WORK` in `data/work.ts`, with the latest one at the top. The other projects keep their case page, and the chat and the search still find them. Each of the five has one scene in front of the moon: a short drawn joke with the real product in it. A new project needs a scene in `work/scenes/`.
- **Scenes**: one moon wide is `--d`. A `.thing` stands at `--x` (its middle), `--y` (its foot) and `--w` (its width), all in moons, from the foot right below the moon. `--in` and `--out` bring it on stage and off again with the scroll. Loops run only under `data-playing`, and the picture must be complete without them, because that is the calm version. What the eye must read, such as the answer of the Knowledge Hub, is real text and not a picture.
- **Calm version**: with less motion or without script, nothing is pinned. Each section paints its own ground, and `data-rest` names the layer that shows. Look at every change in this version too.
- **Real heights**: a phone browser shows about 180px less than its screen, so test at 390×664 and 375×553, and a small laptop at 1366×625. On a pinned screen, size with `svh` and keep the text in the flow, because the stage grows with it.
- **Header**: it has no colour of its own. Wrap a new control in `data-part`, and it takes the ink for the ground under it.
- **Type**: Mona Sans everywhere, with `type-display` for headlines. The monospace face belongs to the terminal and to code. Text starts at `0.9375rem`. The sun has a contrast of 2.8:1 on the day, so orange text uses `text-brand-strong`.
- **Drawings**: ink lines with an orange rim light, as transparent WebP. Look at a new one in front of the moon and on the night ground before you use it. `desk/day.webp` and `desk/night.webp` are one drawing in two lights, and the circle passes between them, so they change together and keep 1681 × 936 proportions. Night drawings stand on exactly `--ground-night`.
- **Share cards**: the image renderer has no CSS variables. `CARD_COLORS` in `src/app/og/params.ts` repeats the day colours of `globals.css`, and `src/assets/og/` repeats the desk and the portrait.
- **Portrait**: one cut-out on a clear ground, `src/assets/portrait/sun.webp`. Its head rises out of the disc. A new photo also replaces `src/assets/og/portrait.png`.
- **Focus**: one `:focus-visible` ring in `globals.css` serves every control. In Tailwind 4 `outline-none` also cancels `focus-visible:outline-*`, so keep it for places where another mark shows the focus.
- **Late content**: a part that loads later holds its final height from the start, as `Outline` does in `github-contributions/deferred-graph.tsx`. Give `dynamic()` a `loading: () => null`. Without it, React hides the whole section while the part loads, and the page jumps.
- **Sections in the HTML**: split the home page for React with `<Activity>`, not with `<Suspense>`. React sends a large Suspense block hidden behind the footer, and a script puts it in place. On a slow phone that is too late for a link such as `/#about`, and without script the block never shows.
- **Pictures**: leave them lazy, also inside a layer that is still closed. `daylight/pictures.ts` loads each one a screen ahead.

## Commands

```bash
pnpm dev           # Dev server
pnpm build         # Production build
pnpm test:run      # Vitest (single run)
pnpm lint          # ESLint
pnpm format:write  # Prettier
pnpm check-types   # Type checking (tsc --noEmit)
```

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
