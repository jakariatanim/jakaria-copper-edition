import type { SkillCategory } from './types'

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 'Core', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'TypeScript', level: 'Core', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'Tailwind CSS', level: 'Core', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'Motion', level: 'Core', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'Next.js', level: 'Working With', proofNote: '[PLACEHOLDER: Learning or project note]' },
    ],
  },
  {
    category: 'Backend & DB',
    items: [
      { name: 'Node.js', level: 'Core', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'Express', level: 'Core', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'REST APIs', level: 'Core', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'PostgreSQL', level: 'Working With', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'MongoDB', level: 'Working With', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'Prisma', level: 'Working With', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'Redis', level: 'Working With', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
    ],
  },
  {
    category: 'DevOps',
    items: [
      { name: 'Git/GitHub', level: 'Core', proofNote: '[PLACEHOLDER: GitHub profile link]' },
      { name: 'Cloudflare', level: 'Core', proofNote: '[PLACEHOLDER: Deployment link]' },
      { name: 'Vercel', level: 'Core', proofNote: '[PLACEHOLDER: Deployment link]' },
      { name: 'Docker', level: 'Working With', proofNote: '[PLACEHOLDER: Project note]' },
    ],
  },
  {
    category: 'Automation & Marketing',
    items: [
      { name: 'n8n', level: 'Working With', proofNote: '[PLACEHOLDER: Confirm real work before moving to Core]' },
      { name: 'Webhooks', level: 'Core', proofNote: '[PLACEHOLDER: Linked repo or demo]' },
      { name: 'WhatsApp API', level: 'Working With', proofNote: '[PLACEHOLDER: Confirm real work before moving to Core]' },
      { name: 'Meta Ads & Pixel', level: 'Working With', proofNote: '[PLACEHOLDER: Confirm real work before moving to Core]' },
      { name: 'Make', level: 'Working With', proofNote: '[PLACEHOLDER: Project note]' },
      { name: 'Conversions API', level: 'Working With', proofNote: '[PLACEHOLDER: Project note]' },
    ],
  },
]
