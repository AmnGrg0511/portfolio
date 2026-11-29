# AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Stack

- Next.js 16 (App Router, TypeScript, static export), Tailwind CSS v4, Motion (`motion/react`), next-themes, lucide-react.
- Verification is `npm run build` (static export to `out/`) — no test suite is configured. Do not add heavy tooling without owner approval. Any runtime dependency must be installed with plain `npm i` (saved to package.json + lockfile) — `--no-save` installs exist only locally and break CI's `npm ci` with "Module not found". When a build appears stale: a failing typecheck aborts the export without touching `out/` (TS errors print lowercase `error TS…` — don't grep build output case-sensitively).

## Non-obvious constraints

- This deploys to GitHub Pages as a **static export**: `next.config.ts` must keep `output: "export"`, `images.unoptimized: true`, and `basePath: "/portfolio"`. Server-only features (ISR, API routes, route handlers, dynamic routes without `generateStaticParams`) are unavailable. Note: `cacheComponents`/PPR also break export mode ("PPR cannot be enabled in export mode"). `metadata.icons` URLs do **not** get basePath applied — spell out `/portfolio/...` (see `src/app/layout.tsx`).
- Tailwind v4 config lives in CSS (`@theme` in `src/app/globals.css`), not `tailwind.config.js`.
- Animations import from `motion/react` — this is Motion (formerly framer-motion). Do not add `framer-motion` back.
- Deploy runs via GitHub Actions on push to `main` (`.github/workflows/deploy.yml`). Do not reintroduce `gh-pages` CLI publishing.
- The contact form POSTs to FormSubmit's AJAX endpoint (zero-account, static-safe; the owner activates it once from the first submission email). The fetch has a 10s `AbortController` timeout and falls back to a prefilled `mailto:` on failure — never add API routes, and don't remove the timeout (FormSubmit's edge can hang bot-like clients). Testing the endpoint: it rejects requests without a proper `Origin`/`Referer` and **hangs on `localhost` origins** — test with `Origin: https://amngrg0511.github.io` headers via curl, not from the dev server.
- The background globe (`src/components/globe.tsx`) is a fixed, pointer-events-none layer under the content: SVG orthographic **generated land outlines** (`src/lib/land-paths.ts` — regenerate with `scripts/generate-land-paths.mjs` if the projection center changes; must stay in sync with `globe.tsx`), centered on the owner's exact location, scroll-linked scale via Motion (`useScroll`). It is intentionally very low-contrast (scrim `bg-background/92`, fills ≤ 25% opacity) — don't crank it up. Keep it behind the `z-10` content, keep `aria-hidden`, and don't add a 3D library for it.

## Workflow

- Never commit directly to `main`. All changes go on a feature branch; the owner reviews before merging.

## Content

- All page content lives in `src/content/` (typed data modules). Components render data; edits to copy, projects, skills, experience, education, or blogs go there, not into components. Images live in `src/assets/` and must be **statically imported** — public/ string paths do not get basePath applied in export mode.
- Works/projects are researched from the owner's `~/Projects` repositories and notes vault; project `status` labels (live/building/planned) come from each repo's README and commit state and must not be inflated (a spec is a spec).
- Experience/profile facts come from the owner's LinkedIn (`linkedin.com/in/aman-garg-05`) or explicit owner input. Do not invent employers, titles, dates, metrics, links, or screenshots.
- Blogs remain placeholder by design until the owner publishes posts. Project and CP data is synced from verified sources (the owner's repos, resume, and profile URLs) and rendered as-is — components must render empty state gracefully rather than fake content.
- `.notes/` is untracked owner context: `current-scope.md` states what actually exists vs. what is aspirational; `docs/spec.md` is the future direction, not a description of current code. Read them before "completing" anything the owner has marked undecided.
