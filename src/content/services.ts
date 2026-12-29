import type { FaqItem, ProcessStep, ServiceItem } from './types'

export const services: ServiceItem[] = [
  {
    id: 'websites',
    tier: 'Primary',
    title: 'Websites & Launches',
    description:
      'Fast, conversion-focused websites, portfolios, and product launches built for clarity, accessibility, and search visibility.',
    deliverables: ['Responsive launch sites', 'SEO metadata & pre-rendering', 'Clear inquiry CTA flows'],
  },
  {
    id: 'web-apps',
    tier: 'Primary',
    title: 'Dashboards & Web Apps',
    description:
      'Private portals, admin panels, and role-based web applications tailored to how your team manages data every day.',
    deliverables: ['Protected routes & auth', 'Role-based admin controls', 'Structured CRUD workflows'],
  },
  {
    id: 'integrations',
    tier: 'Supporting',
    title: 'Integrations & Automation',
    description:
      'Connecting forms, records, and alerts with third-party tools and reliable webhook workflows.',
    deliverables: ['Webhook & API bridges', 'Automated alerts & sheet sync', 'Shared event_id tracking'],
  },
  {
    id: 'handover',
    tier: 'Supporting',
    title: 'Optimization & Handover',
    description:
      'Cross-viewport testing, security headers, live edge deployment, and clear documentation so you own everything cleanly.',
    deliverables: ['CSP & HTTPS security setup', 'Desktop & mobile QA', 'Clean repo & handover docs'],
  },
]

export const faqs: FaqItem[] = [
  {
    question: 'Timeline',
    answer:
      'Timelines depend on project scope and complexity. A focused marketing or portfolio site typically ships faster than a full-stack web app with authentication, dashboards, and database workflows. Milestones are agreed before coding begins.',
  },
  {
    question: 'Stack Selection',
    answer:
      'I choose tools that fit the product and long-term maintenance—typically React, Next.js, TypeScript, Tailwind CSS, and Node.js/Express with SQLite, Cloudflare D1, or Turso/PostgreSQL depending on deployment needs.',
  },
  {
    question: 'Post-Launch Support',
    answer:
      'Every handover includes clean documentation, repository access, environment variable templates, and basic deployment notes. Ongoing bug fixes or feature iterations can be arranged based on scope.',
  },
]

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover & Scope',
    description: 'Clarify goals, users, technical constraints, and deliverables before writing code.',
  },
  {
    step: '02',
    title: 'Architecture & UI',
    description: 'Plan data models, API boundaries, automation flows, and accessible interface layouts.',
  },
  {
    step: '03',
    title: 'Build, Test & Automate',
    description: 'Implement the core product, wire workflows and tracking, and verify on desktop and mobile.',
  },
  {
    step: '04',
    title: 'Deploy & Support',
    description: 'Launch cleanly with security headers, monitoring, documentation, and handover.',
  },
]
