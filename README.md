# portfolio-stephen

Personal portfolio built with Next.js App Router, Tailwind CSS, Velite (MDX content indexing), and small Radix-based UI primitives.

## Architecture

- Runtime: Next.js 15.5 App Router (`src/app`)
- Content source: MDX files in `src/content/about`, indexed by Velite and consumed through `#velite`
- UI structure:
	- `src/components/atoms`: base UI primitives
	- `src/components/molecules`: composed pieces (search bar, typing hero, mdx renderer)
	- `src/components/organisms`: frame-level sections (title bar, footer)
- Shared helpers: `src/lib`
- Theme: light, dark or system (`next-themes`). The colours are CSS variables in `src/app/globals.css`; the menu is `src/components/molecules/theme-menu.tsx`

## Routes

- `/`: hero landing page
- `/about/[title]`: content pages generated from MDX (`personal.ts`, `work.ts`)
- `/portfolio`: SlotWise, with screenshots and links to the live demo and the source
- `/robots.txt`, `/sitemap.xml`: crawler metadata
- `/opengraph-image`, `/about/[title]/opengraph-image`: social cards

## Run Commands

```bash
pnpm dev
pnpm build
pnpm start
```

## Check Commands

```bash
pnpm typecheck
pnpm lint     # check only
pnpm format   # fix formatting, imports and safe lint errors
pnpm knip
```

## Notes

- If Corepack prompts before downloading pnpm, run commands with `COREPACK_ENABLE_DOWNLOAD_PROMPT=0`.
- Velite runs before `next build` (in `pnpm build`) and watches `src/content` in development.
- Absolute URLs (canonical, sitemap, social cards) use `NEXT_PUBLIC_WEBSITE_URL`, else `https://portfolio-stephen-cyan.vercel.app` on Vercel.
