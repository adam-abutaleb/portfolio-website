# M3b Prompt: Editorial Restyle (Commits 14a and 14b)

Paste everything inside the code block into Claude Code, from the repo root, in a fresh session. Run it before [m4-prompt.md](m4-prompt.md).

Repo state expected: commits 1 to 14 done, a clean `git status` apart from an untracked `AGENTS.md` and `public/resume.pdf` (leave both alone), Node v22.

```
You are doing the M3b (Editorial restyle) milestone of a personal portfolio site, as exactly two commits (14a and 14b). Read CLAUDE.md first, especially "Visual style", and follow it. Also read docs/portfolio-mvp-spec.md sections 4.1 to 4.3. The look is inspired by omaribrahim.me: match its STYLING only. Do not copy its copy, illustrations, section names ("Plate", "the ridge", etc.) or project names, and add no image assets.

## Rules for the whole milestone
- Exactly two commits, in order, with the exact messages below. One logical change per commit.
- Edit existing files in place. No new files, no new dependencies. If something else seems needed, stop and ask.
- Before each commit run `npm run format:check`, `npm run lint`, `npm run typecheck` and `npm run build`. All must pass. Never commit a red build.
- End every commit message with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- No secrets, commented-out code or stray console.log. Do not commit `AGENTS.md` or `public/resume.pdf` (they belong to other steps; use `git add` on named files only, never `git add -A`).
- Do NOT push or touch remotes.
- Do not invent facts about me. Any new copy must be generic and non-factual, and goes in content.json.
- Keep behavior the same. Keep server components (only CopyEmail is a client component). Tailwind token classes only; hex values live only in `:root` in app/globals.css. Keep visible focus styles, the skip link, reduced-motion handling and AA contrast (muted text on surface must stay at 4.5:1 or better; report the ratios).

## Step 0: Check state (no commit)
Confirm you are on main and `git log --oneline` shows "style: make home responsive at 375, 768 and 1280" on top. Read app/globals.css, app/layout.tsx, app/home/page.tsx, components/SectionNav.tsx, every file in components/ and components/sections/, and content/schema.ts. If anything is off, stop and tell me.

## Commit 14a: "style(theme): retune tokens to dusk palette and editorial type"
- app/layout.tsx: replace Inter and Space Grotesk with `Fraunces` (variable, weights including 300, italic style too), `Hanken_Grotesk` and `Michroma` from `next/font/google`, exposed as CSS variables, `display: "swap"`. Update the `<html>` className accordingly. Keep the skip link, metadata and everything else; the skip link's colors may use tokens.
- app/globals.css: re-value the `:root` tokens to the night palette: `--water-deep` #11123a, `--text` #f2ecdb, `--accent` #ffb7a0; add `--accent-soft` #ffd3c0; choose `--surface` (a slightly lighter indigo than `--water-deep`, close to #17184a), `--water` (a purple-indigo for the gradient top, e.g. around #2b1f6b) and `--muted` (a soft lavender-grey that passes 4.5:1 on `--surface`). Map `--accent-soft` in `@theme inline` as `--color-accent-soft`. Map fonts: `--font-sans` to Hanken Grotesk, `--font-display` to Fraunces, and add `--font-label` for Michroma. Keep the existing color mappings and the smooth-scroll rules.
- Base styles in globals.css: body uses Fraunces weight 300 at about 17px with comfortable line height; headings use Fraunces 300 with negative letter-spacing; add a small reusable class (for example `.label`) for Michroma uppercase, tracking about 0.2em, size 11px or larger, used for nav and counters. Use Tailwind `@layer` or `@utility` as appropriate in Tailwind v4.
- Do not touch components yet. The page will look partly unstyled-for-layout; that is expected.
- Verify: format:check, lint, typecheck, build pass. Report contrast ratios for text, muted and accent on surface and on water-deep.

## Commit 14b: "style(home): restyle home to editorial layout"
- content/schema.ts and content/content.json: add optional `site.eyebrow` (string) and `site.highlights` (string array, words that appear inside `site.tagline`). Fill content.json with a short lowercase eyebrow (for example "hi, my name is") and highlights taken from my existing tagline. Do not change any existing field. Landing (a later commit) will use them; here you only add the fields and make sure the build still validates.
- components/SectionNav.tsx: sticky header with the site name (Fraunces) at left and the six section links in the label style with roman numerals derived from index (II to VII, or I to VI: your call, but consistent), plus a "Résumé ↗" link to `content.site.resumePath` that opens in a new tab with `rel="noopener noreferrer"`. Keep it one horizontally scrollable row on mobile, keyboard operable, with visible focus. The nav background uses tokens with a little transparency and blur.
- app/home/page.tsx: section shells get a large Fraunces light `<h2>` (responsive clamp, about 3rem on mobile up to 6rem on desktop, tight tracking), a label-style roman numeral above it, and a hairline top border between sections. Footer: site name plus a "Back to top ↑" link to `#main`'s top (use the existing anchor approach).
- Story: larger readable serif paragraphs, narrow measure, target roles as an italic accent-colored line.
- Projects: no boxed cards. Each project is an `<article>` separated by hairlines, with a label-style counter ("01 / 03", derived from index), a large Fraunces title in `accent-soft`, the outcome, tags as small label-style text separated by dividers, and repo/demo as underlined text links with a ↗ glyph (glyph hidden from screen readers, accessible names kept).
- Experience and Education timelines: keep the `<ol>` semantics. Date range in label style, role/degree in Fraunces `accent-soft`, org or school in Hanken Grotesk, bullets in body serif; a thin vertical hairline instead of heavy markers.
- Skills: category headings in label style; skill chips become text with hairline underlines or thin outlines; keep the learned-from reveal exactly as it works now (hover, focus and tap).
- Connect: large email link (underlined, breaks safely on small screens), CopyEmail as a text button, LinkedIn, GitHub and Resume as underlined arrow links. Keep the `download` attribute on the Resume link.
- Backdrop: the gradient is commit 17, so do not add it here. Use a flat `--water-deep` body background.
- Do not change behavior, add features, add images, or touch app/page.tsx.
- Verify: format:check, lint, typecheck, build pass; `/home` still a static route; fetch `/home` and confirm the six ids, the nav links and the Résumé link; check 375, 768 and 1280 px with a headless or built-in browser: no horizontal scroll (scrollWidth equals viewport width, minus scrollbar). Say plainly what you could not verify.

## Final report
Print `git log --oneline -4`, `git status --short` (only AGENTS.md and public/resume.pdf may remain untracked), the route table, the contrast ratios, the per-width results, and anything you deviated from or could not verify.
```
