import type { SkillCategory } from './types'

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 'Core', proofNote: 'Naturique, Bengal Brews, and this portfolio' },
      { name: 'Next.js', level: 'Core', proofNote: "Naturique, Nexora, Ta'aruf, Bengal Brews" },
      { name: 'TypeScript', level: 'Core', proofNote: 'Used across all featured projects' },
      { name: 'Tailwind CSS', level: 'Core', proofNote: 'Used across all featured projects' },
    ],
  },
  {
    category: 'Backend & DB',
    items: [
      { name: 'Node.js', level: 'Core', proofNote: 'Nexora REST API and tooling' },
      { name: 'Express', level: 'Core', proofNote: 'Nexora backend API' },
      { name: 'REST APIs', level: 'Core', proofNote: 'Nexora and full-stack app endpoints' },
      { name: 'Cloudflare D1 / SQLite', level: 'Working With', proofNote: 'Naturique and Bengal Brews' },
      { name: 'Drizzle ORM', level: 'Working With', proofNote: 'Bengal Brews schema migrations' },
      { name: 'PostgreSQL', level: 'Working With', proofNote: 'Relational modeling knowledge' },
      { name: 'MongoDB', level: 'Working With', proofNote: 'Document store fundamentals' },
      { name: 'Prisma', level: 'Working With', proofNote: 'ORM workflow familiarity' },
      { name: 'Redis', level: 'Working With', proofNote: 'Caching concepts' },
    ],
  },
  {
    category: 'DevOps',
    items: [
      { name: 'Git/GitHub', level: 'Core', proofNote: 'github.com/jakariatanim' },
      { name: 'Cloudflare', level: 'Core', proofNote: 'Naturique, Nexora, Bengal Brews deployments' },
      { name: 'Vercel', level: 'Core', proofNote: "Ta'aruf live deployment" },
      { name: 'Docker', level: 'Working With', proofNote: 'Containerization fundamentals' },
    ],
  },
  {
    category: 'Automation & Marketing',
    items: [
      { name: 'Webhooks', level: 'Core', proofNote: 'Server-to-service event architecture' },
      { name: 'n8n', level: 'Working With', proofNote: 'Exploring workflow automation' },
      { name: 'WhatsApp API', level: 'Working With', proofNote: 'Pre-filled WhatsApp ordering in Naturique' },
      { name: 'Meta Ads & Pixel', level: 'Working With', proofNote: 'Foundational knowledge and training' },
      { name: 'Make', level: 'Working With', proofNote: 'No-code automation exploration' },
      { name: 'Conversions API', level: 'Working With', proofNote: 'Event deduplication architecture' },
    ],
  },
]
