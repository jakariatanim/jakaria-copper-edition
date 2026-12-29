import type { Project } from './types'

export const projects: Project[] = [
  {
    slug: 'naturique',
    title: 'Naturique — Bilingual Organic Food E-Commerce',
    summary:
      'Mobile-first Bangla and English organic food storefront with combo builder, authentication, and RBAC admin dashboard on Cloudflare Workers and D1.',
    role: 'Full-Stack · Workers & D1',
    status: 'Live',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare D1'],
    isRepoPrivate: false,
    githubUrl: 'https://github.com/jakariatanim/naturique',
    liveUrl: 'https://naturique.jakariacd.workers.dev',
    previewImage: '/projects/naturique-1.webp',
    previewImages: [
      '/projects/naturique-1.webp',
      '/projects/naturique-2.webp',
      '/projects/naturique-3.webp',
    ],
    previewAlt: 'Naturique bilingual organic food e-commerce storefront preview',
    problem:
      'Organic food shoppers in Bangladesh needed a fast, mobile-first bilingual storefront supporting both direct checkout and WhatsApp ordering alongside structured order management.',
    architecture:
      'Next.js 16 (App Router, Server Actions) and React 19 with TypeScript and Tailwind CSS v4, backed by SQLite / Cloudflare D1 (db/schema.sql) and deployed on Cloudflare Workers. Includes HttpOnly cookie auth (crypto.scryptSync), Cloudflare Turnstile, and RBAC /admin controls.',
    decisionsAndTradeoffs:
      'Used Cloudflare Workers + D1 for low-latency edge hosting with zero always-on server overhead. Supported both COD checkout and pre-filled WhatsApp orders to match local buyer habits.',
    outcome:
      'Live deployment featuring category filtering, combo builder, coupon validation, invoice printing, CSV export, RBAC team permissions, and audit logs.',
    improvements:
      'Add automated end-to-end checkout tests and expand analytics/conversion tracking with server-side deduplication.',
  },
  {
    slug: 'nexora',
    title: 'Nexora — Consumer Electronics E-Commerce Platform',
    summary:
      'Full-stack electronics storefront and admin panel featuring hardware variants, EMI calculator, PDF cash memos, live order tracking, and warranty claims.',
    role: 'Frontend & REST API Integration',
    status: 'Live',
    tags: ['Next.js', 'Node.js', 'Express', 'REST APIs', 'TypeScript'],
    isRepoPrivate: false,
    githubUrl: 'https://github.com/jakariatanim/Nexora',
    liveUrl: 'https://nexorabd.pages.dev/',
    previewImage: '/projects/nexora-1.webp',
    previewImages: [
      '/projects/nexora-1.webp',
      '/projects/nexora-2.webp',
      '/projects/nexora-3.webp',
    ],
    previewAlt: 'Nexora consumer electronics e-commerce storefront preview',
    problem:
      'Electronics buyers needed clear variant pricing, EMI breakdowns, district-based delivery rates, and post-purchase tracking while staff needed authoritative server-side pricing and RBAC controls.',
    architecture:
      'Next.js frontend paired with a Node.js + Express REST API using bcryptjs, JWT, express-rate-limit, Multer, and OWASP headers, with recent commits integrating database and Cloudflare D1 edge APIs with HMAC auth.',
    decisionsAndTradeoffs:
      'Enforced authoritative server-side price calculation and PII masking on /track-order to protect customer data and prevent tampered checkout totals.',
    outcome:
      'Live storefront with dynamic variants, 0% bank EMI calculator, promo coupons, digital PDF cash memos, warranty/RMA claims, and RBAC admin panel.',
    improvements:
      'Optimize hero media loading so all bento tiles paint reliably on first load and add automated API contract tests.',
  },
  {
    slug: 'taaruf-mbti',
    title: "Ta'aruf — Bilingual MBTI & Compatibility Portal",
    summary:
      'Bilingual (Bangla & English) MBTI personality assessment, compatibility matching, and Islamic perspective web portal built with Next.js 15 and Tailwind CSS.',
    role: 'Bilingual UI & App Router',
    status: 'Live',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Bilingual UI'],
    isRepoPrivate: false,
    githubUrl: 'https://github.com/jakariatanim/taaruf-mbti',
    liveUrl: 'https://taaruf-mbti.vercel.app',
    previewImage: '/projects/taaruf-mbti-1.webp',
    previewImages: [
      '/projects/taaruf-mbti-1.webp',
      '/projects/taaruf-mbti-2.webp',
      '/projects/taaruf-mbti-3.webp',
    ],
    previewAlt: "Ta'aruf bilingual MBTI personality assessment English interface preview",
    problem:
      'Users looking for self-awareness and compatibility insights wanted an accessible bilingual (Bangla & English) MBTI portal grounded in an Islamic perspective.',
    architecture:
      'Next.js 15 (App Router) with TypeScript and Tailwind CSS featuring instant Bangla/English language switching, structured profile gallery, core dimension cards, type synergy explorer, and best-match views.',
    decisionsAndTradeoffs:
      'Designed clean client-side language toggling (EN / BN) and modular dimension cards so visitors can switch languages and explore personality compatibility without friction.',
    outcome:
      'Live bilingual web portal covering MBTI assessment flow, core concepts, profile gallery, type synergy, and Islamic perspective.',
    improvements:
      'Add shareable result links with localized Open Graph metadata and automated accessibility checks across both languages.',
  },
  {
    slug: 'bengal-brews',
    title: 'Bengal Brews — Specialty Coffee & Bakery Platform',
    summary:
      'Full-stack specialty coffee shop and homemade bakery site in Uttara, Dhaka built with Next.js 16, Drizzle ORM, and Cloudflare Workers/D1.',
    role: 'Full-Stack · Drizzle & D1',
    status: 'Live',
    tags: ['Next.js', 'React', 'TypeScript', 'Drizzle ORM', 'Cloudflare D1'],
    isRepoPrivate: false,
    githubUrl: 'https://github.com/jakariatanim/bengal-brews',
    liveUrl: 'https://bengalbrews.jakariacd.workers.dev/',
    previewImage: '/projects/bengal-brews-1.webp',
    previewImages: [
      '/projects/bengal-brews-1.webp',
      '/projects/bengal-brews-2.webp',
      '/projects/bengal-brews-3.webp',
    ],
    previewAlt: 'Bengal Brews specialty coffee shop and bakery website preview',
    problem:
      'A local specialty coffee shop and homemade bakery needed a modern web presence with managed menus, customer reviews, SEO, and spam protection.',
    architecture:
      'Next.js 16 (App Router) and React 19 with TypeScript, Tailwind CSS v4, Drizzle ORM migrations, and deployment to Cloudflare Workers / D1 via @opennextjs/cloudflare and Wrangler.',
    decisionsAndTradeoffs:
      'Adopted Drizzle ORM with versioned SQL migrations targeting Cloudflare D1 for predictable schema changes at the edge.',
    outcome:
      'Live full-stack website featuring role-based admin tools, customer reviews, SEO metadata, and spam protection.',
    improvements:
      'Add online table/order pre-booking and automated regression checks for admin review moderation.',
  },
]
