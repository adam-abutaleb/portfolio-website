# M6 Prompt: Launch Prep (Commits 23 to 28)

Paste everything inside the code block into Claude Code, from the repo root, in a fresh session.

**Run [m5-prompt.md](m5-prompt.md) first.** Repo state expected: commits 1 to 22 done (top commit "feat(a11y): respect prefers-reduced-motion"), `git status` clean apart from untracked docs/prompts files and `AGENTS.md`. Commit 29 (confirm the live Vercel URL over HTTPS and the `v1.0.0` tag) is yours to do and is not in this prompt.

```
You are building the M6 (Launch prep) milestone of a personal portfolio site, as exactly six commits (23 to 28). Read CLAUDE.md first (especially "Quality bars", "Code conventions" and the skeleton ownership table) and follow it. The spec is docs/portfolio-mvp-spec.md (sections 4.5, 4.6 and 5a, milestone "M5: Launch").

## Rules for the whole milestone
- Exactly six commits, in order, with the exact messages below. One logical change per commit.
- This prompt names the only new dependencies allowed: `vitest` (commit 23), `@playwright/test` and `@axe-core/playwright` (commit 24), all as devDependencies. Nothing else. The only new files allowed are listed per commit; fill the empty skeleton files in place (tests/unit/content.test.ts, tests/unit/depth.test.ts, tests/unit/contrast.test.ts, tests/e2e/smoke.spec.ts). If something else seems needed, stop and ask.
- Before each commit run `npm run format:check`, `npm run lint`, `npm run typecheck` and `npm run build` (plus `npm test` from commit 23 on). All must pass. Never commit a red build.
- End every commit message with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- No secrets, commented-out code or stray console.log. Never `git add -A`; add named files only (include package.json and package-lock.json when dependencies change). Do not commit AGENTS.md or other untracked docs.
- Do NOT push, deploy, tag or touch remotes.
- Do not invent facts about me. Copy still comes from `@/content`. If a commit needs a fact I have not given (domain, a number, a description of me), stop and ask.
- Known environment quirk: `next build` can fail with EPERM because OneDrive locks a read-only folder inside `.next`. If it happens, delete `.next` and rerun; do not change config to work around it.
- Do NOT build out-of-scope items (see CLAUDE.md "Out of scope for the MVP").

## Step 0: Check state (no commit)
Confirm you are on main and `git log --oneline` shows "feat(a11y): respect prefers-reduced-motion" on top. Read package.json, next.config.ts, .github/workflows/ci.yml, app/layout.tsx, theme/depth.ts, scripts/check-contrast.ts, content/schema.ts and content/index.ts, and README.md. Note that next.config.ts has `cacheComponents` and `partialPrefetching` enabled and that pages are statically generated. Report the current state in a few lines. If anything is off, stop and tell me.

## Commit 23: "test: add unit tests for content schema and depth logic"
- Add `vitest` as a devDependency. Add `vitest.config.ts` (node environment, `@/*` alias resolved to the repo root, include `tests/unit/**/*.test.ts`) and a `"test": "vitest run"` script.
- tests/unit/content.test.ts: the real `content.json` passes the schema; a copy with a missing required field, a malformed URL, or a wrong type fails with a readable error (at least four failing cases). Import the schema, not the validated export, so failures are testable.
- tests/unit/depth.test.ts: `clampDepth` (below 0, above 4, non-integer, NaN), `applyDepth` sets every token and `data-depth` on a fake root, `readStoredDepth` and `storeDepth` against a stubbed localStorage including corrupt and missing values, and that stop 4 equals the night values in app/globals.css (parse the file in the test so drift fails the build). Also test the init-script builder: it is a string that parses as valid JS and contains every stop's values.
- tests/unit/contrast.test.ts: run `npm run check:contrast` logic by spawning the script with `node --experimental-strip-types` via `child_process` and asserting exit code 0 and that the output mentions every stop; do not refactor the script.
- CI: add `npm test` to .github/workflows/ci.yml after typecheck.
- Verify: `npm test` is green; temporarily break one assertion's input to confirm a test can fail, then restore it (do not commit the break). Report the test count.

## Commit 24: "test: add Playwright smoke test with axe"
- Add `@playwright/test` and `@axe-core/playwright` as devDependencies. Add `playwright.config.ts` (chromium only, `baseURL` http://localhost:3100, `webServer` running `npm run start -- -p 3100` against an existing build, `reuseExistingServer: false`, retries 1 in CI) and a `"test:e2e": "playwright test"` script. Add `test-results/` and `playwright-report/` to .gitignore if missing.
- tests/e2e/smoke.spec.ts, using real user-visible locators:
  1. `/` shows the name, and the four links with the right hrefs (Continue on the site → /home, Resume → /resume.pdf, GitHub and LinkedIn with `target="_blank"` and `rel` containing noopener); clicking Continue lands on `/home` with all six section headings.
  2. `/resume.pdf` responds 200 with `application/pdf`.
  3. Keyboard: the skip link is the first tab stop and moves focus to main; the depth slider changes value with ArrowRight and Home/End, and the choice persists after reload.
  4. axe (wcag2a, wcag2aa, wcag21aa tags) on `/` and `/home` with zero violations at depth stop 0 and stop 4 (set `localStorage.depth` before load).
  5. At a 375px viewport there is no horizontal scroll on either page.
- CI: add steps after the build: `npx playwright install --with-deps chromium`, then `npm run test:e2e`.
- Verify: build, then `npm run test:e2e` passes locally. If axe reports violations, fix them in the smallest possible way (and say what you changed) or, if the fix is a design decision, stop and ask. In particular check the fixed bottom-right depth slider: it overlaps body text while scrolling on /home; report whether it hides focused elements (keyboard focus must never end up under it) and fix with scroll padding or placement if so.

## Commit 25: "perf: optimize images and lazy-load ripples"
- Images: there are currently no raster images. Confirm with a search and report. If any `<img>` or CSS image exists, convert to `next/image`; otherwise make no image change and say so.
- Ripples: keep behavior identical, but make sure the Ripples code is not part of the initial JS. Because `next/dynamic` with `ssr: false` needs a client wrapper (a new file, not allowed), do NOT add one. Instead measure first: if Ripples is a small share of the bundle, leave the existing after-first-paint initialization and report the numbers. If it is large, stop and ask before adding a wrapper file.
- Bundle budget (the important part): the previous milestone measured about 177 KB gzipped of scripts on `/` and 175 KB on `/home`, over the 150 KB budget in CLAUDE.md. Find out why. Build, then for each page list every `<script src>` in the served HTML with its gzipped size, identify what the largest chunks contain (framework runtime vs our code; use the source maps or `next build` output and the chunk contents; no new dependency), and measure how much of the total is our code (DepthSlider, Ripples, depth.ts and its stop tables, content JSON, zod). Then reduce what is ours: for example make sure zod and the full content validation are not shipped to the client (content should be validated at build time only), that `theme/depth.ts` imported by the client slider does not pull in anything it does not need, and that no server-only data crosses into client components as props. Make only changes that are safe and behavior-preserving. If the rest is the framework baseline and cannot be reduced without dropping Next.js features, report it plainly and ask me whether to relax the budget in CLAUDE.md; do not edit CLAUDE.md yourself.
- Lighthouse: run Lighthouse against the production build for `/` and `/home` in mobile mode, using `npx lighthouse` (a one-off download via npx, nothing added to package.json; tell me if it cannot run). Report Performance, Accessibility, Best Practices and SEO for both pages and the main reason for any category below target (Performance 90+, Accessibility 95+). If Lighthouse cannot run, say so plainly instead of estimating.
- Verify: gates, `npm test` and `npm run test:e2e` still pass; report before and after gzipped sizes per page.

## Commit 26: "feat(seo): add Open Graph image and final metadata"
- The production URL is the free Vercel one: https://portfolio-website-cyan-two-39.vercel.app (no custom domain, no purchase). Set `metadataBase` in app/layout.tsx to it and add `alternates.canonical` per page (`/` and `/home`). Keep the URL in one constant so it is a one-line change if I later switch to a custom domain.
- Per-page metadata: `/` and `/home` each get their own title and description built from `@/content` (no new invented copy), keeping the existing site title template. Add `robots` and a `viewport`/`themeColor` only if useful and AA-neutral.
- Open Graph image: add `app/opengraph-image.tsx` using the built-in `ImageResponse` from `next/og` (no dependency, statically generated) at 1200x630: the name and the tagline from content, using colors that match the night palette (hex is allowed in this one file because ImageResponse cannot read CSS variables; keep them equal to the stop 4 values from `theme/depth.ts` by importing them, not retyping). Also add a matching `twitter-image` by re-exporting, and change `twitter.card` to `summary_large_image`. This is the only new file allowed in this commit besides none else.
- Verify: gates and tests pass; the built HTML for both pages has the expected title, description, canonical and og:image/twitter:image tags with absolute URLs; fetch the generated image route and confirm 200, `image/png`, and view it to check text is not clipped.

## Commit 27: "feat: add security headers"
- In next.config.ts add `headers()` for all routes: Content-Security-Policy, X-Content-Type-Options `nosniff`, Referrer-Policy `strict-origin-when-cross-origin`, X-Frame-Options `DENY` (and `frame-ancestors 'none'` in the CSP), Permissions-Policy denying camera, microphone, geolocation, Strict-Transport-Security (`max-age=63072000; includeSubDomains`), and `Cross-Origin-Opener-Policy: same-origin`. Keep the existing `cacheComponents`, `partialPrefetching` and turbopack settings untouched.
- CSP constraints: pages are statically generated, so do NOT use per-request nonces (they force dynamic rendering). The site has an inline theme script (commit 19) and Next injects inline hydration scripts. Determine what is actually needed by loading both pages in a browser against the production build and reading the CSP violations in the console. Prefer `script-src 'self'` plus hashes if the hashes are stable and can be derived at build time without hacks; if Next's inline scripts make that impractical, use `script-src 'self' 'unsafe-inline'`, and say plainly in the report why and what that gives up. `style-src` must allow what Next, Tailwind and next/font actually need, no more. `img-src 'self' data:` (the grain is a data URI), `font-src 'self'` (next/font self-hosts), `connect-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`. No third-party origins.
- Verify: build and run production; fetch `/`, `/home` and `/resume.pdf` and list the response headers; load both pages in a browser and confirm zero CSP violations in the console, the slider, ripples, skip link and resume PDF still work (the PDF must still open in a new tab). Run `npm run test:e2e` again. Report anything you could not verify, including whether headers apply on the host (they are set by Next, so they apply on Vercel and on `next start`).

## Commit 28: "docs: finalize README and proofread content"
- README.md: what the site is, stack, requirements (Node 22), commands (dev, build, start, lint, typecheck, format, test, test:e2e, check:contrast), project layout, how to edit content (only `content/content.json`, validated by `content/schema.ts` at build time, with a short example of adding a project), how the depth theme works in two or three sentences, accessibility and performance targets, and a link to docs/DEPLOY.md. No marketing language, no invented claims.
- Proofread `content/content.json` for spelling, grammar, tense consistency and dead or placeholder text. Fix clear typos only. Do NOT rephrase meaning, change numbers, dates, titles, employers or links, or add facts. Then write a short checklist of everything you were unsure of or that looks like placeholder text, so that a second person and I can review it. Put that checklist in your final report only, not in a committed file.
- Check every link in content and in the pages (mailto, GitHub, LinkedIn, repo links per project, resume) and report any that are placeholders or return an error (request them with a plain HTTP check, no logging in).
- Verify: gates, tests and e2e pass; README commands all exist in package.json.

## Final report
Print `git log --oneline -8`, `git status --short`, the route table, test counts for unit and e2e, the Lighthouse scores per page (or why not), the before and after gzipped JS per page and your conclusion on the 150 KB budget, the final CSP and the response headers, the proofread checklist, and anything you deviated from or could not verify. Then list what is left for me before v1.0.0: a second proofreader, pushing, confirming the Vercel deploy and its HTTPS, and tagging. Say plainly what you did not test.
```
