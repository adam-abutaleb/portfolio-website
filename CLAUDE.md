# Pool Portfolio

Personal portfolio website for Adam Abutaleb (Aspiring Quant Developer / Software Engineer), built to land software engineering and quant developer roles. Visual theme: a swimming pool from daylight to night, in an editorial style (see "Visual style" below). A recruiter should get from landing to resume in 1 click and to any project in 2 clicks.

Full spec: docs/portfolio-mvp-spec.md. Prompt list: docs/claude-code-prompt-playbook.md. Prompts for each milestone: docs/prompts/.

## Owner details
- Name: Adam Abutaleb
- Email: aabutaleb2007@gmail.com
- GitHub: https://github.com/adam-abutaleb
- LinkedIn: https://www.linkedin.com/in/adam-a-372943383/
- Domain: TBD

## Stack (fixed, do not substitute or add alternatives)
Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js 22. No Vite, no Express, no `react-router`, no UI component libraries, no CSS-in-JS. Add a dependency only when the current prompt names it.

## Commands (available after M1)
- `npm run dev`: dev server
- `npm run build` / `npm run start`: production build and serve
- `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run format`
- `npm test` (Vitest, added in commit 23), `npm run test:e2e` (Playwright, commit 24)
- `npm run check:contrast` (commit 20)

## Pages
- `/` Landing: name, one-liner, four choices (Continue on the site, Resume, GitHub, LinkedIn). Real `<a>` links; works without JS.
- `/home` One scrolling page with sections `story`, `projects`, `experience`, `education`, `skills`, `connect`.
- `/resume.pdf` static file in `public/`.

## Repository layout
- `app/` routes, layout, global CSS (theme tokens live in `app/globals.css`)
- `components/` shared components; `components/sections/` one file per home section
- `content/` `content.json` (all site copy), `schema.ts` (zod), `index.ts` (typed, validated export)
- `theme/depth.ts` depth stops and apply/read functions (single source of truth for theme values)
- `scripts/` Node scripts (e.g. `check-contrast.ts`)
- `tests/unit/` Vitest, `tests/e2e/` Playwright
- `public/` static assets, `docs/` specs and prompts

## Skeleton and file ownership
The repo starts with a skeleton of EMPTY (0 byte) files created in M0. Each is filled by exactly one commit. Fill empty files in place; never create duplicates, rename them or move them. If a task needs a file that is not in this table, say so and ask before adding it.

| File | Filled in commit |
|---|---|
| content/schema.ts, content/content.json, content/index.ts | 6 |
| app/home/page.tsx (new; delete app/home/.gitkeep) , components/SectionNav.tsx | 8 |
| components/sections/Story.tsx | 9 |
| components/sections/Projects.tsx, components/ProjectCard.tsx | 10 |
| components/sections/Experience.tsx, components/sections/Education.tsx, components/Timeline.tsx | 11 |
| components/sections/Skills.tsx, components/SkillTags.tsx | 12 |
| components/sections/Connect.tsx, components/CopyEmail.tsx | 13 |
| (restyle only, no new files) app/globals.css, app/layout.tsx, content/*, SectionNav and the home components | 14a, 14b |
| public/resume.pdf (new; delete public/.gitkeep) | 16 |
| theme/depth.ts, components/DepthSlider.tsx | 18 |
| scripts/check-contrast.ts | 20 |
| components/Ripples.tsx | 21 |
| tests/unit/content.test.ts, tests/unit/depth.test.ts, tests/unit/contrast.test.ts | 23 |
| tests/e2e/smoke.spec.ts | 24 |
| components/StatusBadge.tsx (new, server component) | redesign 3 |
| components/StatStrip.tsx (new, server component) | redesign 6 |
| components/CapabilityStrip.tsx (new, server component) | redesign 7 |

Not in the skeleton on purpose: route files (an empty page.tsx breaks the build), PDFs and images, tool configs (vitest.config.ts, playwright.config.ts) and a separate tokens.css. Delete a `.gitkeep` as soon as a real file lands in its folder.

## Working rules
- Work happens in numbered commits (docs/portfolio-mvp-spec.md section 5a). Do only what the current prompt asks: one logical change per commit, no extra features, no refactors of unrelated files.
- Before committing run `npm run format:check`, `npm run lint`, `npm run typecheck` and `npm run build`; all must pass. Never commit a red build.
- Use the exact commit message from the prompt. End it with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- Never push, deploy or change git remotes. The owner does that.
- Never commit secrets, `.env` files, commented-out code or stray `console.log`.
- Do not invent facts about the owner (employers, metrics, degrees). If copy needs a number or source, ask.

## Code conventions
- TypeScript strict. No `any`. Prefer named exports for components, default exports only where Next.js requires them (page, layout).
- Server components by default. `"use client"` only for `DepthSlider`, `Ripples` and `CopyEmail`, and only where needed.
- All site copy comes from `content/content.json` through `content/index.ts`. Never hardcode copy in components. Content is validated with zod at build time.
- Styling is Tailwind utility classes. Theme colors come from CSS variables (`--water`, `--water-deep`, `--surface`, `--text`, `--muted`, `--accent`, plus `--accent-soft` added in 14a) mapped in the Tailwind theme. Never hardcode hex colors in components. Fonts come from `next/font/google` and are exposed as `--font-display`, `--font-sans` and `--font-label` (see "Visual style").
- Import components directly; no barrel `index.ts` files in `components/`.
- Files use the `@/*` import alias.

## Visual style (restyle in commits 14a and 14b)
Reference for the look: omaribrahim.me. Match the styling only. Do not copy its copy, illustrations, project names or section names, and do not add illustrated scenes or any image assets.
- Palette: deep indigo night with warm cream text and a peach accent. Night (deep end) anchors: `--water-deep` #11123a, `--text` #f2ecdb, `--accent` #ffb7a0, `--accent-soft` #ffd3c0. Shallow stops swap to a warm cream surface with indigo text. Every stop must stay WCAG AA (check:contrast in commit 20).
- Type: Fraunces light (weight 300) for display headings and body copy, with very large headings and tight negative letter-spacing; Hanken Grotesk for links and UI text; Michroma, uppercase with wide tracking, only for small labels (nav links, counters, captions), never below 11px. Load with `next/font/google`; no other font packages.
- Editorial details: a small italic lowercase eyebrow above the hero name; role words in the tagline set in italic with the accent color; nav and section labels with roman numerals (I, II, III...) derived from the section order; links are underlined text with an arrow glyph (↗ for external, ↓ for in-page), not boxed buttons; counters like "01 / 03"; thin hairline dividers instead of cards and boxes; generous whitespace.
- Backdrop: CSS only (a dusk gradient from `--water` to `--water-deep`, optional faint star dots with radial gradients, optional film grain as a tiny inline SVG noise). Static, no JS, never behind text at low contrast.

## Theme and motion
- The depth slider changes the palette across 5 stops (shallow end to deep end, daylight cream to night indigo) and doubles as light/dark mode. The choice persists in `localStorage` under `depth`, and a small inline script in `app/layout.tsx` applies it before first paint to prevent a flash.
- Click ripples are a canvas effect, loaded lazily, paused when the tab is hidden, and disabled under `prefers-reduced-motion`.
- Effects must never hurt readability or performance.

## Quality bars
- Accessibility: semantic HTML, visible focus, skip link, keyboard operable controls, WCAG AA contrast at every depth stop, `prefers-reduced-motion` respected.
- Performance: Lighthouse mobile Performance 90+, Accessibility 95+; initial JS under 150KB gzipped.
- Security: no third-party trackers; security headers added in commit 27.
- Responsive: mobile first; verify at 375, 768 and 1280 px.

## Redesign
Scope: a bigger landing hero with a status badge, a "Get in touch" pill in SectionNav, projects as a numbered index with key figures, a stat strip, a capability strip, and a "press D to dive" shortcut inside DepthSlider. The three new components above are server components; `"use client"` stays limited to DepthSlider, Ripples and CopyEmail.
- The redesign never adds claims about the owner that are not in `content/content.json`. Stats, status, project years and key figures all live in content.
- Motion is CSS only and is static or off under `prefers-reduced-motion: reduce`.
- These stay out: preloader, 3D or illustrated hero, animation libraries, scroll-driven animation, page transitions, project detail pages, pricing and testimonials.

## Out of scope for the MVP (do not build unless a prompt says so)
Project detail pages, lane-line nav, separate day/night toggle, caustics shimmer, dive transition, illustrated hero art, scroll-driven or parallax animation, contact form, blog, analytics, i18n, 3D or sound. See "Later" in docs/portfolio-mvp-spec.md.
