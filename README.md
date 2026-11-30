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
- Geist and Instrument Serif (via `next/font`)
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

## Current implementation (November 2026 redesign)

The site follows the November 2026 redesign, an editorial bento layout. Its "Hub Match" look (indigo-to-teal hero, light cards, Inter, automatic dark mode) is shared with the [Project Hub](https://knarf24.github.io/project-hub/).

### Homepage structure

Home (hero) → About (about card + "Let's connect" card) → Education → Work experience (cards) → Selected work → Tools → Contact (mail-app form + direct contact card). The floating pill menu (`components/section-nav.tsx`) highlights the section in view.

**Selected work** shows the six strongest projects (`components/projects/selected-work.tsx`): three case studies (`/projects/[slug]`), EtenMall (labelled "In development"; its card opens the public demo in a new tab) and two live apps from the Project Hub (`/apps/[slug]`), with "See all projects" linking to the hub. Each card shows a picture, category and date chips, and a chevron that expands a summary. App pages use the write-ups in `data/hub-writeups.ts`, taken from each app's README; a hub app without a write-up still gets a page from its GitHub description.

### Project Hub connection

The live apps in **Selected work**, their `/apps/[slug]` pages and the live-app count in the hero stats come from the hub's `projects.json` (`lib/hub-projects.ts`), re-fetched at most every 6 hours (falling back to the GitHub API, then to just the hub link). An app appears when its GitHub repo is public, has a description and a Website URL; the `featured` topic puts it first and `hide-from-showcase` hides it. Screenshots live in `public/images/hub/<repo>.webp`; apps without one get a gradient title tile. Set `HUB_DATA_URL` to point at a local copy for offline development. The August 2026 specification and plan under `docs/superpowers/` are historical (see `AGENTS.md`).

### Routes

- `/` — homepage
- `/projects` — filterable project archive, in the approved project order
- `/projects/[slug]` — case studies: `shopaccess-ai`, `triage360`, `horizon-desk`, `streetwise`. EtenMall has `caseStudyPage: false`: no page here; its card leads into the app
- `/resume` — embedded résumé viewer with open and download actions; the PDF is served at `/resume/Frank_Dumoluhle_Ncube_Resume.pdf` (URL kept stable when the file is replaced)

### Project hierarchy

Order comes from `featuredOrder` in `data/` and is used on the homepage, the archive and the previous/next links (which skip projects without a case-study page):

1. **ShopAccess AI** — flagship: completed hackathon prototype, largest tile, real mock-mode screenshots, demo-video link, passphrase-protected hosted demo
2. **Triage360** — supporting tile
3. **Horizon Desk** — supporting tile (team photo, labelled as such)
4. **EtenMall** — "In development"; archive card with a labelled sample-store screenshot and **Try live demo** as its only action (no case-study page). Controlled by `etenMallDemoEnabled` in `data/etenmall.ts`: now `true`: the button opens the public demo at `https://app.etenmall.com/demo` (set it to `false` to show "Coming soon" again). Its source repository is private
5. **Streetwise** — archive only, labelled "Archived prototype"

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
