# Pool Portfolio

Personal portfolio website for Adam Abutaleb, an aspiring quant developer and software engineer. A recruiter can reach the resume in one click from the landing page and any project in two. The visual theme is a swimming pool from daylight to night, in an editorial style.

## Pages

| Route         | What it is                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------- |
| `/`           | Landing page: name, one-line description and four choices (Continue, Resume, GitHub, LinkedIn) |
| `/home`       | One scrolling page with the sections Story, Projects, Experience, Education, Skills, Connect   |
| `/resume.pdf` | Static PDF served from `public/`                                                               |

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, zod (content validation), Vitest (unit tests) and Playwright with axe (end-to-end and accessibility tests). Fonts are self-hosted through `next/font/google`. There are no third-party trackers.

## Requirements

- Node.js 22

## Getting started

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Script                   | What it does                                                      |
| ------------------------ | ----------------------------------------------------------------- |
| `npm run dev`            | Starts the development server                                     |
| `npm run build`          | Creates a production build                                        |
| `npm run start`          | Serves the production build                                       |
| `npm run lint`           | Runs ESLint                                                       |
| `npm run typecheck`      | Type-checks the project with `tsc --noEmit`                       |
| `npm run format`         | Formats all files with Prettier                                   |
| `npm run format:check`   | Checks formatting with Prettier without edits                     |
| `npm test`               | Runs the Vitest unit tests                                        |
| `npm run test:e2e`       | Runs the Playwright tests against a production server (port 3100) |
| `npm run check:contrast` | Checks WCAG AA contrast for every depth stop                      |

The end-to-end tests start `npm run start`, so run `npm run build` first. Install the browser once with `npx playwright install chromium`.

## Project layout

- `app/`: routes, root layout, global CSS (theme tokens live in `app/globals.css`) and the Open Graph image
- `components/`: shared components; `components/sections/` has one file per section of `/home`
- `content/`: `content.json` (all site copy), `schema.ts` (zod schema), `index.ts` (validated, typed export)
- `theme/depth.ts`: the depth stops and the functions that apply and read them
- `scripts/`: Node scripts, such as `check-contrast.ts`
- `tests/unit/`: Vitest tests; `tests/e2e/`: Playwright tests
- `public/`: static files, including `resume.pdf`
- `docs/`: specs, deployment notes and the prompts used to build the site

## Editing content

All copy lives in `content/content.json`. Components never hardcode text. The file is validated against `content/schema.ts` when the site is built, so a missing or malformed field fails the build with the path of the problem.

To add a project, append an object to the `projects` array:

```json
{
  "slug": "my-project",
  "title": "My Project",
  "outcome": "One or two sentences describing what it does and what it showed.",
  "tags": ["Python", "SQL"],
  "year": "2026",
  "repoUrl": "https://github.com/adam-abutaleb/my-project",
  "facts": [{ "label": "Rows", "value": "10,000" }]
}
```

`facts` and `demoUrl` are optional. `slug` must be lowercase kebab-case. The schema allows at most four projects, so a fifth also needs `.max(4)` raised in `content/schema.ts`. The counts in `site.stats` (for example "Projects") are plain text in `content.json` and are not computed, so update them by hand. To replace the resume, overwrite `public/resume.pdf`.

## How the depth theme works

The slider at the bottom right moves between five stops, from a cream "shallow end" to an indigo "deep end", and doubles as light and dark mode. Each stop is a set of CSS variables defined in `theme/depth.ts`; `applyDepth` writes them onto the root element. The choice is stored in `localStorage` under `depth`, and a small inline script in `app/layout.tsx` applies it before first paint so the page does not flash. With nothing stored, the system color scheme picks the shallow or deep end. Pressing D moves one stop deeper and Shift+D one stop shallower.

## Accessibility and performance

Targets:

- WCAG AA contrast at every depth stop, enforced by `npm run check:contrast` and a unit test
- Semantic HTML, a skip link, visible focus and keyboard-operable controls
- axe checks on `/` and `/home` at the lightest and darkest stops, in the Playwright tests
- Click ripples and CSS motion are off under `prefers-reduced-motion: reduce`
- Lighthouse mobile: Performance 90 or higher, Accessibility 95 or higher
- Initial JavaScript under 150 KB gzipped

Security headers (a Content-Security-Policy, HSTS, `X-Frame-Options` and others) are set in `next.config.ts`.

## Deployment

See [docs/DEPLOY.md](docs/DEPLOY.md).
