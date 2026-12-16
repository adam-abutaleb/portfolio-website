# M1 Prompt: Scaffold (Commits 1 to 5)

Paste everything inside the code block into Claude Code, from the repo root. It builds the whole milestone as five separate commits, in order.

**Before you paste:** fill in the four `{{...}}` values in the "Owner details" lines (name, domain). Everything else is ready.

**Run [m0-prompt.md](m0-prompt.md) first.** M1 now builds on top of the M0 skeleton: `CLAUDE.md`, `docs/`, and the empty files and folders. `create-next-app` refuses to run in a folder with unrelated files, so this prompt scaffolds into a temporary subfolder and merges the result in without overwriting anything from M0.

**Repo state expected:** Initial commit, M0 commits 0a and 0b, a clean `git status`, Node v22.24.0.

```
You are building the M1 (Scaffold) milestone of a personal portfolio site, as exactly five commits. Read CLAUDE.md first and follow it. The full spec is docs/portfolio-mvp-spec.md and the prompt list is docs/claude-code-prompt-playbook.md. M0 already created CLAUDE.md, docs/, and an empty-file skeleton (see the ownership table in CLAUDE.md).

## Fixed context
Stack, do not substitute: Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js 22. No Vite, no Express, no UI libraries.
Owner details: Name: {{FULL_NAME}}   Domain: {{DOMAIN or "TBD"}}

## Rules for the whole milestone
- Make exactly five commits, in the order below, using the exact commit messages given. One logical change per commit; do only what that step lists.
- Before each commit run `npm run lint`, `npm run typecheck` (once it exists) and `npm run build`. All must pass. If something fails, fix it before committing; never commit a red build.
- End every commit message with a blank line and: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
- Never commit secrets, .env files, commented-out code or stray console.log.
- Do NOT push, do NOT deploy, do NOT touch git remotes or branches other than main. I will push.
- Stop after commit 5 and give me a short report (see the end).

## Step 0: Check the M0 skeleton (no commit of its own)
1. Confirm `git status` is clean, you are on branch main, and `git log --oneline` shows the M0 commits (0a and 0b). If not, stop and tell me to run M0 first.
2. Do NOT scaffold in the repo root: it holds the M0 skeleton and create-next-app would refuse or clash. Instead scaffold into a temporary folder OUTSIDE the repo (for example `../_next-scaffold`) with: `npx create-next-app@latest ../_next-scaffold --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm`. Do not run git commands inside it (delete its `.git` if it created one).
3. Merge the generated files into the repo root with these rules:
   - Never overwrite or delete anything from M0: CLAUDE.md, docs/, every empty skeleton file, `.gitkeep` files, and README.md (the generated README is discarded; commit 2 rewrites the existing one).
   - Copy everything else (package.json, package-lock.json, tsconfig.json, next.config.*, eslint config, postcss config, next-env.d.ts, .gitignore, public/*, app/layout.tsx, app/page.tsx, app/globals.css, and any favicon) into the root. Folders merge: `app/` and `public/` keep the M0 `.gitkeep` files for now.
   - If a generated file would overwrite an existing non-empty M0 file, stop and report it instead of overwriting.
4. Run `npm install` in the repo root if node_modules is missing, then delete the temporary scaffold folder.
5. Do not commit yet; the next step makes commit 1.

## Commit 1: "chore: scaffold Next.js app with TypeScript and Tailwind"
- Keep the generated project. Remove all default boilerplate: sample page content, default CSS beyond the Tailwind directives, unused SVGs in public/, unused font setup if it is only for the sample.
- `app/page.tsx` renders only a bare placeholder: the text "Pool Portfolio".
- Add the script `"typecheck": "tsc --noEmit"` to package.json.
- Do not add other dependencies or pages.
- Verify: `npm run dev` serves the placeholder (start it, confirm it responds, then stop it), and lint, typecheck, build pass.
- The empty M0 skeleton files must stay empty and untouched. Confirm lint, typecheck and build tolerate them. If an empty file causes an error, do NOT add `export {}` or edit configs to hide it; stop and report the exact error so I can decide.
- `app/home/.gitkeep` and `public/.gitkeep` stay in place (delete a `.gitkeep` only when a real file lands in that folder later). If the generated `public/` svgs are removed, keep `public/.gitkeep`.

## Commit 2: "chore: add prettier, editorconfig and gitignore"
- Add devDependencies: prettier and prettier-plugin-tailwindcss. Add `.prettierrc` (with the tailwind plugin) and `.editorconfig` (utf-8, lf, 2-space indent, final newline).
- Add scripts: `"format": "prettier --write ."` and `"format:check": "prettier --check ."`. Add a `.prettierignore` for .next, node_modules and package-lock.json.
- Make sure `.gitignore` covers node_modules, .next, .env*, *.tsbuildinfo, next-env.d.ts and OS files (.DS_Store, Thumbs.db).
- Run `npm run format` across the repo.
- Make sure the `format`/`format:check` scripts do not choke on the empty skeleton files, and add `docs/` to `.prettierignore` so the spec and prompt documents are not reformatted. Replace README.md with: a one-paragraph project description, requirements (Node 22), and a table of scripts (dev, build, start, lint, typecheck, format, format:check) with what each does.
- Do not change app behavior.
- Verify: format:check, lint, typecheck, build pass.

## Commit 3: "ci: add GitHub Actions for lint, typecheck and build"
- Create `.github/workflows/ci.yml`, triggered on push to main and on pull_request.
- One job on ubuntu-latest: actions/checkout, actions/setup-node (Node 22, npm cache), then `npm ci`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`.
- No test steps yet.
- Verify: the YAML parses (check it with a YAML parser or `npx --yes yaml-lint`), and the same commands pass locally.

## Commit 4: "feat: add base layout, fonts and metadata"
- In `app/layout.tsx`, load two fonts with `next/font/google`: Inter as the body font and a clean display font of your choice (for example Space Grotesk) as the display font. Expose them as CSS variables and map them in the Tailwind theme as `font-sans` and `font-display`.
- Set `metadata`: title "{{FULL_NAME}} | Software Engineer & Quant Developer", a description under 160 characters, `metadataBase` from {{DOMAIN}} (use `http://localhost:3000` if the domain is TBD, and leave a TODO-free note in the commit body), and basic Open Graph and Twitter card fields without an image yet.
- Add a favicon (`app/icon.svg`: a simple water-drop or wave shape).
- Set `<html lang="en">`. Add a skip-to-content link as the first element in body, visually hidden until focused, pointing to `#main`. Wrap the placeholder content in `<main id="main">`.
- Do not add pages, theme tokens or content.
- Verify: lint, typecheck, build pass; the skip link is the first tab stop.

## Commit 5: "chore: deploy hello world to hosting"
- Add `"engines": { "node": ">=22" }` to package.json.
- Create `docs/DEPLOY.md` with exact steps to deploy this repo from main on Vercel (import the GitHub repo, framework preset Next.js, Node 22, build command `npm run build`, no env vars needed) and the alternative of running `npm run build && npm run start` on Render, Fly.io or Railway (port from `PORT`, start command).
- Confirm `npm run build && npm run start` serves the site on localhost (start it, confirm a 200 response, then stop it).
- Do not deploy, add secrets, or create remote config.
- Verify: format:check, lint, typecheck, build pass.

## Final report (after commit 5)
Print: `git log --oneline`, the output of `git status` (should be clean), the first-load JS size from the build output, and anything you deviated from or could not verify. Remind me that the live URL still needs me to push and connect the host.
```

## What done looks like

| Check | Expected |
|---|---|
| `git log --oneline` | Initial commit plus 5 new commits, in order |
| `npm run build` | Passes, one placeholder page |
| `git status` | Clean |
| Docs | In `docs/`, tracked |
| Not done by Claude | Push, hosting, domain (that's for you) |
