# Portfolio

Personal portfolio of [Aman Garg](https://linkedin.com/in/aman-garg-05) — dark, minimal, and data-driven. Live at **https://amngrg0511.github.io/portfolio**.

![Portfolio](https://amngrg0511.github.io/portfolio/opengraph-image?43f74e0a987b71bd)

## Stack

- Next.js 16 (App Router, TypeScript, `output: "export"`)
- Tailwind CSS v4 (CSS-first config)
- Motion (`motion/react`) for animation
- next-themes for dark/light mode · lucide-react + simple-icons for icons

## Updating content

All page content lives in typed data modules under `src/content/` — edit there, never in components:

| File | What it drives |
|---|---|
| `profile.ts` | name, roles, bio, emails, socials, footer quote |
| `experience.ts` | work timeline (synced from the résumé/LinkedIn) |
| `projects.ts` | works cards + their case-study pages |
| `skills.ts` | skill groups (icon = simple-icons slug) |
| `cp.ts` | competitive-programming handles + mentions |
| `education.ts` | education timeline |

Flow: edit `src/content/*` → open a PR (CI runs lint + build) → merge to `main` → GitHub Actions deploys automatically.

## Scripts

- `npm run dev` — dev server
- `npm run build` — production static export to `out/`
- `npm run lint` — ESLint

## Deployment

GitHub Actions deploys the static export to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`). `basePath: "/portfolio"` is set in `next.config.ts` — see [AGENTS.md](AGENTS.md) for the constraints that keep the export working.
