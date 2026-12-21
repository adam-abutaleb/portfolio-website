# M5 Prompt: Pool Theme (Commits 17 to 22)

Paste everything inside the code block into Claude Code, from the repo root, in a fresh session.

**Run [m4-prompt.md](m4-prompt.md) first.** Repo state expected: commits 1 to 16 done (top commit "feat: add resume.pdf and wire resume links"), `git status` clean apart from an untracked `AGENTS.md`.

```
You are building the M5 (Pool theme) milestone of a personal portfolio site, as exactly six commits (17 to 22). Read CLAUDE.md first (especially "Visual style", "Theme and motion", "Code conventions" and the skeleton ownership table) and follow it. The spec is docs/portfolio-mvp-spec.md (sections 4.3, 4.4, 4.5 and 5a, milestone "M4: Pool theme").

## Rules for the whole milestone
- Exactly six commits, in order, with the exact messages below. One logical change per commit.
- Fill the existing EMPTY skeleton files in place: theme/depth.ts and components/DepthSlider.tsx (commit 18), scripts/check-contrast.ts (commit 20), components/Ripples.tsx (commit 21). Never create duplicates, rename or move them. Other edits go in existing files only (app/globals.css, app/layout.tsx, package.json, and the home and landing components only if a contrast fix truly needs it). No other new files, no new dependencies. If something else seems needed, stop and ask.
- Client components ONLY for DepthSlider and Ripples, and only where needed. Everything else stays a server component.
- Theme colors come from the CSS variables (--water, --water-deep, --surface, --text, --muted, --accent, --accent-soft) mapped in the Tailwind theme. No hex colors in components. Hex values are allowed only in app/globals.css and theme/depth.ts (the single source of truth for stop values).
- Before each commit run `npm run format:check`, `npm run lint`, `npm run typecheck` and `npm run build`. All must pass. Never commit a red build.
- End every commit message with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- No secrets, commented-out code or stray console.log. Never `git add -A`; add named files only. Do not commit AGENTS.md.
- Do NOT push, deploy or touch remotes.
- Do not invent facts about me. Any visible text the slider needs (label, value text) is the only allowed hardcoded copy: "Depth", "Shallow end", "Deep end" and the stop names. Keep it minimal.
- Effects must never hurt readability or performance. Text must never sit on a low-contrast part of any effect.
- Do NOT build out-of-scope items: no lane-line nav, no separate day/night toggle, no caustics, no dive transition, no scroll or parallax animation.

## Step 0: Check state (no commit)
Confirm you are on main and `git log --oneline` shows "feat: add resume.pdf and wire resume links" on top. Read app/globals.css, app/layout.tsx, app/page.tsx, app/home/page.tsx, components/SectionNav.tsx and package.json. Check which elements currently set their own background colors (so the gradient is not hidden by a section background). Confirm theme/depth.ts, components/DepthSlider.tsx, components/Ripples.tsx and scripts/check-contrast.ts are still 0 bytes. Report in a few lines. If anything is off, stop and tell me.

## Commit 17: "feat(theme): add water gradient background"
- In app/globals.css only (plus removing any section backgrounds that hide it): a dusk gradient on the page from `--water` (top) to `--water-deep` (bottom), applied to both `/` and `/home`. Use only tokens. Static, no JS, no animation.
- Faint star dots using a few layered `radial-gradient`s (tiny, sparse, low alpha, mostly in the upper area), driven by a token `--stars` (opacity, 0 to 1) so they can fade out at shallow stops later. Default value is the night value.
- Optional film grain: a tiny inline SVG `feTurbulence` data URI on a fixed `body::before` layer, very low opacity, `pointer-events: none`, `aria-hidden` by nature (pseudo-element). Skip it if it costs readability.
- The gradient must be fixed or sized so it does not visibly repeat or seam on long pages (`/home`) and does not cause horizontal scroll.
- Verify: gates pass; at 375, 768 and 1280 on both pages there is no horizontal scroll and body text still has WCAG AA contrast against the lightest part of the gradient it sits on (compute it, report numbers).

## Commit 18: "feat(theme): add depth slider"
- theme/depth.ts (no "use client", pure functions, no DOM at import time): export a `DEPTH_STOPS` array of 5 stops, index 0 = shallow end (warm cream surface, indigo text, a darker readable accent) to index 4 = deep end (the current night values from globals.css, which must stay identical at stop 4). Each stop has a `name` and values for all seven tokens plus `--stars`. Also export `DEFAULT_DEPTH`, `DEPTH_STORAGE_KEY = "depth"`, `clampDepth(n)`, `applyDepth(index, root)` (sets the CSS variables on the root element's style and `data-depth`), `readStoredDepth()` (safe against missing or corrupt localStorage, returns number or null) and `storeDepth(index)`. Pick sensible cream and indigo values for stops 0 to 3 now; commit 20 will verify and adjust them.
- components/DepthSlider.tsx ("use client"): an accessible slider with `role="slider"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext` (the stop name), an accessible label, `tabIndex=0`. Keyboard: ArrowLeft/ArrowDown decrease, ArrowRight/ArrowUp increase, Home and End jump to the ends, PageUp/PageDown step. Pointer: click or drag on the track to set the stop. Visible focus ring, thumb and track styled with tokens only, touch target at least 44px. Label text in the `label` utility style (never below 11px). On change it calls `applyDepth` and `storeDepth`. On mount it reads the stored depth, else defaults from `prefers-color-scheme` (dark = 4, light = 0).
- Place it once in app/layout.tsx so it appears on both pages, in a fixed or sticky corner that does not overlap the SectionNav or landing links at 375px (check carefully; if it collides, put it in the page flow at the top instead). Do not change page content.
- Verify: gates pass; in a running production server drive the slider by keyboard and pointer, confirm the CSS variables, `data-depth` and localStorage change, and confirm the value survives a reload. Report any step you could not verify.

## Commit 19: "fix(theme): prevent theme flash before hydration"
- In app/layout.tsx add a small inline `<script>` in `<head>` (a plain string built from the exports of theme/depth.ts, e.g. via `JSON.stringify(DEPTH_STOPS)`, so values are not duplicated) that runs before first paint: read `localStorage.depth` in a try/catch, validate it is an integer 0 to 4, otherwise pick 0 or 4 from `prefers-color-scheme`, then set the CSS variables and `data-depth` on `document.documentElement`. Add `suppressHydrationWarning` to `<html>` only (needed because the script changes its style attribute). No third-party scripts, no `dangerouslySetInnerHTML` on anything else.
- The page must still render correctly with JavaScript disabled (falls back to the night defaults in globals.css).
- Verify: gates pass; with a saved depth of 0 and then 4, load `/` and `/home` and confirm the first painted document already has the right `data-depth` and variables (check the served HTML and, in a browser, that the attribute is present before hydration, e.g. with the script run before DOMContentLoaded). Verify with JS disabled that the page still shows readable text.

## Commit 20: "fix(a11y): enforce AA contrast at every depth"
- Fill scripts/check-contrast.ts: import the stops from `../theme/depth.ts` (relative import with the .ts extension; make it run on Node 22 without adding a dependency, e.g. `node --experimental-strip-types`, and adjust tsconfig only if typecheck needs `allowImportingTsExtensions`). Implement WCAG relative luminance and contrast ratio. For each of the 5 stops check: `--text` on `--water`, on `--water-deep` and on `--surface`; `--muted` on all three; `--accent` and `--accent-soft` on all three. Require at least 4.5:1 for every pair. Print a table (stop, pair, ratio, pass or fail) and exit with code 1 if any pair fails.
- Add `"check:contrast"` to package.json scripts.
- Run it, then fix failing values in theme/depth.ts (and keep globals.css night values in sync with stop 4) by changing lightness only, keeping the hue family (cream and indigo, peach accent; at shallow stops the accent becomes a darker coral or terracotta that still reads as the same accent). Do not weaken the threshold. Also check the real pairs the site uses (e.g. `--text` over the lightest and darkest points of the gradient) and that star dots and grain never sit under text at low contrast.
- Verify: `npm run check:contrast` exits 0 and prints all pairs passing; paste the table in your report; gates pass.

## Commit 21: "feat(theme): add click ripples"
- components/Ripples.tsx ("use client"): a fixed, full-viewport `<canvas>` behind the content (`aria-hidden`, `pointer-events: none`, below text in stacking order). Mount it once in app/layout.tsx.
- Ripples start on a background click or tap: listen for `pointerdown` on `window` and ignore events whose target is inside `a, button, input, select, textarea, summary, [role="slider"]` or any element with `data-no-ripple`, and ignore text selection drags. Each ripple is 1 to 3 thin expanding rings with fading alpha (about 1 to 1.5 seconds), colored from `--accent-soft` or `--text` read at the time of the click so it follows the current depth. Cap concurrent ripples (for example 6).
- Performance: resize the canvas on `resize` with devicePixelRatio capped at 2; run a `requestAnimationFrame` loop ONLY while ripples exist, and stop it when none remain (no idle loop). Pause when `document.hidden` (visibilitychange) and clean up all listeners and frames on unmount. Initialize after first paint (inside `useEffect`, deferred with `requestIdleCallback` where available, else `setTimeout`).
- Ripple alpha stays low enough that text over it keeps AA contrast (check the peak alpha against `--text` and report).
- Verify: gates pass; in a browser click empty background and confirm a ripple appears and the rAF loop stops afterwards; confirm clicks on links, the slider and buttons do not spawn ripples and still work; confirm no horizontal scroll and no console errors.

## Commit 22: "feat(a11y): respect prefers-reduced-motion"
- Ripples: when `(prefers-reduced-motion: reduce)` matches, never start a ripple, never run the rAF loop and clear the canvas; react live to changes of the media query (add and remove its listener correctly). The static gradient and stars stay.
- globals.css: ensure no transition or animation exists outside a `prefers-reduced-motion: no-preference` guard or is neutralized under `reduce` (smooth scroll is already handled; check the slider thumb and link transitions). The depth change itself may apply instantly under reduce.
- Verify: gates pass; emulate reduced motion in a browser and confirm clicking the background produces no ripple and no animation frames run, and that the slider still works. Without reduced motion, ripples still work. `npm run check:contrast` still passes.

## Final report
Print `git log --oneline -8`, `git status --short`, the route table, the `check:contrast` table, the initial JS size (First Load JS for `/` and `/home` from the build output, noting the 150KB gzipped budget), per-width results for commit 17, and anything you deviated from or could not verify. Say plainly what you did not test.
```
