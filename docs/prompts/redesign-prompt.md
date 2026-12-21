# Redesign Prompt (R1 to R5 in one)

Editorial redesign inspired by Awwwards portfolio winners. Paste everything inside the code block into Claude Code, from the repo root, in a fresh session. Run it after M6 commits 23 and 24 (unit tests and Playwright smoke test) and **before** [m6b-prompt.md](m6b-prompt.md), which finishes M6 (commits 25 to 28: perf, SEO, security headers, README). Repo state expected: top commit "test: add Playwright smoke test with axe", `git status` clean apart from untracked docs and `AGENTS.md`.

```
You are doing a redesign of a personal portfolio site, as exactly nine commits plus one optional fix commit, in order. Read CLAUDE.md first (especially "Visual style", "Theme and motion" and "Quality bars") and follow it, except where commit 1 below changes it.

## Rules for the whole redesign
- Exact commit messages below, in order. End every message with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- New files allowed, and only these: components/StatusBadge.tsx (commit 3), components/StatStrip.tsx (commit 6), components/CapabilityStrip.tsx (commit 7). Everything else is edited in place. No new dependencies. If something else seems needed, stop and ask.
- Server components only, except the existing DepthSlider, Ripples and CopyEmail. Tailwind token classes only, no hex colors in components.
- All copy comes from `@/content`. Hardcoded text allowed only: "Get in touch", "Press D to dive", and screen-reader hints. Do not invent facts about me; every value below comes from my GitHub repos or existing content. If you need a fact that is not given here, stop and ask.
- Motion is CSS only and is always static or off under `prefers-reduced-motion: reduce`. No animation libraries, no count-up numbers, no scroll-driven effects.
- Before each commit run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:contrast` and `npm test`. All must pass. For any commit that changes rendered markup (commits 2, 3, 5, 6, 7, 9 and the audit) also run `npm run test:e2e` against a fresh build. Never commit a red build.
- Tests already exist (Vitest in tests/unit, Playwright with axe in tests/e2e). You may edit those existing test files only to match an intentional change in this redesign (for example the project count or the new content fields), in the same commit as the change. Never weaken or delete an axe, contrast, keyboard or no-horizontal-scroll assertion to make a test pass; if one fails, fix the page.
- No secrets, commented-out code or stray console.log. Named `git add` only; never `git add -A`; do not commit AGENTS.md or other untracked docs. Do NOT push, deploy, tag or touch remotes.
- Known quirk: `next build` can fail with EPERM because OneDrive locks a folder in `.next`; delete `.next` and rerun.
- For every visual commit, verify at 375x667, 768 and 1280 on `/` and `/home`: no horizontal scroll, nothing clipped or overlapping, and report contrast numbers for new text at depth stops 0 and 4 (minimum 4.5:1). Say plainly what you could not verify.

## Step 0: Check state (no commit)
Confirm you are on main with "test: add Playwright smoke test with axe" on top and that `npm test` and `npm run test:e2e` pass before you change anything (report the counts). Read tests/unit/content.test.ts, tests/e2e/smoke.spec.ts, content/content.json, content/schema.ts, content/index.ts, app/page.tsx, app/home/page.tsx, app/globals.css, components/SectionNav.tsx, components/DepthSlider.tsx, theme/depth.ts, components/ProjectCard.tsx and components/sections/Projects.tsx. Report in a few lines, including whether SectionNav is a server component.

## Commit 1: "docs: update CLAUDE.md for the editorial redesign"
Edit CLAUDE.md only. Add a short "Redesign" section: scope is a bigger hero with a status badge, a "Get in touch" pill in SectionNav, projects as a numbered index with key figures, a stat strip, a capability strip, and a "press D to dive" shortcut inside DepthSlider. Add the three new files to the skeleton table as created in this redesign (server components; "use client" stays limited to DepthSlider, Ripples and CopyEmail). Keep the out-of-scope list and state explicitly that these stay out: preloader, 3D or illustrated hero, animation libraries, scroll-driven animation, page transitions, project detail pages, pricing and testimonials. Add the rule that the redesign never adds claims about me that are not in content.json. Change nothing else.

## Commit 2: "feat(content): add status, stats, project years and tic-tac-toe project"
Update content/schema.ts (zod) and content/content.json together; fix any component broken by the schema change with the smallest edit (no restyling).
1. `site.status`: `{ text, location, timezone }` = "Open to quant developer and software engineering internships", "Boston, MA", "Eastern Time".
2. `site.stats`, exactly: "4" / "Projects", "5" / "Languages", "4.0" / "GPA", "~407,000" / "Price rows loaded". (Languages are Java, Python, SQL, HTML and CSS from the skills list.)
3. Projects get a required `year` (string, "2026" for all, from repo creation dates) and an optional `facts` array of `{ label, value }`.
4. `facts` for stock-portfolio-analyzer only, from its README: Trading days "2,517"; Price rows "~407,000"; S&P 500 return "+185.3%"; Top stock "NVIDIA +26,907.8%".
5. Add a fourth project, placed last: slug "tic-tac-toe", title "Tic-Tac-Toe (Terminal)", outcome "Two-player terminal game in Python on a 3x3 board that detects wins across rows, columns and both diagonals, detects draws, and re-prompts on non-numeric, out-of-range or already-taken moves instead of crashing.", tags ["Python", "2D lists", "Input validation"], year "2026", repoUrl "https://github.com/adam-abutaleb/TicTacToe". Final order: stock-portfolio-analyzer, 2048-wildtile, fitness-center-management, tic-tac-toe.
6. Leave story and skills text untouched.
Update tests/unit/content.test.ts for the new fields (add a failing case for a project missing `year`, and one for a malformed `facts` entry). Build must fail on invalid content (test by temporarily breaking a field, then restore). Verify: `/home` shows four projects, nothing else changed visually, and unit and e2e tests pass.

## Commit 3: "style(hero): enlarge hero and add status badge"
- components/StatusBadge.tsx (server): a circular badge about 8 to 9rem across with the `content.site.status` text, then location and timezone, set on a circle with an inline SVG `<textPath>`, small label style (never below 11px), a centered ✳ glyph. The text ring rotates very slowly with a CSS keyframe (about 40s per turn), disabled under reduced motion. The SVG is `aria-hidden`; a visually hidden sentence carries the same text. Colors from tokens, AA at every depth stop.
- Use it on the landing page: bottom-right on desktop and below the links on mobile, never pushing any of the four links below the fold at 375x667.
- Enlarge the landing hero: the name larger (up to about 11rem on wide screens; wrapping to two lines is fine), tighter leading, tagline slightly larger. Keep the eyebrow, highlighted words and the four links and their behavior exactly as they are.
- Verify: all four links inside the 375x667 viewport; emulated reduced motion stops the rotation.

## Commit 4: "feat(nav): add Get in touch pill"
- In components/SectionNav.tsx add an outlined pill link "Get in touch" to `mailto:` + `content.site.email`: accent border and text, hover fills with accent and switches text to `--water-deep`, at least 44px tall, visible focus ring. Right end of the nav on desktop; on mobile it must not wrap the nav onto a second row (use a compact version if needed). A plain link, separate from CopyEmail.
- Verify: AA contrast in rest and hover states at stops 0 and 4; sensible keyboard order.

## Commit 5: "feat(home): turn projects into a numbered index"
- Rework components/ProjectCard.tsx and components/sections/Projects.tsx in place as an editorial index: an `<ol>` of rows separated by hairlines; each project an `<article>` with a `(01)` style two-digit index in the label style, the title as an `<h3>` in large Fraunces light, the year, the tags (small label style, thin separators), the outcome as body text, and an underlined "View on GitHub ↗" link. Desktop: index and year in a narrow left column, title and outcome in a wide right column. Mobile: stacked.
- Hover and focus-within: title color shifts to `--accent` and a ↗ glyph appears; color change only, no movement, off under reduced motion. Do not render `facts` yet.
- Verify: four rows in the order from content; accent hover contrast at stops 0 and 4.

## Commit 6: "feat(home): add stat strip"
- components/StatStrip.tsx: the four stats from `content.site.stats`, each a large Fraunces value over a small label, separated by hairlines; 2x2 grid on mobile, one row from `sm` up. Markup is a `<dl>` with `<dt>` labels and `<dd>` values. Place it at the top of `/home` before or inside the Story section without breaking section anchors or roman numeral numbering. Static numbers only.
- Verify: nav anchors and numerals unchanged.

## Commit 7: "feat(home): add capability strip"
- components/CapabilityStrip.tsx: a slow horizontal ticker of the skill names in `content.skills` (Languages and Tools categories, deduplicated), label style, separated by ✳, placed once between Projects and Experience. Wrap it in `aria-hidden="true"` (the Skills section already carries the information). CSS-only translate loop of about 60s, paused on hover, fully static under reduced motion, `overflow: hidden` so it never causes horizontal page scroll, no layout shift.
- Verify: loops with no visible jump; contrast at stops 0 and 4.

## Commit 8: "feat(theme): add press D to dive shortcut"
- In components/DepthSlider.tsx add a `keydown` listener on `window` (added and removed in an effect): `d` moves one stop deeper (clamped), `Shift+D` one stop shallower, through the slider's existing change path so state, CSS variables and localStorage stay in sync. Ignore the key with any modifier other than Shift, when the target is an input, textarea, select or contenteditable element, or when the event was default-prevented.
- Show a small "Press D to dive" label by the slider only on wide, hover-capable devices (hidden below `sm` and under `(hover: none)`); add `aria-keyshortcuts="D"` and mention the shortcut in the slider's accessible description. The hint never covers body text or controls.
- Verify in a production server: D steps through all five stops and stops at the deepest; Shift+D steps back; typing "d" in a temporary console-created input does nothing; the depth persists across reload; the slider's own keyboard operation is unchanged.

## Commit 9: "feat(home): show key figures on project rows"
- In components/ProjectCard.tsx render `project.facts` when present as a `<dl>` under the outcome: small label above a `font-mono` value (system monospace stack, no font package), 2 columns on mobile and 4 from `md`, hairline top border. Rows without facts look as before. Long values such as "NVIDIA +26,907.8%" must wrap, not overflow. No charts, no animation.
- Verify: the stock row shows its four figures exactly as in content; other rows unchanged; contrast at stops 0 and 4.

## Audit, then an optional commit 10: "fix(style): polish redesign after audit"
Run a production build and server and check `/` and `/home` at 375x667, 768 and 1280:
1. Layout: no horizontal scroll; nothing clipped or overlapping (badge, slider and hint, pill, ticker); the fixed slider never covers a focused element when tabbing through `/home`.
2. Contrast: `npm run check:contrast` passes; compute contrast at depth stops 0, 2 and 4 for the badge, pill (rest and hover), index rows (rest and hover), stat strip, ticker and key figures; lowest ratio per element must be at least 4.5:1.
3. Keyboard: logical tab order, visible focus everywhere, skip link works, D and Shift+D work and are ignored while typing.
4. Reduced motion emulated: badge, ticker and ripples static or off; slider and shortcut still work.
5. JavaScript disabled: both pages render all content and the landing links work.
6. Content: four projects in the intended order; every repo link returns 200 (plain HTTP check); stats and facts match content.json exactly; no placeholder text.
7. Bundle: gzipped script size per page versus the earlier ~177 KB on `/` and ~175 KB on `/home`; say whether the redesign added meaningfully.
If anything fails, fix it in one small commit with the message above and rerun the failed checks. If everything passes, make no commit. Also add to tests/e2e/smoke.spec.ts, in this commit or the optional one, a check that the "Press D to dive" shortcut changes `data-depth` and that `/home` shows four project rows; if you add it, make it its own commit "test: cover redesign in smoke test" instead.

## Final report
`git log --oneline -11`, `git status --short`, a table of the seven audit checks with pass or fail and numbers, per-width results, anything you deviated from, and what you could not verify (such as real touch devices or other browsers).
```
