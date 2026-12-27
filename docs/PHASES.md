# Phases, tasks and pass criteria
"Auto" is checked by `node scripts/verify-phase.mjs N` (includes all earlier phases). "Manual" is checked in the browser.
A phase passes only when both pass and the user runs `/approve-phase`.

## Phase 0: Foundation
- P0.1 Create the React + Vite + TypeScript + Tailwind project by writing its files directly. Do not run a scaffolder in this folder (it can delete or overwrite the setup files). `package.json` needs a `build` script that type-checks. Add `.gitignore` (node_modules, dist, .env*).
- P0.2 Design tokens, self-hosted fonts, background layers (gradient, dot grid, noise).
- P0.3 Typed content files in `src/content/` (projects in `src/content/projects.ts`, each with a `slug`) with marked placeholders.
- P0.4 `git init`, add `.env.example` (variable names only), first commit after the user agrees.
- **Auto:** project files exist; build passes.
- **Manual:** background and fonts look right.

## Phase 1: Core sections
- P1.1 Navbar, mobile menu, skip link, footer.
- P1.2 Hero.
- P1.3 Static branched pipeline with `event_id` (no animation).
- P1.4 Services with FAQ accordion.
- P1.5 Work grid (3-4 projects, role and status on each).
- P1.6 Stack, Process, About.
- **Auto:** sections `architecture, services, work, stack, process, about` exist; 3-4 project slugs; `event_id` present.
- **Manual:** order is Hero, Pipeline, Services, Work, Stack, Process, About (Contact follows in Phase 2); keyboard-only pass; no sideways scroll at 320px.

## Phase 2: Case studies and contact
- P2.1 `/projects/:slug` with shareable URL, Back button, focus handling.
- P2.2 Pre-render one HTML file per route with its own title and Open Graph tags; real `404.html`.
- P2.3 Web3Forms form: labels, errors, honeypot `botcheck`, sending/success/failure, `mailto:` fallback.
- P2.4 `/privacy` page: processor, data stored, retention period, deletion requests.
- **Auto:** `contact` section; Web3Forms endpoint, key variable and honeypot; `dist/404.html`, `dist/privacy/index.html`, a page for every project.
- **Manual:** direct visit and refresh of a project URL; a real test message arrives; failure keeps the typed text; retention setting matches the policy.

## Phase 3: Launch
- P3.1 Real content and images replace every placeholder.
- P3.2 SEO: descriptions, canonical URLs, OG image, favicon, `robots.txt`, `sitemap.xml`, `Person` structured data.
- P3.3 `public/_headers` security headers.
- P3.4 Push to GitHub and deploy to Cloudflare Pages (user signs in and approves): build `npm run build`, output `dist`, set `VITE_WEB3FORMS_KEY` and `NODE_VERSION=22` in the Pages variables, then custom domain and uptime monitor.
- **Auto:** no `[PLACEHOLDER`; `_headers`, `robots.txt`, `dist/sitemap.xml`; `og:image`; initial JS 150KB gzipped or less.
- **Manual:** Lighthouse mobile 90+ in all four (LCP 2.5s, CLS 0.1); link previews; Chrome, Firefox, Safari/Edge; CV has no private data; unknown URL returns 404.

## Phase 4: Depth
- P4.1 Drawer transitions with `motion`.
- P4.2 Pipeline "Simulate Demo Event", labeled as a frontend simulation, fake data, no network call.
- P4.3 Project filters (only with 4 or more projects).
- **Auto:** `motion` installed; no `framer-motion` or `gsap`.
- **Manual:** keyboard and mobile QA; reduced motion; simulation sends no requests.

## Phase 5: Effects (optional, one at a time)
- P5.1 Scroll reveals and card tilt.
- P5.2 Canvas constellation with pause button.
- P5.3 Command palette.
- P5.4 Scramble text, magnetic buttons, desktop-only Lenis.
- **Auto:** `prefers-reduced-motion` handled; JS budget still met.
- **Manual:** each effect keeps Lighthouse 90+, otherwise remove it. A skipped task is marked `[-]`.
