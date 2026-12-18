# M4 Prompt: Landing and Resume (Commits 15 and 16)

Paste everything inside the code block into Claude Code, from the repo root, in a fresh session.

**Run [m3b-restyle-prompt.md](m3b-restyle-prompt.md) first.** Repo state expected: commits 1 to 14b done, `git status` clean apart from an untracked `AGENTS.md` and (if you copied your PDF there) `public/resume.pdf`.

```
You are building the M4 (Landing and resume) milestone of a personal portfolio site, as exactly two commits (15 and 16). Read CLAUDE.md first (especially "Visual style") and follow it. The spec is docs/portfolio-mvp-spec.md (sections 4.1, 4.3 and 5a).

## Rules for the whole milestone
- Exactly two commits, in order, with the exact messages below. One logical change per commit.
- Edit existing files in place. The only new file allowed is `public/resume.pdf` (commit 16), and it may already exist untracked. No new components, no new dependencies. If something else seems needed, stop and ask.
- Before each commit run `npm run format:check`, `npm run lint`, `npm run typecheck` and `npm run build`. All must pass. Never commit a red build.
- End every commit message with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- No secrets, commented-out code or stray console.log. Never `git add -A`; add named files only. Do not commit `AGENTS.md`.
- Do NOT push, deploy or touch remotes.
- Do not invent facts about me. All copy comes from `@/content` (`content.site`). The only hardcoded text allowed is the four link labels: "Continue on the site", "Resume", "GitHub" and "LinkedIn", and screen-reader hints.
- Server components only. Tailwind token classes only, no hex. Visible focus styles on every link.
- No gradient backdrop, ripples, slider or animation (later milestones). Flat `--water-deep` background is fine.

## Step 0: Check state (no commit)
Confirm you are on main and `git log --oneline` shows "style(home): restyle home to editorial layout" on top. Read app/page.tsx, app/layout.tsx (the skip link target), content `site` block, components/SectionNav.tsx and app/globals.css so the landing page matches the new style. Check whether `public/resume.pdf` exists and whether it is tracked. Report that in one line. If anything is off, stop and tell me.

## Commit 15: "feat(landing): add landing page with four choices"
- Replace the placeholder in `app/page.tsx` (default export). Semantic markup: `<main id="main">` (match the layout's skip-link target), a small italic lowercase eyebrow from `content.site.eyebrow` (skip it if the field is missing), an `<h1>` with `content.site.name` set very large in Fraunces light with tight negative tracking (about 4rem on a 375px screen up to 8rem or more on desktop; allow the name to wrap onto two lines), and a `<p>` with `content.site.tagline` where every word listed in `content.site.highlights` is wrapped in an `<em>` styled italic with the accent color (write a small helper in the same file that splits the tagline safely; no dangerouslySetInnerHTML).
- Four real `<a>` links, equal visual weight, in a `<nav aria-label="Primary choices">`: "Continue on the site" → `/home` (use `next/link`, arrow ↓ or →), "Resume" → `content.site.resumePath`, "GitHub" → `content.site.github`, "LinkedIn" → `content.site.linkedin`. The last three open in a new tab with `target="_blank"` and `rel="noopener noreferrer"` and show a ↗ glyph. Resume has NO `download` attribute. Hide glyphs from screen readers (`aria-hidden`) and add `sr-only` "(opens in a new tab)" text to the new-tab links.
- Style the links as underlined text (Hanken Grotesk, readable size, thick accent underline with offset, hover and `focus-visible` states), not boxed buttons. Each link has at least a 44px tall hit area.
- Layout: `min-h-dvh`, content aligned left on desktop and mobile with generous padding, the four links in a 2x2 grid on mobile and one row from `sm` up. All four must be visible without scrolling on 375x667.
- Do not touch /home, the nav, the layout or content (beyond reading it).
- Verify: format:check, lint, typecheck, build pass; `/` is a static route. Run a production server, fetch `/` and confirm the four hrefs and that the page needs no JS (links are plain anchors). Check 375x667, 768 and 1280 in a headless or built-in browser: all four links in the viewport at 375x667 and no horizontal scroll. Report contrast for the accent text on the background. Say plainly what you could not verify.

## Commit 16: "feat: add resume.pdf and wire resume links"
- If `public/resume.pdf` exists and starts with `%PDF`, use it unchanged. If it does not exist, generate a small valid placeholder PDF (a single page saying it is a placeholder) with a throwaway script outside the repo and no dependency, and tell me clearly in the report that it is a placeholder.
- Delete `public/.gitkeep` in the same commit if it exists.
- Confirm the landing link (new tab, no download) and the Connect link (keeps `download`) and the nav Résumé link all use `content.site.resumePath`, whose value is exactly `/resume.pdf`. Change code only if one does not.
- Do not edit or rename the PDF.
- Verify: format:check, lint, typecheck, build pass; with a running server request `/resume.pdf` and confirm 200, `application/pdf`, a body starting with `%PDF`, and size under about 1 MB.

## Final report
Print `git log --oneline -5`, `git status --short`, the route table, the commit 15 per-width results, whether `public/resume.pdf` was mine or a placeholder (and its size), and anything you deviated from or could not verify.
```
