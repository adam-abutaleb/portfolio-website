# Claude Code Prompt Playbook: Pool Portfolio

One prompt per commit, matching section 5a of [portfolio-mvp-spec.md](portfolio-mvp-spec.md). Paste them into Claude Code in order.

I based these on the spec and commit schedule from this conversation. I have no access to your earlier projects, so if you want them to follow the conventions of a past repo, add that to Step 0.

---

## How to use

1. **M0 (once, first):** run `m0-prompt.md`. It writes `CLAUDE.md` (a fuller version of the Step 0 block below, with a file-ownership table) and creates the empty file skeleton. The Step 0 block below is kept only for reference. After M0, commits that say "create" a file mean "fill the existing empty file in place".
2. **For each commit:** start a fresh Claude Code session (or `/clear`), paste that commit's prompt, review the diff, run the checks, then let Claude commit.
3. **Do not skip order.** Later prompts assume earlier commits exist.
4. **If a check fails,** reply with the error and let Claude fix it before committing. Never commit a red build.
5. Fill the `{{PLACEHOLDERS}}` in Step 0 and Commit 6 before you start.

---

## Step 0: Project context (save as `CLAUDE.md`)

```markdown
# Pool Portfolio

Personal portfolio site for software engineering and quant dev roles. Full spec: docs/portfolio-mvp-spec.md.

## Stack (fixed, do not substitute)
Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js 22. No Vite, no Express, no extra UI libraries unless a prompt says so.

## Owner details
- Name: {Adam Abutaleb}
- One-liner: {{ONE_LINER, e.g. Software Engineer}}
- Email: {aabutaleb207@gmail.com}
- GitHub: {https://github.com/adam-abutaleb/}
- LinkedIn: {https://www.linkedin.com/in/adam-a-372943383/}
- Domain: {{DOMAIN}}

## Rules
- One logical change per commit. Do only what the prompt asks; no extra features.
- Before committing, run `npm run lint`, `npm run typecheck` and `npm run build`; all must pass.
- Commit with the exact message given in the prompt, and add this trailer: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`
- Never commit secrets, `.env` files, commented-out code or stray `console.log`.
- All site text comes from `content/content.json`; never hardcode copy in components.
- Theme colors come from CSS variables (`--water`, `--text`, `--accent`), never hardcoded hex values in components.
- Accessibility: semantic HTML, visible focus, WCAG AA contrast, respect `prefers-reduced-motion`.
- Server components by default; use `"use client"` only for DepthSlider and Ripples.
- Do not push. Leave pushing to me.

## Pages
`/` Landing (four choices). `/home` Single scrolling page: Story, Projects, Experience, Education, Skills, Connect.
```

---

## Skeleton rule (applies to every prompt below)

M0 creates the files below as empty (0 byte) files, and `CLAUDE.md` maps each one to the single commit that fills it. Where a prompt says "Fill the existing empty file", edit it in place; never create a duplicate, rename or move it. New files this playbook does create: `app/home/page.tsx` (commit 8), `public/resume.pdf` (16), `vitest.config.ts` (23), `playwright.config.ts` (24), plus config and asset files from the tool installs. Paste this line at the top of any prompt that touches skeleton files:

> The files this step needs may already exist as empty (0 byte) files from the M0 skeleton. Fill them in place; do not create duplicates or rename them. If a file I did not list is needed, stop and ask.

## Prompt template (every prompt below follows this)

> **Goal** (one sentence) → **Do** (exact tasks) → **Don't** (guardrails) → **Verify** (checks) → **Commit** (exact message).

---

# M1: Scaffold

### Commit 1: `chore: scaffold Next.js app with TypeScript and Tailwind`

```
Goal: Create the base Next.js project in this repo. (After M0 the repo already holds CLAUDE.md, docs/ and empty skeleton files, so prefer the combined `m1-prompt.md`, which scaffolds in a temp folder and merges without overwriting them.)

Do:
- Initialize git if needed (default branch main).
- Scaffold Next.js with App Router, TypeScript, Tailwind CSS, ESLint, no `src/` directory, import alias `@/*`.
- Remove all default boilerplate: sample page content, default styles, unused SVGs. Leave `app/page.tsx` as a bare placeholder rendering the text "Pool Portfolio".
- Add a `typecheck` script to package.json: `tsc --noEmit`.

Don't: add any other dependencies or pages.

Verify: `npm run dev` serves the placeholder; `npm run lint`, `npm run typecheck`, `npm run build` all pass.

Commit: "chore: scaffold Next.js app with TypeScript and Tailwind"
```

### Commit 2: `chore: add prettier, editorconfig and gitignore`

```
Goal: Add formatting and repo hygiene.

Do:
- Add Prettier (with prettier-plugin-tailwindcss), `.prettierrc`, `.editorconfig`.
- Add scripts: `format` (write) and `format:check`.
- Ensure `.gitignore` covers node_modules, .next, .env*, and OS files.
- Format the whole repo.
- Write a short README: what the project is, requirements (Node 22), and how to run dev/build/lint/typecheck/format.

Don't: change app behavior.

Verify: `npm run format:check`, lint, typecheck and build pass.

Commit: "chore: add prettier, editorconfig and gitignore"
```

### Commit 3: `ci: add GitHub Actions for lint, typecheck and build`

```
Goal: Add CI.

Do:
- Create `.github/workflows/ci.yml` triggered on push to main and on pull requests.
- Use Node 22 with npm cache; steps: `npm ci`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`.

Don't: add test steps yet.

Verify: YAML is valid; running the same commands locally passes.

Commit: "ci: add GitHub Actions for lint, typecheck and build"
```

### Commit 4: `feat: add base layout, fonts and metadata`

```
Goal: Set up the root layout.

Do:
- In `app/layout.tsx`, load one body font and one display font with `next/font` (suggest Inter and a clean display face), expose them as CSS variables, and wire them into the Tailwind theme.
- Set `metadata`: title "{{FULL_NAME}} | Software Engineer & Quant Developer", a 150-character description, `metadataBase` from {{DOMAIN}}, and Open Graph/Twitter placeholders.
- Add a favicon.
- Set `<html lang="en">` and a skip-to-content link that becomes visible on focus.

Don't: add pages, theme tokens or content.

Verify: lint, typecheck, build pass; the skip link appears on first Tab press.

Commit: "feat: add base layout, fonts and metadata"
```

### Commit 5: `chore: deploy hello world to hosting`

```
Goal: Prepare the project for deployment.

Do:
- Add a `docs/DEPLOY.md` with exact steps to deploy this repo from `main` on Vercel (and the `next start` alternative for Render/Fly.io/Railway), including the Node version and build command.
- Add an `engines` field (node >=22) in package.json.
- Confirm `npm run build && npm run start` serves the site on localhost.

Don't: add secrets or deploy for me; I will connect the host.

Verify: production build starts locally.

Commit: "chore: deploy hello world to hosting"
(After the commit I will connect the host and confirm the live URL.)
```

---

# M2: Content and layout

### Commit 6: `feat(content): add content schema and content.json`

```
Goal: Make all site copy data-driven and validated.

Do:
- Add `zod`.
- Fill the existing empty file `content/schema.ts` with a schema covering: site (name, tagline, email, github, linkedin, resumePath), story (paragraphs[], targetRoles), projects[] (slug, title, outcome, tags[], repoUrl, demoUrl?), experience[] (role, org, start, end, bullets[]), education[] (degree, school, start, end, courses[], honors[]), skills[] (category, items[] each with name and learnedFrom: "Coursework" | "Internship" | "Project" | "Self-taught"), and export inferred types.
- Fill the existing empty files `content/content.json` (using the data below) and `content/index.ts` (which parses it with the schema and exports typed content; invalid content must throw at build time).

Data to use:
{{PASTE YOUR REAL OR PLACEHOLDER CONTENT HERE: story, 3 projects with a metric, experience, education, skills with sources}}

Don't: render anything yet.

Verify: build passes. Temporarily break a field to confirm the build fails, then revert.

Commit: "feat(content): add content schema and content.json"
```

### Commit 7: `feat(theme): add CSS variable tokens and Tailwind mapping`

```
Goal: Create the theme token layer.

Do:
- In `app/globals.css`, define `:root` tokens for the shallow-end palette: `--water`, `--water-deep`, `--surface`, `--text`, `--muted`, `--accent`. Use bright aqua/white tones with dark text.
- Map each token in the Tailwind config as a color (e.g. `bg-water`, `text-text`, `text-accent`) using `rgb(var(--x) / <alpha-value>)` or equivalent.
- Apply body background and text using the tokens.

Don't: add the slider, gradient or any component.

Verify: lint, typecheck, build pass; placeholder page uses token colors.

Commit: "feat(theme): add CSS variable tokens and Tailwind mapping"
```

### Commit 8: `feat(home): add page shell and section anchors`

```
Goal: Create the /home skeleton.

Do:
- Create `app/home/page.tsx` (the one new file in this commit; delete `app/home/.gitkeep` in the same commit) with six `<section>` elements, ids `story`, `projects`, `experience`, `education`, `skills`, `connect`, each with an `<h2>` and a "Coming soon" stub.
- Fill the existing empty `components/SectionNav.tsx` as a sticky nav linking to those anchors, with `scroll-behavior: smooth` (disabled under reduced motion).
- Use semantic landmarks (`header`, `nav`, `main`, `footer`) and `id="main"` on main for the skip link.

Don't: add real content yet.

Verify: lint, typecheck, build pass; anchors scroll correctly; nav is keyboard operable.

Commit: "feat(home): add page shell and section anchors"
```

### Commit 9: `feat(home): add My Story section`

```
Goal: Render My Story from content.

Do:
- Fill the existing empty `components/sections/Story.tsx` to render `content.story.paragraphs` and a highlighted line for `targetRoles`.
- Use it in the story section of `/home`.

Don't: hardcode any copy.

Verify: lint, typecheck, build pass; text matches content.json.

Commit: "feat(home): add My Story section"
```

### Commit 10: `feat(home): add Projects section`

```
Goal: Render project cards.

Do:
- Fill the existing empty `components/ProjectCard.tsx` to show title, outcome, tag chips, and links (repo, demo if present) that open in a new tab with `rel="noopener noreferrer"`.
- Fill the existing empty `components/sections/Projects.tsx` to render all projects in a responsive grid (1 col mobile, 3 cols desktop) and use it on /home.

Don't: add detail pages or modals.

Verify: lint, typecheck, build pass; 3 cards render; links are real `<a>` elements.

Commit: "feat(home): add Projects section"
```

### Commit 11: `feat(home): add Experience and Education timelines`

```
Goal: Render both timelines with one reusable component.

Do:
- Fill the existing empty `components/Timeline.tsx` to take generic items (title, subtitle, dateRange, bullets[]).
- Fill the existing empty `components/sections/Experience.tsx` and `components/sections/Education.tsx` so they map content into Timeline items (education shows courses and honors as bullets).
- Use both on /home. Use an ordered list with proper semantics.

Don't: duplicate timeline markup.

Verify: lint, typecheck, build pass.

Commit: "feat(home): add Experience and Education timelines"
```

### Commit 12: `feat(home): add Skills section with learned-from tags`

```
Goal: Show skills with where each was learned.

Do:
- Fill the existing empty `components/SkillTags.tsx`: skills grouped by category; each tag is a focusable button-like element that reveals its `learnedFrom` value on hover, focus and tap (use an accessible pattern, e.g. visible text plus aria-describedby, not hover-only).
- Fill the existing empty `components/sections/Skills.tsx` and use it on /home.
- Keep this a server component if possible; use CSS (`group-hover`, `focus-visible`) for the reveal. Only add `"use client"` if tap support genuinely needs it, and say why.

Don't: add icons libraries.

Verify: lint, typecheck, build pass; keyboard Tab shows the source for each tag.

Commit: "feat(home): add Skills section with learned-from tags"
```

### Commit 13: `feat(home): add Connect section`

```
Goal: Render contact links.

Do:
- Fill the existing empty `components/sections/Connect.tsx` with: mailto link, a "Copy email" button (small client component, filling the existing empty `components/CopyEmail.tsx`, using the Clipboard API with a visible "Copied" confirmation and aria-live), LinkedIn, GitHub, and a Resume download link (`/resume.pdf`, with the `download` attribute).
- All values from content.site.

Don't: add a contact form.

Verify: lint, typecheck, build pass; copy button works.

Commit: "feat(home): add Connect section"
```

### Commit 14: `style: make home responsive at 375, 768 and 1280`

```
Goal: Polish layout across breakpoints.

Do:
- Review every /home section at 375px, 768px and 1280px and fix spacing, typography scale, grid columns, nav behavior (the nav should not overflow on mobile; make it horizontally scrollable or compact).
- Set a max content width and consistent section padding.

Don't: change content or add features.

Verify: no horizontal scroll at any width; lint, typecheck, build pass. Report what you checked.

Commit: "style: make home responsive at 375, 768 and 1280"
```

---

# M3b: Restyle (editorial dusk pool)

Run these two before the landing page. Full prompt: [m3b-restyle-prompt.md](prompts/m3b-restyle-prompt.md). Style rules live in CLAUDE.md ("Visual style") and spec section 4.3.

### Commit 14a: `style(theme): retune tokens to dusk palette and editorial type`

Goal: new palette and fonts. Re-value the `:root` tokens (night palette), add `--accent-soft`, swap Inter and Space Grotesk for Fraunces, Hanken Grotesk and Michroma via `next/font/google`, and set base body, heading and label styles. No component changes.

### Commit 14b: `style(home): restyle home to editorial layout`

Goal: apply the look to every `/home` section (roman-numeral nav with a Résumé link, large light-serif headings, hairline dividers, underlined arrow links, counters). No new behavior; add only the optional `site.eyebrow` and `site.highlights` content fields.

---

# M3: Landing

### Commit 15: `feat(landing): add landing page with four choices`

```
Goal: Build the landing page.

Do:
- Replace `app/page.tsx` in the editorial style (CLAUDE.md "Visual style"): an italic eyebrow, the name (h1) set very large, the one-liner with `site.highlights` words in italic accent, and four equal-weight choices as underlined text links with arrow glyphs, real links: "Continue on the site" (/home), "Resume" (/resume.pdf), "GitHub", "LinkedIn" (external links in a new tab, rel noopener noreferrer).
- Use a full-height centered layout; all four choices must be visible without scrolling on a 375x667 screen. Use a 2x2 grid on mobile and a row on desktop.
- All text from content.site.

Don't: add the water background or animations yet.

Verify: lint, typecheck, build pass; works with JS disabled.

Commit: "feat(landing): add landing page with four choices"
```

### Commit 16: `feat: add resume.pdf and wire resume links`

```
Goal: Make the resume link work.

Do:
- I will place my final PDF at `public/resume.pdf` (use a small placeholder PDF if it is missing, and tell me clearly that it is a placeholder). This is a new file: delete `public/.gitkeep` once any real file lives in `public/`.
- Confirm both the landing and Connect resume links point to `/resume.pdf` via content.site.resumePath.

Don't: edit the PDF contents.

Verify: lint, typecheck, build pass; `/resume.pdf` loads in the dev server.

Commit: "feat: add resume.pdf and wire resume links"
```

---

# M4: Pool theme

### Commit 17: `feat(theme): add water gradient background`

```
Goal: Add the static pool look.

Do:
- Add a fixed full-viewport background to the layout using a vertical dusk gradient from `--water` (top) to `--water-deep` (bottom), with optional faint star dots (radial gradients) and an inline-SVG grain. Pure CSS, no JS, no image assets.
- Make sure text over it stays readable (use `--surface` panels behind content blocks if needed).

Don't: add the slider or canvas.

Verify: lint, typecheck, build pass; both pages look consistent.

Commit: "feat(theme): add water gradient background"
```

### Commit 18: `feat(theme): add depth slider`

```
Goal: Add the depth slider that drives the palette.

Do:
- Fill the existing empty `theme/depth.ts`: a typed list of 5 depth stops (shallow end, 3 ft, 6 ft, 9 ft, deep end), each defining values for all theme tokens, plus pure functions `applyDepth(index)` and `readSavedDepth()`.
- Fill the existing empty `components/DepthSlider.tsx` ("use client"): `role="slider"` with aria-valuemin/max/now/valuetext (the stop label), arrow keys, Home/End, pointer drag or click; updates CSS variables on `document.documentElement` and saves to localStorage under `depth`.
- Place it in a fixed position visible on both pages.

Don't: handle first-paint flash yet (next commit).

Verify: lint, typecheck, build pass; keyboard and pointer both work; value persists on reload.

Commit: "feat(theme): add depth slider"
```

### Commit 19: `fix(theme): prevent theme flash before hydration`

```
Goal: Apply the saved depth before first paint.

Do:
- Add a small inline script in `app/layout.tsx` (in `<head>`, rendered via a `<script dangerouslySetInnerHTML>` with a hard-coded string, no user input) that reads `localStorage.depth`, falls back to a default based on `prefers-color-scheme` (dark means deep end, otherwise shallow end), and sets the same CSS variables. Add `suppressHydrationWarning` to `<html>` if needed.
- Keep the stop values in a single source of truth shared with `theme/depth.ts` (generate the script string from it).

Verify: lint, typecheck, build pass; hard reload at deep end shows no flash of the shallow palette.

Commit: "fix(theme): prevent theme flash before hydration"
```

### Commit 20: `fix(a11y): enforce AA contrast at every depth`

```
Goal: Guarantee readable text at all 5 depths.

Do:
- Fill the existing empty `scripts/check-contrast.ts` as a small Node script that computes WCAG contrast for `--text` vs `--surface` and `--water`, `--accent` vs `--surface`, and `--muted` vs `--surface` for every depth stop and fails if below 4.5:1 (3:1 for large text/accent used only for UI).
- Add an npm script `check:contrast`. Adjust the depth stop values until it passes.

Don't: change layout.

Verify: `npm run check:contrast`, lint, typecheck, build pass. Show me the results table.

Commit: "fix(a11y): enforce AA contrast at every depth"
```

### Commit 21: `feat(theme): add click ripples`

```
Goal: Add the interactive ripple effect.

Do:
- Fill the existing empty `components/Ripples.tsx` ("use client"): a fixed, full-viewport, pointer-events-none canvas behind content; listen for `pointerdown` on the document and spawn an expanding, fading ring at the click point (use `requestAnimationFrame`, cap at ~8 active ripples, handle devicePixelRatio and resize).
- Stop the animation loop when no ripples are active and when `document.hidden`.
- Load it with `next/dynamic` (`ssr: false`).

Don't: affect clicks on links or the slider.

Verify: lint, typecheck, build pass; no CPU use when idle (loop stops).

Commit: "feat(theme): add click ripples"
```

### Commit 22: `feat(a11y): respect prefers-reduced-motion`

```
Goal: Disable motion for users who ask.

Do:
- Do not mount Ripples when `prefers-reduced-motion: reduce` matches (and react to changes).
- Disable smooth scrolling and any CSS transitions/animations in that mode via a global media query.
- Keep the static gradient.

Verify: lint, typecheck, build pass; emulate reduced motion in devtools and confirm no ripples or animation.

Commit: "feat(a11y): respect prefers-reduced-motion"
```

---

# M5: Launch

### Commit 23: `test: add unit tests for content schema and depth logic`

```
Goal: Add unit tests.

Do:
- Add Vitest with a `test` script and create `vitest.config.ts` (configs are not in the skeleton). Fill the existing empty `tests/unit/content.test.ts`, `tests/unit/depth.test.ts` and `tests/unit/contrast.test.ts` (one area per file, no new test files). Test: content.json passes the schema; a malformed sample fails; every depth stop defines all tokens; `applyDepth` clamps out-of-range indexes; contrast check function returns expected values for known pairs.
- Add a `test` step to the CI workflow.

Verify: `npm test`, lint, typecheck, build pass.

Commit: "test: add unit tests for content schema and depth logic"
```

### Commit 24: `test: add Playwright smoke test with axe`

```
Goal: Add an end-to-end smoke test.

Do:
- Add Playwright and `@axe-core/playwright` and create `playwright.config.ts` (configs are not in the skeleton). Fill the existing empty `tests/e2e/smoke.spec.ts` with one spec that: loads `/`, checks the four choices exist with correct hrefs, clicks Continue, checks all six section headings on /home, and runs axe on both pages expecting zero violations (at default depth and at deep end).
- Configure it to run against `npm run build && npm run start`. Add `test:e2e` script and a CI job step (install chromium only).

Verify: `npm run test:e2e` passes locally.

Commit: "test: add Playwright smoke test with axe"
```

### Commit 25: `perf: optimize images and lazy-load ripples`

```
Goal: Hit performance targets.

Do:
- Replace any `<img>` with `next/image` (with width/height and alt).
- Confirm Ripples is dynamically imported and only after first paint (e.g. on `requestIdleCallback`).
- Check the build output; report first-load JS per route. Keep it under 150KB gzipped.
- Run Lighthouse (mobile) against the production build and report scores; fix anything under 90 Performance or 95 Accessibility.

Verify: lint, typecheck, build pass.

Commit: "perf: optimize images and lazy-load ripples"
```

### Commit 26: `feat(seo): add Open Graph image and final metadata`

```
Goal: Finish sharing metadata.

Do:
- Add `public/og-image.png` (1200x630) generated from a simple script or `app/opengraph-image.tsx` using `ImageResponse` with the name, one-liner and water gradient.
- Set per-page metadata (landing and /home), canonical URLs, Open Graph and Twitter card fields, `robots.ts`.

Don't: add JSON-LD or sitemap (later).

Verify: lint, typecheck, build pass; the OG image URL resolves.

Commit: "feat(seo): add Open Graph image and final metadata"
```

### Commit 27: `feat: add security headers`

```
Goal: Add HTTP security headers.

Do:
- In `next.config.js`, add `headers()` for all routes: Content-Security-Policy (allow self, inline script via a nonce or hash for the theme script, inline styles needed by Next, `img-src 'self' data:`), X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options DENY, Permissions-Policy (disable camera, microphone, geolocation).
- Confirm the theme script, ripples and fonts still work under the CSP; explain any CSP exception you had to make.

Verify: lint, typecheck, build pass; `npm run start` works with no console CSP errors; e2e tests still pass.

Commit: "feat: add security headers"
```

### Commit 28: `docs: finalize README and proofread content`

```
Goal: Finish documentation.

Do:
- Update README: overview, stack, setup, scripts, how to edit content.json, how to change the resume, how the depth theme works, testing, deployment link to docs/DEPLOY.md.
- Proofread all copy in content.json for typos, tense consistency and unclear claims; list every change you made and any claims that need a number or source from me. Do not invent facts.

Verify: format:check, lint, typecheck, build pass.

Commit: "docs: finalize README and proofread content"
```

### Commit 29: `chore: connect custom domain and tag v1.0.0`

```
Goal: Release.

Do:
- Set `metadataBase` and canonical URLs to the final domain {{DOMAIN}}.
- Add a CHANGELOG.md with a v1.0.0 entry summarizing the MVP.
- Run the full check suite (format:check, lint, typecheck, test, build, test:e2e) and report results.
- After commit, create the git tag `v1.0.0`.

Don't: push or configure DNS; I will do the domain setup at the host and push.

Verify: all checks pass.

Commit: "chore: connect custom domain and tag v1.0.0"
```

---

## After v1.0.0

For each item in the spec's "Later" section, write a new prompt with the same template (Goal, Do, Don't, Verify, Commit), on its own branch.
