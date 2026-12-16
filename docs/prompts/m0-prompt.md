# M0 Prompt: Context and Skeleton (Commits 0a and 0b)

Run this **first**, before [m1-prompt.md](m1-prompt.md). It replaces the old `structure-prompt.md`. M0 gives every later prompt two things: a `CLAUDE.md` with the project's context and rules, and an empty skeleton of every file that later commits will fill in.

M0 runs before any Next.js code exists, so it makes two commits and runs no npm commands:

| Commit | Message | Completes |
|---|---|---|
| 0a | `docs: add CLAUDE.md and organize project docs` | `CLAUDE.md` written, spec/playbook/prompts moved into `docs/` |
| 0b | `chore: add empty project structure` | Empty folders and 0-byte files for everything later commits fill |

## Design choices

| Decision | Reason |
|---|---|
| **No Next.js files in M0** (`app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `package.json`, `.gitignore`, configs) | M1 scaffolds them. Pre-making them would conflict with `create-next-app`. |
| **No empty route files** (`app/home/page.tsx`) | An empty `page.tsx` fails `next build`. Only `app/home/.gitkeep` is created; the page arrives in commit 8. |
| **No empty `.pdf` or `.png`** | An empty binary is a broken file. `resume.pdf` arrives in commit 16, the OG image in commit 26. |
| **No tool config files** (`vitest.config.ts`, `playwright.config.ts`) | The installs in commits 23 and 24 create them. Empty ones would conflict. |
| **No `tokens.css`** | Tokens live in `app/globals.css` (commit 7). A second token file would duplicate it. |
| **No barrel `index.ts` in `components/`** | Avoids circular imports. Import each component directly. |
| **`CLAUDE.md` has an ownership table** | Every skeleton file is mapped to the one commit that fills it, so two commits never fight over a file. |
| **`.gitkeep` only in folders that would be empty** | Git does not track empty folders. |

## Final skeleton after M0

```
.
├── CLAUDE.md                   (real content, the only non-empty file M0 adds)
├── README.md                   (exists, rewritten in commit 2)
├── app/
│   └── home/.gitkeep           (page.tsx arrives in commit 8)
├── components/
│   ├── sections/
│   │   ├── Story.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── Skills.tsx
│   │   └── Connect.tsx
│   ├── CopyEmail.tsx
│   ├── DepthSlider.tsx
│   ├── ProjectCard.tsx
│   ├── Ripples.tsx
│   ├── SectionNav.tsx
│   ├── SkillTags.tsx
│   └── Timeline.tsx
├── content/
│   ├── content.json
│   ├── index.ts
│   └── schema.ts
├── theme/depth.ts
├── scripts/check-contrast.ts
├── tests/
│   ├── unit/ (content.test.ts, contrast.test.ts, depth.test.ts)
│   └── e2e/smoke.spec.ts
├── public/.gitkeep
└── docs/
    ├── portfolio-mvp-spec.md
    ├── claude-code-prompt-playbook.md
    └── prompts/ (m0-prompt.md, m1-prompt.md)
```

## Before you paste
Fill in the three values in the "Owner details" block inside the prompt (name, email, URLs, domain). Use `TBD` for anything you do not have yet; Claude will keep `TBD` in `CLAUDE.md` and you can edit it later.

## The prompt

Paste everything inside the four-backtick block into Claude Code, from the repo root.

````
You are running M0 of a personal portfolio project: write the project context file and create an empty skeleton. This produces exactly TWO commits, in order. It adds no code and installs nothing. Next.js is scaffolded later (M1), so there is no package.json yet; do not run npm, node or build commands.

## Owner details (use these exactly in CLAUDE.md)
Name: {Adam Abutaleb}
One-liner: {Aspiring Quant Developer / Software Engineer}
Email: {aabutaleb2007@gmail.com}
GitHub: {https://github.com/adam-abutaleb}
LinkedIn: {https://www.linkedin.com/in/adam-a-372943383/}
Domain: {{DOMAIN or TBD}}

## Rules for all of M0
- Exactly two commits, in this order, with the exact messages below.
- End each commit message with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- Do NOT modify or delete README.md or anything under .git. Do NOT create any file not listed. Do NOT push.
- If a path in this prompt already exists, skip it and tell me.
- Stay on branch main. Stage only the files each commit names.

## Commit 0a: "docs: add CLAUDE.md and organize project docs"

1. Create `docs/` and `docs/prompts/`.
2. Move these into place if they exist at the repo root: `portfolio-mvp-spec.md` and `claude-code-prompt-playbook.md` into `docs/`; `m0-prompt.md` and `m1-prompt.md` into `docs/prompts/`. Delete `structure-prompt.md` if it exists (it is superseded by M0). These are untracked files, so use plain move commands.
3. Write `CLAUDE.md` at the repo root with exactly the content between the markers BEGIN CLAUDE.md and END CLAUDE.md below, replacing every {{...}} with my owner details above (keep `TBD` where I wrote TBD). Do not include the marker lines.
4. Stage `CLAUDE.md` and `docs/` only. Commit with the message above.

----- BEGIN CLAUDE.md -----
# Pool Portfolio

Personal portfolio website for {{FULL_NAME}} ({{ONE_LINER}}), built to land software engineering and quant developer roles. Visual theme: a swimming pool. A recruiter should get from landing to resume in 1 click and to any project in 2 clicks.

Full spec: docs/portfolio-mvp-spec.md. Prompt list: docs/claude-code-prompt-playbook.md. Prompts for each milestone: docs/prompts/.

## Owner details
- Name: {{FULL_NAME}}
- Email: {{EMAIL}}
- GitHub: {{GITHUB_URL}}
- LinkedIn: {{LINKEDIN_URL}}
- Domain: {{DOMAIN}}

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
| public/resume.pdf (new; delete public/.gitkeep) | 16 |
| theme/depth.ts, components/DepthSlider.tsx | 18 |
| scripts/check-contrast.ts | 20 |
| components/Ripples.tsx | 21 |
| tests/unit/content.test.ts, tests/unit/depth.test.ts, tests/unit/contrast.test.ts | 23 |
| tests/e2e/smoke.spec.ts | 24 |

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
- Styling is Tailwind utility classes. Theme colors come from CSS variables (`--water`, `--water-deep`, `--surface`, `--text`, `--muted`, `--accent`) mapped in the Tailwind theme. Never hardcode hex colors in components.
- Import components directly; no barrel `index.ts` files in `components/`.
- Files use the `@/*` import alias.

## Theme and motion
- The depth slider changes the palette across 5 stops (shallow end to deep end) and doubles as light/dark mode. The choice persists in `localStorage` under `depth`, and a small inline script in `app/layout.tsx` applies it before first paint to prevent a flash.
- Click ripples are a canvas effect, loaded lazily, paused when the tab is hidden, and disabled under `prefers-reduced-motion`.
- Effects must never hurt readability or performance.

## Quality bars
- Accessibility: semantic HTML, visible focus, skip link, keyboard operable controls, WCAG AA contrast at every depth stop, `prefers-reduced-motion` respected.
- Performance: Lighthouse mobile Performance 90+, Accessibility 95+; initial JS under 150KB gzipped.
- Security: no third-party trackers; security headers added in commit 27.
- Responsive: mobile first; verify at 375, 768 and 1280 px.

## Out of scope for the MVP (do not build unless a prompt says so)
Project detail pages, lane-line nav, day/night toggle, caustics shimmer, dive transition, contact form, blog, analytics, i18n, 3D or sound. See "Later" in docs/portfolio-mvp-spec.md.
----- END CLAUDE.md -----

## Commit 0b: "chore: add empty project structure"

1. Create these files, each EXACTLY 0 bytes (no comments, no `export {}`, no boilerplate), making parent folders as needed:
components/sections/Story.tsx
components/sections/Projects.tsx
components/sections/Experience.tsx
components/sections/Education.tsx
components/sections/Skills.tsx
components/sections/Connect.tsx
components/CopyEmail.tsx
components/DepthSlider.tsx
components/ProjectCard.tsx
components/Ripples.tsx
components/SectionNav.tsx
components/SkillTags.tsx
components/Timeline.tsx
content/content.json
content/index.ts
content/schema.ts
theme/depth.ts
scripts/check-contrast.ts
tests/unit/content.test.ts
tests/unit/contrast.test.ts
tests/unit/depth.test.ts
tests/e2e/smoke.spec.ts

2. Create these empty tracked folder markers (0-byte files): `app/home/.gitkeep` and `public/.gitkeep`.

3. Do NOT create: app/layout.tsx, app/page.tsx, app/globals.css, app/home/page.tsx, package.json, tsconfig.json, .gitignore, any config file, any .pdf or .png, tokens.css, or index.ts files inside components/. M1 creates the Next.js files.

4. Verify and show me:
- `git status --short` lists only the new files from this commit.
- A check that every newly added file is 0 bytes, for example `git ls-files --others --exclude-standard | xargs wc -c` (every line must be 0).
- `CLAUDE.md` has no leftover `{{` placeholders (`grep -n "{{" CLAUDE.md` returns nothing).

5. Commit with the message "chore: add empty project structure" and this body: "Empty skeleton for components, content, theme, scripts and tests. Route files, configs and binaries are deferred to the commits that need them (see CLAUDE.md ownership table)."

## Final report
Print `git log --oneline` (should be the initial commit plus two new commits), `git status` (should be clean), and the tree of the repo excluding .git. List anything you skipped because it already existed.
````

## What done looks like

| Check | Expected |
|---|---|
| `git log --oneline` | Initial commit, 0a, 0b |
| `git status` | Clean |
| `CLAUDE.md` | Filled with your details, no `{{` left |
| New skeleton files | 22 files plus two `.gitkeep`, all 0 bytes |
| Docs | In `docs/` and `docs/prompts/` |
| npm / build | Not run (nothing to build yet) |
