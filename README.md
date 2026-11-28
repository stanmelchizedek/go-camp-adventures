# Go Camp Adventures

Astro 7 + Tailwind CSS 4 (via `@tailwindcss/vite`).

```bash
pnpm install
pnpm dev         # http://localhost:4321
pnpm build
pnpm preview
```

Requires Node 22.22.0 or newer (Astro 7.4's minimum) and pnpm.
If pnpm warns about ignored build scripts, run `pnpm approve-builds`.

## Where things live

- `src/data/content.ts`: all copy, trips, FAQs, posts and footer links
- `src/styles/global.css`: Tailwind import and the `@theme` palette and fonts
- `src/components/`: one component per wireframe section
- `src/components/Placeholder.astro`: grey stand-in for photos; pass `src` to use a real image
- The hero background is a gradient; swap in a photo where the comment says so
