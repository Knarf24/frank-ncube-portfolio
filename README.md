# Frank Ncube portfolio

Personal portfolio for Frank Ncube, a Computer Information Sciences student focused on software engineering, AI systems, cloud tools, and product development.

This repository contains the production implementation of the portfolio, built from the approved design specification and implementation plan in `docs/superpowers/`.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Motion for React
- Lucide React
- Cinzel, Alegreya Sans and Geist Mono (via `next/font`)
- Vitest + React Testing Library
- Playwright
- Vercel deployment target

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Verification

```bash
npm run lint
npm run test:run
npm run build
npm run test:e2e
```

- Vitest + React Testing Library cover unit and component behavior.
- Playwright covers Chromium, Firefox, and WebKit locally, against the dev server.
- In CI (`CI=true`) Playwright runs against the **production build** served by `next start`, so the tested output is what ships. `playwright.config.ts` chooses the server.
- GitHub Actions runs the lint, unit, build and Chromium E2E gate on pull requests and pushes to `main`.
- To reproduce CI locally: `npm run build && CI=true npx playwright test --project=chromium`.

## Current implementation (FRANK.OS terminal portfolio)

The homepage is a dark, keyboard-accessible terminal-style portfolio. Recruiters can enter commands, select quick-start commands, or use the command history keys. The traditional portfolio is an illustrated night city at `/classic`.

### Terminal commands

- `help` — list available commands
- `about` / `whoami` — introduction and background
- `projects` — six curated projects
- `hub` — open the full [Project Hub](https://knarf24.github.io/project-hub/)
- `experience`, `education`, `skills`, `certifications` — explore portfolio information
- `resume` — open or download the résumé
- `contact` — email, GitHub and LinkedIn
- `classic` — open the traditional portfolio
- `clear` — clear the terminal output

The terminal includes a visible help guide, clickable quick-start commands, unknown-command guidance, and up/down command history. The homepage location display is United States.

### Selected projects and Project Hub

The terminal's `projects` command uses the same curated homepage selection as the previous portfolio: two case studies (ShopAccess AI and Horizon Desk), EtenMall, and three live applications (Potluck, TrafficFlow and Security Watch) selected from the Project Hub feed. It does not turn the homepage into a full project catalogue.

The `hub` command and the sidebar link open Project Hub in a new tab. Project Hub remains the growing catalogue. The portfolio reads its `projects.json` feed through `lib/hub-projects.ts`, re-fetching at most every six hours and falling back to the GitHub API if the feed is unavailable. New eligible public repositories can appear without manually adding them to the curated homepage. Eligibility requires a public, non-archived, non-fork repository with a description and Website URL; the `featured` topic sorts an app first and `hide-from-showcase` excludes it.

### The night city (`/classic`)

`/classic` is one page of ordinary sections under painted night scenes: a stone passage inspired by Great Zimbabwe, a line of light from a Zimbabwean town to an American college for the story, and a city map for the projects. Every other page uses the same colours, type and header.

- `app/night.css` — the header, buttons and sketched lines used on every page, then the sections of `/classic`. Colours are in `app/globals.css`, one for each kind of project.
- `components/night/` — the sections. `sketch.tsx` draws the pen outlines without JavaScript.
- `data/top-work.ts` — the six projects. A card links to its case study; a normal click opens the short version first.
- `data/story.ts` — the story, in five chapters. Without JavaScript every chapter shows.
- `data/project-map.ts` — the lights and districts on the map. Add a light when a project gets a case study (a unit test checks this). Districts link to `#ai-and-data`, `#web-products`, `#cameras-and-sensors` and `#built-with-a-team` on Project Hub, which has the same map.
- `public/images/night/` — the paintings, each with a `-small` size for phones. Both are served as they are, without the image optimizer.

### Routes

- `/` — FRANK.OS terminal homepage
- `/classic` — traditional portfolio, the night city
- `/projects` — filterable project archive
- `/projects/[slug]` — case studies: `shopaccess-ai`, `triage360`, `horizon-desk`, `etenmall`, `streetwise`. Streetwise remains labelled as an archived prototype. EtenMall links only to its public demo; its homepage card still opens the demo.
- `/apps/[slug]` — Project Hub app case studies in the same layout (glance panel, problem, system, walkthrough, architecture, decisions, limits), from `data/hub-writeups.ts` and `data/app-case-studies.ts`. Screenshots live in `public/images/apps/<slug>/`.
- `/resume` — embedded résumé viewer with open and download actions; PDF remains at `/resume/Frank_Dumoluhle_Ncube_Resume.pdf`

## Content architecture

- Portfolio content lives in typed local data files under `data/`.
- No CMS, database, or authentication in v1.
- Reusable UI lives under `components/`.
- Routes and layouts live under `app/`.

## Security headers

`next.config.ts` sends `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and a framing restriction of `frame-ancestors 'self'` (plus `X-Frame-Options: SAMEORIGIN`) on every response. Framing is limited to the site itself, not blocked, because `/resume` embeds its own PDF. There is deliberately no `script-src` policy: Next.js inlines scripts and a strict policy would need per-request nonces.

## Résumé

The résumé is a static file at `public/resume/Frank_Dumoluhle_Ncube_Resume.pdf`. Replace the file in place to keep the URL. Keep it consistent with the project descriptions in `data/`.

## Environment

`NEXT_PUBLIC_SITE_URL` controls the absolute origin used for canonical URLs, Open Graph metadata, the sitemap, and robots.txt.

- Optional locally — the app falls back to `http://localhost:3000` when unset.
- Required in production — it must be set to the final public portfolio origin so canonical metadata, Open Graph, sitemap, and robots resolve correct absolute URLs.

## CI

GitHub Actions verifies every pull request and push to `main`:

- lint
- unit tests
- build
- Chromium E2E

## Deployment

Vercel is the intended deployment target. Production deployment requires `NEXT_PUBLIC_SITE_URL` to be configured in Vercel to the final deployed origin.
