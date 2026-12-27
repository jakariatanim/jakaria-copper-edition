# Jakaria Tanim — Copper Edition Portfolio

Personal full-stack web developer portfolio built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS** in the **Graphite Copper** design system. Pre-rendered for static hosting on **Cloudflare Pages** with zero CMS or backend database.

**Live Site:** [https://jakariatanim.pages.dev](https://jakariatanim.pages.dev)

---

## Key Features

- **Core Sections:** Hero, Branched System Pipeline (`event_id` deduplication), Services (70/30 full-stack + automation focus) with FAQ accordion, Featured Work, Tech Stack (`Core` vs `Working With`), Process, About & Credentials, and Contact.
- **Interactive Depth:**
  - Frontend-only **Simulate Demo Event** in the System Pipeline (fake `demo_evt_*` JSON payload, zero network calls).
  - Shareable **`/projects/:slug`** case study drawer with `motion` spring transitions, focus trap, `Escape` / Back-button close, and Copy Link.
  - Dynamically computed project technology filters (shown with 4+ projects).
  - Lazy-loaded **Constellation Canvas** background with **Pause / Resume motion** control and `prefers-reduced-motion` support.
  - Lazy-loaded **`Ctrl+K` / `⌘K` Command Palette** for quick navigation.
- **Contact & Privacy:** Web3Forms integration (`VITE_WEB3FORMS_KEY`) with inline validation, `botcheck` honeypot, preserved input on error, direct Gmail fallback, and matching **`/privacy`** policy page.
- **SEO & Static Pre-rendering:** Build-time script generates `index.html`, `privacy/index.html`, `404.html`, per-project HTML pages with Open Graph tags, `sitemap.xml`, `robots.txt`, and `Person` JSON-LD structured data.
- **Security Headers:** Strict `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `frame-ancestors 'none'` via `public/_headers`.
- **Self-Hosted Typography:** Local `.woff2` subsets for Space Grotesk, Inter, and JetBrains Mono — zero third-party font requests.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4
- **Animation:** Motion (`motion/react`)
- **Form Processor:** Web3Forms (`https://api.web3forms.com/submit`)
- **Hosting & CDN:** Cloudflare Pages (static pre-rendered build)
- **Tooling:** Custom Node.js pre-render, phase verification, and security check scripts

---

## Folder Structure

```text
jakaria-copper-edition/
├── assets/                   # Original high-res source portrait
├── docs/
│   ├── assets/               # Source CV PDF
│   ├── reports/              # Phase verification reports
│   └── *.md                  # Blueprint, phases, progress, security & decisions
├── public/
│   ├── fonts/                # Self-hosted woff2 fonts (Space Grotesk, Inter, JetBrains Mono)
│   ├── projects/             # Project preview screenshots
│   ├── _headers              # Cloudflare Pages security headers & CSP
│   ├── cv.pdf                # Public downloadable CV
│   ├── favicon.svg           # Monogram favicon
│   ├── noise.png             # Tiled grain texture
│   ├── og-image.svg          # Open Graph preview image
│   ├── portrait.jpg          # Optimized 4:5 Hero portrait
│   └── robots.txt            # Crawler & sitemap directive
├── scripts/
│   ├── prerender.mjs         # Pre-renders HTML routes, OG tags, JSON-LD & sitemap.xml
│   ├── security-check.mjs    # Automated secret, XSS, link, Git & npm audit check
│   └── verify-phase.mjs      # Phase pass criteria verification script
├── src/
│   ├── components/           # UI sections, drawer, canvas, command palette, privacy & 404
│   ├── content/              # Typed profile, projects, services, skills data
│   ├── App.tsx               # History API router & layout shell
│   ├── index.css             # Graphite Copper design tokens & background layers
│   └── main.tsx              # React entry point
├── .env.example              # Safe environment variable template
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Local Setup & Scripts

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env` and add your public Web3Forms access key:
   ```env
   VITE_WEB3FORMS_KEY=your_web3forms_access_key_here
   ```
3. **Run locally:**
   ```bash
   npm run dev
   ```
4. **Build (type-check + bundle + pre-render):**
   ```bash
   npm run build
   ```
5. **Preview production build:**
   ```bash
   npm run preview
   ```
6. **Type-check only:**
   ```bash
   npm run typecheck
   ```
7. **Run security audit check:**
   ```bash
   node scripts/security-check.mjs
   ```

---

## Author

**Jakaria Tanim** — Full-Stack Web Developer

- GitHub: [https://github.com/jakariatanim](https://github.com/jakariatanim)
- LinkedIn: [https://www.linkedin.com/in/jakaria-tanim/](https://www.linkedin.com/in/jakaria-tanim/)
- Email: [jakaria.learn@gmail.com](mailto:jakaria.learn@gmail.com)
