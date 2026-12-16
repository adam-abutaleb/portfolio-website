# M2 Prompt: Content and Layout (Commits 6 to 8)

Paste everything inside the code block into Claude Code, from the repo root. It builds the whole milestone as three separate commits, in order.

**Before you paste:** replace the `{{...}}` block under "Content data" with your real content. CLAUDE.md forbids inventing facts about you, so Claude will stop and ask if the block is still a placeholder. Everything else is ready.

**Run [m1-prompt.md](m1-prompt.md) first.** Repo state expected: M0 and M1 commits (8 commits total), a clean `git status`, Node v22.

```
You are building the M2 (Content and layout) milestone of a personal portfolio site, as exactly three commits (6, 7, 8). Read CLAUDE.md first and follow it. The full spec is docs/portfolio-mvp-spec.md and the prompt list is docs/claude-code-prompt-playbook.md (M2 section). M0 created the empty-file skeleton and M1 scaffolded the app.

## Rules for the whole milestone
- Make exactly three commits, in order, using the exact commit messages given. One logical change per commit; do only what that step lists.
- Fill the existing empty skeleton files in place. Never create duplicates, rename or move them. The only new files allowed are `app/home/page.tsx` (commit 8) and the dependency changes named below. If something else seems needed, stop and ask.
- Before each commit run `npm run format:check`, `npm run lint`, `npm run typecheck` and `npm run build`. All must pass. Run `npm run format` first if only formatting fails. Never commit a red build.
- End every commit message with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- Never commit secrets, .env files, commented-out code or stray console.log. Do not commit `AGENTS.md` if `next dev` regenerates it; delete it.
- Do NOT push, deploy or touch git remotes. I will push.
- Do not invent facts about me (employers, metrics, degrees, dates). Use only the content data below.
- Tailwind is v4: there is no `tailwind.config` file. Theme mapping goes in `@theme inline` inside `app/globals.css` (the existing `--font-sans` / `--font-display` mapping lives there already).
- Stop after commit 8 and give me a short report (see the end).

## Step 0: Check state (no commit)
Confirm `git status` is clean, you are on main, and `git log --oneline` shows the five M1 commits. Confirm `content/schema.ts`, `content/content.json`, `content/index.ts` and `components/SectionNav.tsx` exist and are 0 bytes, and that `app/home/.gitkeep` exists. If not, stop and tell me.
Then read the "Content data" block below. If it still contains `{{`, stop and ask me for the real content instead of making any up.

## Content data
{{PASTE YOUR REAL CONTENT HERE:
- site: name, tagline (one line), email, github URL, linkedin URL (resumePath is "/resume.pdf")
- story: 100 to 150 words as paragraphs, plus the target roles list
- projects (3 max): slug, title, one-line outcome containing a real number, tags, repoUrl, optional demoUrl. At least one shows performance, numerical or systems work.
- experience: role, org, start, end ("Present" allowed), 2 impact bullets each
- education: degree, school, start, end, 3 to 5 relevant courses, honors
- skills: categories (Languages, Systems, Data/Quant, Tools), each skill with name and learnedFrom (one of Coursework, Internship, Project, Self-taught)}}

## Commit 6: "feat(content): add content schema and content.json"
- Add the dependency `zod` (the only new dependency in this milestone).
- Fill `content/schema.ts` with a zod schema covering: site (name, tagline, email, github, linkedin, resumePath), story (paragraphs[], targetRoles[]), projects[] (slug, title, outcome, tags[], repoUrl, demoUrl optional), experience[] (role, org, start, end, bullets[]), education[] (degree, school, start, end, courses[], honors[]), skills[] (category, items[] each with name and learnedFrom: "Coursework" | "Internship" | "Project" | "Self-taught"). Validate emails and URLs, require non-empty strings and non-empty arrays where the spec requires them (projects max 3). Export the schema and inferred types (e.g. `Content`, `Project`, `Skill`).
- Fill `content/content.json` using exactly the content data above.
- Fill `content/index.ts`: import the JSON with the `@/*` alias, parse it with the schema, export the typed content. Invalid content must throw with a readable message that names the failing field.
- Do not render anything.
- Verify: lint, typecheck, build pass. Then prove invalid content fails the build: temporarily import `content` in `app/page.tsx`, break one field in content.json (e.g. an invalid email), confirm `npm run build` fails with a clear error, then revert BOTH the break and the temporary import. `git diff` must show neither before you commit.

## Commit 7: "feat(theme): add CSS variable tokens and Tailwind mapping"
- In `app/globals.css`, define `:root` tokens for the shallow-end palette: `--water`, `--water-deep`, `--surface`, `--text`, `--muted`, `--accent`. Bright aqua and white tones with dark text. Keep body text and `--muted` on `--surface` at WCAG AA (4.5:1) contrast; check the ratios and tell me the numbers.
- Map each token in the existing `@theme inline` block as a color (`--color-water: var(--water)` and so on) so utilities like `bg-water`, `bg-surface`, `text-text`, `text-muted`, `text-accent` exist.
- Apply the body background and text color using the tokens. Keep the existing font mappings.
- Hex values live only in `:root`. Do not hardcode hex anywhere else. The inline hex in `app/icon.svg` is fine.
- Update the placeholder page only enough to show token colors are applied (e.g. token utility classes on the existing text).
- Do not add the slider, gradients, dark mode or any component.
- Verify: format:check, lint, typecheck, build pass; the placeholder renders with token colors (check the built CSS or run dev and fetch the page).

## Commit 8: "feat(home): add page shell and section anchors"
- Create `app/home/page.tsx` and delete `app/home/.gitkeep` in the same commit. It is a server component (default export, as Next requires) with semantic landmarks: `header` (containing the nav), `main id="main"` (the layout's skip link targets it), and `footer`. Inside main, six `<section>` elements with ids `story`, `projects`, `experience`, `education`, `skills`, `connect`, each with an `<h2>` and a "Coming soon" stub. Give each section `aria-labelledby` pointing at its heading and `scroll-margin-top` so the sticky nav never covers the heading.
- Fill `components/SectionNav.tsx` as a sticky nav (`<nav aria-label="Sections">`) with real `<a href="#id">` links to the six anchors, visible focus styles, and token colors. Export the section list (id and label) from this file so the page and nav share one source. Do not use `"use client"`.
- Smooth scrolling: in `app/globals.css` add `html { scroll-behavior: smooth }` and disable it inside `@media (prefers-reduced-motion: reduce)`.
- Use the footer for the site name from content (import `content`); no other copy is hardcoded except the section labels and "Coming soon" stubs.
- Do not touch `app/page.tsx` (the landing page is a later commit). Do not add real section content.
- Verify: format:check, lint, typecheck, build pass; `/home` appears as a static route in the build output; run dev, fetch `/home` and confirm all six ids exist; confirm the nav links are keyboard reachable in DOM order after the skip link.

## Final report (after commit 8)
Print: `git log --oneline`, the output of `git status` (should be clean), the contrast ratios from commit 7, the route table from the build output, and anything you deviated from or could not verify.
```

## What done looks like

| Check | Expected |
|---|---|
| `git log --oneline` | M0 and M1 commits plus 3 new commits (6, 7, 8), in order |
| `npm run build` | Passes; `/` and `/home` are static routes |
| Invalid content | Build fails with a clear error (verified, then reverted) |
| `git status` | Clean |
| Not done by Claude | Push (that's for you) |
