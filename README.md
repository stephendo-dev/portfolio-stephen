# portfolio-stephen

Personal portfolio built with Next.js App Router, Tailwind CSS, Velite (MDX content indexing), and small Radix-based UI primitives.

## Architecture

- Runtime: Next.js 15 App Router (`src/app`)
- Content source: MDX files in `src/content/about`, indexed by Velite and consumed through `#velite`
- UI structure:
	- `src/components/atoms`: base UI primitives
	- `src/components/molecules`: composed pieces (search bar, typing hero, mdx renderer)
	- `src/components/organisms`: frame-level sections (title bar, footer)
- Shared helpers: `src/lib`

## Routes

- `/`: hero landing page
- `/about/[title]`: content pages generated from MDX (`personal.ts`, `work.ts`)
- `/robots.txt`: robots metadata route

## Run Commands

```bash
pnpm dev
pnpm build
pnpm start
```

## Check Commands

```bash
pnpm lint
pnpm format
pnpm knip
```

## Notes

- If Corepack prompts before downloading pnpm, run commands with `COREPACK_ENABLE_DOWNLOAD_PROMPT=0`.
- Velite runs during build/dev and watches `src/content` in development.
