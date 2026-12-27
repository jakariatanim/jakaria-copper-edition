# Master Portfolio Blueprint & Design Draft (Final, Revision 3)
> **Purpose:** Architecture and design blueprint for a **100% English-Only** Full-Stack Web Developer portfolio with supporting Business Automation and Meta tracking expertise.
> **Status:** Approved.

---

## 0. Locked Decisions
| Topic | Decision |
| :--- | :--- |
| Lead service | Full-Stack Web Development |
| Audience | Technical recruiters and interviewers first, business clients second |
| Section order | Hero → Pipeline → Services → Work |
| Content editing | Typed data files. No `/admin` CMS or database |
| Hosting | Cloudflare Pages |
| Contact form | Web3Forms |
| Build order | Core site, content and contact form live first; effects later |

---

## 1. Core Identity & Positioning
- **Language:** English only.
- **Primary Focus (70%):** Full-Stack Web Developer (web apps, e-commerce, REST APIs, authentication, databases, performance).
- **Supporting Focus (30%):** Business Automation and Meta tracking (`n8n`, `Make`, WhatsApp/Telegram bots, CRM sync, Meta Pixel and Conversions API).
- **Value Proposition:** One connected solution. Example: a store gets a web app, automated order workflows and reliable conversion tracking.
- **Honesty Rules:**
  - A skill is `Core` only if a linked repository, live demo or explainable client work proves it. Otherwise it is `Working With`.
  - Service cards and the hero never claim more than the stack matrix supports.
  - Unfinished work is badged `In Progress`. Simulations are labeled. No invented metrics, testimonials or clients.
  - Client work is shown only with permission; secrets and customer data are removed from screenshots and workflow exports.

### Success Criteria
- A visitor understands who you are and sees one project within 10 seconds of landing on mobile.
- CV, GitHub and contact are each reachable in one click or tap.
- Every `Core` skill has visible proof.

---

## 2. Visual Design System: `01 · Graphite Copper`
Warm mid-tone slate, restrained matte copper, frosted glass.

### Color Tokens
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-gradient` | `linear-gradient(135deg, #272a32 0%, #363b45 50%, #24272f 100%)` + copper ambient `rgba(240,168,75,0.12)` | Canvas |
| `--glass-surface` | `rgba(255,255,255,0.075)` + `blur(16px)` | Cards, navbar, drawer |
| `--glass-surface-hover` | `rgba(255,255,255,0.12)` | Hover / active |
| `--glass-border` | `rgba(255,255,255,0.16)` | Decorative hairlines only |
| `--control-border` | `rgba(255,255,255,0.55)` | Inputs and controls that need a visible boundary (3:1) |
| `--ink-primary` | `#f7f6f2` | Headings, primary text |
| `--ink-muted` | `rgba(247,246,242,0.88)` | Body copy |
| `--ink-soft` | `rgba(247,246,242,0.82)` | Labels, metadata |
| `--accent` | `#f0a84b` | CTAs, focus rings, pulses, large highlights |
| `--accent-ink` | `#1b1d22` | Text on copper buttons |
| `--status-live` | `#4ade80` | Availability dot only (always paired with text) |

**Contrast rules**
- Do not use `--accent` for small text on glass surfaces (it can drop to about 3.2:1 over hover + ambient glow). Use ink colors; keep copper for underlines, icons and large text.
- Re-test on the rendered page, including canvas lines behind glass.
- Provide a solid fallback where `backdrop-filter` is unsupported.

### Background Layers
1. Slate gradient.
2. Dot matrix (`32px` grid, edge fade).
3. `Canvas 2D` signal constellation (Phase 5): hub nodes, cursor connections, data pulses. Capped node count and device pixel ratio; pauses when the tab is hidden or the canvas is off screen; static on mobile and reduced motion; visible **Pause motion** control.
4. Tiled noise PNG (`~5KB`, opacity `0.04–0.06`).

### Typography
- **Headings:** `Space Grotesk` (500–700), tracking `-0.03em`.
- **Body / UI:** `Inter` (400–600).
- **Code / Metadata:** `JetBrains Mono` (400–500).
- Self-host the fonts (subset, `font-display: swap`) to avoid third-party requests.

---

## 3. Page Architecture

**Order:** Hero → System Pipeline → Services → Featured Projects → Stack → Process → About → Contact → Footer.
`Work` in the navbar and `View Case Studies` in the hero reach the projects in one click.

### Navbar
- **Left:** Name / monogram.
- **Center:** `Work` · `Services` · `Stack` · `About` · `Contact`, with active-section indicator.
- **Right:** `Ctrl+K` / `⌘K` pill and one CTA: **`Get in Touch`**.
- Mobile: menu drawer. Include a skip-to-content link.

### 01 · Hero (No Preloader)
- Status: `● Open to Full-Stack roles & projects · Dhaka, GMT+6` (live clock optional).
- H1: **"Full-Stack Developer Building Modern Web Applications & Business Solutions."**
- Subtitle: *"I build fast, accessible web applications and connect them to practical automation and conversion tracking."*
- Primary CTA: **`View Case Studies`**. Secondary: **`Download CV`**, `GitHub`, `LinkedIn`, `Email`.
- Tech pills: list `Core` skills only.
- Portrait card (real photo, fixed dimensions to prevent layout shift). On mobile it sits below the CTAs.

### 02 · System Pipeline (`#architecture`, Frontend Demo Simulation)
The backend **fans out**; automation and tracking do not depend on each other.

```
Browser (form / checkout) ──► Backend API (validate, save)
   │                               ├──► n8n webhook ──► CRM · Sheets · WhatsApp
   │ Meta Pixel (event_id)         └──► Meta Conversions API (same event_id)
   └──► Meta
```
- The shared `event_id` (with the same event name) shows Pixel/CAPI **deduplication**.
- Note in the demo: tracking respects user consent; access tokens stay on the server.
- `Simulate Demo Event` pulses the path and shows sample JSON with fake data. No network calls.
- Mobile: vertical layout. Nodes are real buttons, usable by keyboard.

### 03 · Services (`#services`, 70 / 30 Bento)
- **Primary:** (1) Web Applications: dashboards, auth, admin panels, e-commerce. (2) APIs & Data: Node.js/Express, REST, database design.
- **Supporting:** (3) Workflow Automation: `n8n`/`Make`, bots, CRM and Sheet sync. (4) Meta Tracking: Pixel, Conversions API, event quality.
- Add FastAPI, caching or payment gateways only once a project proves them.
- FAQ accordion: Timeline, Stack Selection, Post-Launch Support.

### 04 · Featured Projects (`#work`)
- **Quality over count:** launch with 3–4 real, strong projects, at least one with a real backend and database. Never add filler.
- Filter counts are computed from the data, not hard-coded. Hide filters below 4 projects.
- **Card:** title, one-line problem and result, **your role**, tags, status (`Live` / `In Progress` / `Demo`), `GitHub`, `Live Demo`. Mark private repositories as private.
- **Previews:** lazy-loaded WebP/AVIF. Auto-scroll on hover and keyboard focus; tap opens the case study on touch.
- **Case study:** drawer with its own URL (`/projects/:slug`) so it can be shared; Back button closes it; focus is trapped and restored; `Esc` closes.
  - `Problem` → `My Role` → `Architecture` → `Key Decisions & Trade-offs` → `Outcome / Status` → `What I would improve`.
- **Repository standard:** README with screenshots, setup steps, `.env.example`, demo credentials if needed, no committed secrets.

### 05 · Tech Stack
`n8n`, `WhatsApp API` and `Meta Ads` are `Core` only where real work or a repository can be shown; otherwise move them to `Working With`.
- **Frontend:** Core: `React`, `TypeScript`, `Tailwind CSS`, `Motion`. Working With: `Next.js`.
- **Backend & DB:** Core: `Node.js`, `Express`, `REST APIs`. Working With: `PostgreSQL`, `MongoDB`, `Prisma`, `Redis`.
- **DevOps:** Core: `Git/GitHub`, `Cloudflare`, `Vercel`. Working With: `Docker`.
- **Automation & Marketing:** Core: `n8n`, `Webhooks`, `WhatsApp API`, `Meta Ads & Pixel`. Working With: `Make`, `Conversions API`.

Because the database tools are `Working With`, at least one project should show a real backend with persisted data to support the "Full-Stack" title.

### 06 · Process
`Discover & Scope` → `Architecture & UI` → `Build, Test & Automate` → `Deploy & Support`

### 07 · About & Credentials
Short factual bio, education, certifications (with verification links where available).

### 08 · Contact
- Email (copy button + announced toast, plus `mailto:`), GitHub, LinkedIn, WhatsApp, CV.
- **Form (`Web3Forms`):** `Name`, `Email`, `Inquiry Type` (`Job Opportunity`, `Full-Stack Web`, `Automation`, `Meta Tracking`, `Other`), `Message`.
  - Visible labels, inline errors, length limits, honeypot, disabled button while sending, message preserved on failure, `mailto:` fallback.
  - The access key is public by design. No private keys in browser code.
  - Free plan is listed at 250 submissions/month; re-check before launch.
- **Privacy:** name the processor; state that it may store IP address, browser, time and referrer; set a retention period in the form settings (confirm it is available on your plan) and publish the same period; cover copies kept in your email inbox; say how to request deletion.
- **Footer:** Privacy Policy, source repository, copyright.

---

## 4. Tech, Motion, Accessibility, Performance, Security

### Stack
- `React` + `Vite` + `TypeScript` + `Tailwind CSS`.
- `Motion` (formerly Framer Motion; import from `motion/react`). No GSAP.
- Content in typed files (`src/content/*.ts`): projects, services, skills, profile.
- Routing for `/`, `/projects/:slug`, `/privacy`, `404`. **Pre-render these routes** so each case study has its own title and Open Graph tags.
- **Hosting:** **Cloudflare Pages**, deployed from GitHub. Ship a real `404.html` and a pre-rendered HTML file for every route (with a `404.html` present, Pages no longer falls back to `index.html`).

### Effects
Build order is in `docs/PHASES.md` (effects in Phases 4 and 5). No sound.

### Accessibility (target WCAG 2.2 AA)
- Full keyboard use, visible `:focus-visible`, semantic landmarks, one H1.
- Sticky navbar must not cover focused elements or anchor targets (`scroll-margin-top`).
- Scrambled text keeps a stable accessible name and fixed width.
- `prefers-reduced-motion` disables canvas motion, parallax, scramble, tilt and smooth scroll. Looping motion also has a pause control.
- Tap targets `44px+`. No information available on hover only.
- Test with keyboard only and one screen reader.

### Performance Budgets (mobile)
- LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- Initial JavaScript target ≤ 150KB gzipped.
- Lighthouse ≥ 90 in all four categories.
- Lazy-load drawer, command palette and canvas. Content must be readable without the effects.

### Security
- Security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`).
- External links use `rel="noopener noreferrer"`.
- Dependency alerts enabled; secret scanning on repositories.
- CV is public: leave out home address and ID numbers; use only a phone number you are willing to publish.

---

## 5. Responsive Design
- Targets: `375px`, `768px`, `1024px`, `1280px+`; no horizontal scroll at `320px`.
- Rearrange layouts per device rather than shrinking the desktop view.
- Test on a real low-to-mid-range Android phone.

---

## 6. Build Phases
See `docs/PHASES.md`, the single source for phases, tasks and pass criteria.

---

## Launch Checklist
- [ ] Custom domain and HTTPS
- [ ] Titles, descriptions, canonical URLs, favicons
- [ ] Open Graph image tested on LinkedIn, Facebook and WhatsApp
- [ ] `sitemap.xml`, `robots.txt`, `Person` structured data
- [ ] Custom `404` returns a real 404 status
- [ ] Form success, error and spam cases tested; email actually arrives
- [ ] Broken links; Chrome, Firefox, Safari, Edge
- [ ] Uptime monitoring
- [ ] If site analytics are added: privacy-friendly, and disclosed in the Privacy Policy

---

## 7. Inputs Needed Before Coding
1. Full name and monogram.
2. Portrait photo (high resolution).
3. 3–4 projects: repository, status, your role, screenshots, honest outcome.
4. Email, GitHub, LinkedIn, WhatsApp, Web3Forms access key, CV PDF.
5. Bio, education, certifications.
6. Domain name.
