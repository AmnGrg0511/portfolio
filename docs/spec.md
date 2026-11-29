---
tags: [utility, portfolio, frontend, showcase, developer-branding]
aliases: [Portfolio, Developer Portfolio, Personal Site, Showcase]
created: 2026-06-27
status: solid
---

# Portfolio — The Architect's Showcase

> **Status:** ✅ Solid spec. Ready to build.
> **Platform:** Web (static site)
> **Stack:** Next.js 15 + Tailwind CSS + Framer Motion
> **Effort:** ~28 hours

---

## The Vision

Not a regular portfolio. A **mesmerizing experience** that screams "this person understands systems AND frontend."

Every interaction should feel intentional. Every animation should serve a purpose. Every pixel should communicate craft.

**Dark, minimal, precise.** Like a well-architected system — no waste, every component essential.

---

## The Story

You need a portfolio to showcase your work. But this isn't just any portfolio — it's the front door to your entire flagship ecosystem.

Every project you build (Momentum, Paisa, CP OS, Nakama, XY, etc.) lives here. The portfolio IS the showcase.

**Inspired by:**
- Linear's design system (dark, precise, intentional)
- Vercel's landing page (smooth animations, clear messaging)
- Stripe's documentation (clarity, beauty, function)

---

## The Problem

**Most developer portfolios are:**
- Generic templates (no personality)
- Over-designed (style > substance)
- Under-designed (plain HTML, no craft)
- Not representative of actual skills

**This portfolio must:**
- Showcase your flagships (Momentum, Paisa, CP OS, etc.)
- Demonstrate frontend craft
- Be memorable, not generic
- Load fast, work everywhere

---

## The Solution

**Portfolio = Architect-grade showcase + Flagship hub**

1. **Stunning design** — Dark, minimal, precise
2. **Interactive architecture diagram** — Shows how flagships connect
3. **Project deep-dives** — Each flagship gets a case study
4. **Live metrics** — Lighthouse 100s, bundle size
5. **Keyboard navigation** — Vim-like shortcuts for engineers

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PORTFOLIO                                 │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  SECTIONS                                              │ │
│  │  - Hero (typewriter effect, particle background)       │ │
│  │  - Projects (flagship cards with 3D tilt)              │ │
│  │  - Architecture Diagram (interactive, shows links)     │ │
│  │  - Skills (visual skill tree)                          │ │
│  │  - Experience (timeline)                               │ │
│  │  - Contact (minimal)                                   │ │
│  └──────────────────────┬─────────────────────────────────┘ │
│                         │                                    │
│  ┌──────────────────────┴─────────────────────────────────┐ │
│  │  TECH                                                 │ │
│  │  - Next.js 15 (static export)                         │ │
│  │  - Tailwind CSS (utility-first)                       │ │
│  │  - Framer Motion (subtle animations)                  │ │
│  │  - Three.js (hero background, optional)               │ │
│  └──────────────────────────────────────────────────────  │ │
└─────────────────────────────────────────────────────────────┘
```

---

## Features

### P0 — MVP (~15h)

1. **Hero section** — Name, title, typewriter effect
2. **Projects section** — Cards for each flagship (Momentum, Paisa, CP OS, etc.)
3. **Architecture diagram** — Interactive diagram showing flagship connections
4. **Skills visualization** — Visual skill tree (not a list)
5. **Contact** — Email, GitHub, LinkedIn

### P1 — Polish (~8h)

6. **Animations** — Subtle, purposeful (Framer Motion)
7. **Dark/Light toggle** — System-aware, smooth transition
8. **Keyboard navigation** — Vim-like shortcuts (j/k to navigate)
9. **Performance metrics** — Lighthouse score displayed

### P2 — Content (~5h)

10. **Project deep-dives** — Each flagship gets a case study page
11. **Blog** — Optional, for build-in-public posts
12. **Resume** — Downloadable PDF

---

## Design Principles

| Principle | Implementation |
|-----------|---------------|
| **Monospace accents** | Code-like precision in typography |
| **Subtle motion** | Purposeful animations, not decoration |
| **Generous whitespace** | Like clean code — room to breathe |
| **System-inspired** | Grid-based, modular, component-driven |
| **Performance-first** | < 1s load, 60fps animations |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, static export)
- **Styling:** Tailwind CSS + CSS Modules
- **Animations:** Framer Motion (subtle, purposeful)
- **3D:** Three.js or React Three Fiber (hero background, optional)
- **Deployment:** Vercel or GitHub Pages
- **Domain:** Custom (amangarg.dev or similar)

---

## Monetization

**None.** This is your personal brand.

---

## Worth Assessment

| Dimension | Score | Notes |
|-----------|-------|-------|
| Portfolio value | 10/10 | This IS your portfolio |
| Learning value | 7/10 | Frontend craft, animations |
| Market/user value | N/A | Personal, not for market |
| Personal value | 10/10 | Essential for job search |

---

## Dependencies

- **All flagships** — Portfolio showcases all other projects

---

## Quality Markers

- [ ] Lighthouse 100/100/100/100
- [ ] < 1s First Contentful Paint
- [ ] 60fps animations
- [ ] Fully keyboard navigable
- [ ] Responsive (mobile → 4K)
- [ ] Dark/light mode with smooth transition
- [ ] Architecture diagram is interactive
- [ ] Each project has a deep-dive page

---

**Build last.** Showcases all other flagships. No dependencies on it.
