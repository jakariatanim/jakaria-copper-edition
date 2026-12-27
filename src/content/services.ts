import type { FaqItem, ProcessStep, ServiceItem } from './types'

export const services: ServiceItem[] = [
  {
    id: 'web-apps',
    tier: 'Primary',
    title: 'Web Applications',
    description:
      'Responsive dashboards, authentication flows, admin panels, and e-commerce interfaces built for speed and accessibility.',
    deliverables: ['React & TypeScript UI', 'Auth & protected routes', 'Accessible responsive layouts'],
  },
  {
    id: 'apis-data',
    tier: 'Primary',
    title: 'APIs & Data',
    description:
      'Structured REST APIs and database schemas designed to connect your frontend cleanly with business workflows.',
    deliverables: ['Node.js & Express APIs', 'Database modeling', 'Validation & error handling'],
  },
  {
    id: 'automation',
    tier: 'Supporting',
    title: 'Workflow Automation',
    description:
      'Connecting web forms and orders to practical business automations across CRM, spreadsheets, and messaging tools.',
    deliverables: ['n8n / Make workflows', 'CRM & Sheet sync', 'WhatsApp / Telegram notifications'],
  },
  {
    id: 'meta-tracking',
    tier: 'Supporting',
    title: 'Meta Tracking',
    description:
      'Reliable conversion event pipelines combining browser Pixel and server-side Conversions API with event deduplication.',
    deliverables: ['Meta Pixel setup', 'Conversions API integration', 'Shared event_id deduplication'],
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
