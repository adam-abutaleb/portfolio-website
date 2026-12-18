# Pool Portfolio: MVP Design Spec

**Goal:** A personal portfolio that gets a recruiter or hiring manager from "who is this?" to "I want to interview them" in under 60 seconds, for software engineering and quant dev roles.
**Status:** Draft v0.3, 2026-12-18
**Stack (fixed):** React, Next.js (App Router), Tailwind CSS, Node.js

---

## 1. Principles

1. **Content first.** The pool theme is flavor. Projects, resume and contact info are reachable in 1 to 2 clicks.
2. **Small MVP.** If it isn't in section 4, it's in section 8 ("Later").
3. **Content in data.** All text lives in one `content.json`, so updates never touch components.
4. **Fast and accessible.** Theme effects never hurt performance or readability.

## 2. MVP success criteria

- Landing to resume in 1 click; landing to any project in 2 clicks.
- Lighthouse Performance 90+ on mobile, Accessibility 95+.
- Fully usable by keyboard, and with `prefers-reduced-motion` on.
- Live on a custom domain.

## 3. Pages

```
/        Landing (4 choices)
/home    One scrolling page: Story, Projects, Experience, Education, Skills, Connect
```
`/resume.pdf` is a static file. GitHub and LinkedIn open in a new tab with `rel="noopener"`.

## 4. MVP scope

### 4.1 Landing
Full-screen dusk-pool backdrop, a small italic eyebrow, the name set very large in a light serif, and one line ("Software Engineer / Quant Developer") with the role words in italic accent color. Four equal choices styled as underlined text links with arrow glyphs, all real `<a>` links, visible without scrolling on a 375px phone:

| Choice | Action |
|---|---|
| **Continue on the site** | Go to `/home` |
| **Resume** | Open `/resume.pdf` |
| **GitHub** | Open profile |
| **LinkedIn** | Open profile |

### 4.2 Home sections (kept lean)

| Section | MVP content |
|---|---|
| **My Story** | 100 to 150 words on who you are, what you stand for, and the roles you want. |
| **Projects** | 3 projects max. Each card: title, one-line outcome with a number, tech tags, repo link. At least one shows performance, numerical or systems work. No detail pages; the card is the detail. |
| **Experience** | Timeline. Role, org, dates, 2 impact bullets each. |
| **Education** | Degree, school, dates, 3 to 5 relevant courses, honors. |
| **Skills** | Grouped tags (Languages, Systems, Data/Quant, Tools). Each tag shows **where you learned it** (Coursework, Internship, Project, Self-taught) on hover or tap. |
| **Connect** | Email (`mailto:` plus copy button), LinkedIn, GitHub, Resume download. No form. |

### 4.3 Visual style (editorial dusk pool)
Styling reference: omaribrahim.me (style only: no copied copy, art or section names).
- **Palette:** deep indigo night, warm cream text, peach accent (`--water-deep` #11123a, `--text` #f2ecdb, `--accent` #ffb7a0, `--accent-soft` #ffd3c0 at the deep end). Lighter stops move toward a warm cream surface with indigo text.
- **Type:** Fraunces light for display and body; Hanken Grotesk for links and UI; Michroma uppercase, wide tracking, 11px or larger, for labels only. All via `next/font/google`.
- **Details:** italic lowercase eyebrow; italic accent words in the tagline; roman-numeral nav and section labels; underlined text links with arrows (↗ external, ↓ in-page); "01 / 03" counters; hairline dividers instead of boxed cards; Résumé link in the sticky nav.
- **Backdrop:** CSS only (gradient, optional star dots, optional inline-SVG grain). No illustration assets.

### 4.4 Pool theme (MVP = two interactions)
1. **Depth slider** (shallow end to deep end). It changes the palette from a daylight cream to the deep indigo night, and acts as the light/dark mode. Keyboard operable (`role="slider"`), saved to `localStorage`, defaults to `prefers-color-scheme`.
2. **Click ripples** on the background (small canvas effect), plus a static or CSS-animated water gradient.

Rules: theme is implemented as CSS custom properties that Tailwind reads (e.g. `--water`, `--text`, `--accent`). WCAG AA contrast at every depth. Animations pause on hidden tabs and are replaced by a static gradient under reduced motion.

### 4.5 Technical architecture

| Layer | Choice |
|---|---|
| Runtime | Node.js 22 LTS |
| Framework | Next.js (App Router) with React and TypeScript. Replaces Vite, `react-router` and the custom Express server. |
| Rendering | Both pages statically generated at build time (fast, SEO friendly). Only `DepthSlider` and `Ripples` are client components (`"use client"`). |
| Styling | Tailwind CSS with CSS-variable theme tokens |
| Routing | Next.js file-based routing (`app/page.tsx`, `app/home/page.tsx`) |
| Content | `content.json` validated with `zod` at build time |
| Next.js features used | `metadata` API for title, description and Open Graph; `next/font`; `next/image`; security headers in `next.config.js` |
| Tests | Vitest (unit), one Playwright smoke test with axe |
| CI/Hosting | GitHub Actions; deploy to Vercel, or `next start` on Render, Fly.io or Railway |

```
/app
  page.tsx            Landing
  home/page.tsx       Home (all six sections)
  layout.tsx          Fonts, metadata, theme provider
/components           Landing, DepthSlider, Ripples, ProjectCard, Timeline, SkillTags
/content              content.json, schema.ts
/theme                tokens.css, depth.ts
/public               resume.pdf, og-image.png
```

**Theme flash:** a tiny inline script in `layout.tsx` sets the saved depth before first paint, so the page never flashes the wrong theme.

### 4.6 Non-functional basics
- Initial JS under 150KB gzipped; effects load after first paint.
- Semantic HTML, visible focus, skip link, alt text.
- Title, meta description and Open Graph image.
- Responsive: mobile first (375, 768, 1280).
- No third-party trackers. HTTPS. One ATS-friendly resume PDF.

## 5. Milestones

| # | Milestone | Done when |
|---|---|---|
| 1 | Scaffold | Next.js, Tailwind and CI set up; hello world deployed |
| 2 | Content | All six sections render real content from `content.json`, responsive |
| 3 | Landing | Four-choice landing works with links |
| 4 | Theme | Depth slider and ripples work; reduced-motion fallback |
| 5 | Launch | Lighthouse and a11y pass, custom domain, proofread |

## 5a. Commit schedule

**Pace:** about 2 weeks at 1 to 2 hours a day. **Rules:** one logical change per commit; the app builds and `npm run lint` passes at every commit; use Conventional Commit messages; work on short-lived branches merged to `main` by milestone (M1 to M5).

### M0: Context and skeleton (Day 1, before anything else)

| # | Commit message | Completes |
|---|---|---|
| 0a | `docs: add CLAUDE.md and organize project docs` | `CLAUDE.md` with project context and rules; spec, playbook and prompts moved into `docs/` |
| 0b | `chore: add empty project structure` | 22 empty (0-byte) files plus `.gitkeep` markers for every file later commits fill; no Next.js files yet |

Each skeleton file is mapped to the single commit that fills it (see the ownership table in `CLAUDE.md`). Later commits that say "create" mean "fill the existing empty file".

### M1: Scaffold (Days 1 to 2)

| # | Commit message | Completes |
|---|---|---|
| 1 | `chore: scaffold Next.js app with TypeScript and Tailwind` | `create-next-app` (App Router, TS, Tailwind, ESLint). Default boilerplate removed. `npm run dev` and `npm run build` succeed. |
| 2 | `chore: add prettier, editorconfig and gitignore` | Formatting config and scripts (`format`, `lint`, `typecheck`). `.env*` ignored. Basic README with run instructions. |
| 3 | `ci: add GitHub Actions for lint, typecheck and build` | Workflow runs on push and PR. Green on `main`. |
| 4 | `feat: add base layout, fonts and metadata` | `layout.tsx` with `next/font`, site title, description, favicon, and Open Graph placeholder. |
| 5 | `chore: deploy hello world to hosting` | Live URL working (Vercel or chosen host). Deploy runs from `main`. |

### M2: Content and layout (Days 3 to 6)

| # | Commit message | Completes |
|---|---|---|
| 6 | `feat(content): add content schema and content.json` | `zod` schema plus `content.json` filled with real or placeholder content for all six sections. Build fails on invalid content. |
| 7 | `feat(theme): add CSS variable tokens and Tailwind mapping` | `--water`, `--text`, `--accent` tokens, Tailwind theme extended to read them, one default (shallow) palette. |
| 8 | `feat(home): add page shell and section anchors` | `/home` route with six empty, labeled sections and a simple sticky nav linking to anchors. |
| 9 | `feat(home): add My Story section` | Story copy rendered from content. Target-roles line included. |
| 10 | `feat(home): add Projects section` | `ProjectCard` with title, outcome, tags, repo link. 3 projects render. |
| 11 | `feat(home): add Experience and Education timelines` | `Timeline` component reused for both sections. |
| 12 | `feat(home): add Skills section with learned-from tags` | `SkillTags` grouped by category; hover and tap (and focus) show the source. |
| 13 | `feat(home): add Connect section` | Email `mailto:` with copy button, LinkedIn, GitHub, resume download. Real URLs from content. |
| 14 | `style: make home responsive at 375, 768 and 1280` | Layout checked at all three widths. No horizontal scroll. |

### M3b: Restyle (before the landing page)

| # | Commit message | Completes |
|---|---|---|
| 14a | `style(theme): retune tokens to dusk palette and editorial type` | `globals.css` tokens re-valued (night palette) plus `--accent-soft`; Fraunces, Hanken Grotesk and Michroma via `next/font/google` replace Inter and Space Grotesk; body, heading and label base styles. |
| 14b | `style(home): restyle home to editorial layout` | Nav, section headings, Story, Projects, Timelines, Skills and Connect restyled per section 4.3. Content and behavior unchanged apart from the optional `site.eyebrow` and `site.highlights` fields. Still no horizontal scroll at 375, 768 and 1280. |

### M3: Landing (Days 7 to 8)

| # | Commit message | Completes |
|---|---|---|
| 15 | `feat(landing): add landing page with four choices` | `/` in the editorial style with eyebrow, name, one-liner and four `<a>` links: Continue, Resume, GitHub, LinkedIn. All four visible on a 375px screen. |
| 16 | `feat: add resume.pdf and wire resume links` | `public/resume.pdf` added (ATS-friendly). Landing and Connect links open it. |

### M4: Pool theme (Days 9 to 11)

| # | Commit message | Completes |
|---|---|---|
| 17 | `feat(theme): add water gradient background` | Dusk gradient (`--water` to `--water-deep`), optional star dots and grain, on both pages using tokens. Static; no JS. |
| 18 | `feat(theme): add depth slider` | Client component with `role="slider"`, arrow-key support, updates CSS variables across 4 to 5 depth stops. Saved to `localStorage`. |
| 19 | `fix(theme): prevent theme flash before hydration` | Inline script in `layout.tsx` applies saved depth (or `prefers-color-scheme` default) before first paint. |
| 20 | `fix(a11y): enforce AA contrast at every depth` | Text and accent colors adjusted so each depth stop passes WCAG AA. Checked with a contrast tool. |
| 21 | `feat(theme): add click ripples` | Canvas ripple on background click or tap. Pauses when the tab is hidden. |
| 22 | `feat(a11y): respect prefers-reduced-motion` | Ripples and animations disabled; static gradient shown. |

### M5: Launch (Days 12 to 14)

| # | Commit message | Completes |
|---|---|---|
| 23 | `test: add unit tests for content schema and depth logic` | Vitest tests for schema validation and slider-to-token mapping. Added to CI. |
| 24 | `test: add Playwright smoke test with axe` | Landing to Home flow, all four links present, no axe violations. Added to CI. |
| 25 | `perf: optimize images and lazy-load ripples` | `next/image` everywhere, ripples loaded after first paint. Lighthouse mobile Performance 90+. |
| 26 | `feat(seo): add Open Graph image and final metadata` | `og-image.png`, per-page titles and descriptions, canonical URL. |
| 27 | `feat: add security headers` | CSP and standard headers in `next.config.js`; site still works. |
| 28 | `docs: finalize README and proofread content` | README (setup, content editing, deploy). Content proofread by a second person. |
| 29 | `chore: connect custom domain and tag v1.0.0` | Domain live over HTTPS. Git tag `v1.0.0`. MVP done. |

### Definition of done for every commit
- It builds, lints and typechecks.
- It does only what its message says.
- No secrets, no commented-out code, no stray `console.log`.

**Later items** (section 8) each get their own branch after `v1.0.0` and follow the same rules.

## 6. Inputs needed from you
Name and target roles, final resume PDF, 3 projects with a metric and link each, experience and education details, GitHub, LinkedIn and email, domain and hosting choice.

## 7. Risks

| Risk | Mitigation |
|---|---|
| Theme overshadows content | Effects limited to background and one slider |
| Weak projects for quant roles | Include one performance or numerical project with benchmarks |
| Gimmicky feel | Keep labels professional ("Projects," not "Lap 1") |

## 8. Later (post-MVP backlog)

Roughly in priority order:

1. **Project detail pages** (`app/projects/[slug]/page.tsx`, using `generateStaticParams`): problem, approach, results, lessons.
2. **Lane-line section navigation** with active-section highlight.
3. **Day/night toggle** with underwater pool-light glow.
4. **Caustics shimmer** (SVG `feTurbulence` or WebGL shader) and a "dive" landing transition.
5. **More projects** and an expanded Skills view linking each skill to its proof.
6. **Separate SWE and Quant resume variants.**
7. **SEO extras:** `Person` JSON-LD, `sitemap.ts`, generated per-page Open Graph images (`ImageResponse`).
8. **Contact form** using a Next.js Route Handler or Server Action, with an email provider and spam protection.
9. **Blog or writing section** (MDX driven, statically generated).
10. **Privacy-friendly analytics** (e.g. Plausible).
11. **Fuller test suite**, performance budgets in CI, i18n.
12. **Stretch visuals:** 3D or physics water, sound, a "Values" chip row in My Story, a photo.
