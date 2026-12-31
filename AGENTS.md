# AI agent guidelines

Next.js 16 (App Router) personal portfolio for Rutwik Shinde.

**Stack**: TypeScript, React 19, Tailwind CSS v4, shadcn/ui on Base UI, Motion, Vitest, pnpm

## Project structure

| Directory                              | Purpose                                                      |
| -------------------------------------- | ------------------------------------------------------------ |
| `src/app/`                             | App Router pages, layouts, OG image, llms.txt and .md routes |
| `src/components/`                      | Shared UI: header, footer, command menu, snake game          |
| `src/components/ui/`                   | shadcn/ui primitives                                         |
| `src/components/kit/`                  | Larger reusable pieces (contribution graph, text flip, …)    |
| `src/features/portfolio/`              | Home page sections, their data, and their types              |
| `src/config/`                          | Site config (`site.ts`) and JSON-LD                          |
| `src/hooks/`, `src/lib/`, `src/utils/` | Hooks, libraries, utilities                                  |

**Key files**: `src/features/portfolio/data/` (all personal content, including `work.ts` for the selected work), `src/assets/work/` (project screenshots), `src/features/portfolio/components/hero-terminal.tsx` (terminal commands), `src/styles/globals.css` (theme tokens and the colour blocks)

## Coding guidelines

- TypeScript strict mode; explicit types when necessary
- kebab-case file naming
- Descriptive names; comments only for "why", not "what"
- Tailwind CSS v4 syntax; support dark and light modes
- Use the `brand` colour tokens for accents instead of hard-coded orange
- Headings in sentence case

## Design

Every page is a stack of **posters**: full-bleed blocks of one flat colour, a headline in `type-poster`, 2px ink lines, square blocks and round-ended controls. The marigold is the one ornament. The monospace face belongs to the terminal and to code. Text starts at `0.9375rem`.

- **Blocks**: `data-field="wine"` (all names are in `globals.css`) re-inks the base tokens for everything inside it, by day and by night, and fields nest. Style with `bg-paper`, `text-ink` and `border-ink`, and a component works on every block.
- **Openings**: the first block of a page runs up under the header, and the header and the browser bar take its colour. Give a new page its field in `OPENINGS` in `src/components/site-header.tsx`.
- **Share cards**: the image renderer has no CSS variables, so `CARD_COLORS` in `src/app/og/params.ts` repeats the day colours of `globals.css`. Change both together.
- **Portrait**: one cut-out on a clear ground, in three files in `src/assets/portrait/`: `poster.webp` (home and hire), `poster-tall.webp` (home on phones) and `poster-og.png` (share cards). A new photo replaces all three at the same proportions.
- **Focus**: one `:focus-visible` ring in `globals.css` serves every control. In Tailwind 4 `outline-none` also cancels `focus-visible:outline-*`, so keep it for places where another mark shows the focus.
- **Late content**: a part that loads later holds its final height from the start, as `Outline` does in `github-contributions/deferred-graph.tsx`. Otherwise a jump from the header stops short.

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
