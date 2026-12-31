import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

interface StatementToken {
  word: string
  highlight?: 'shimmer' | 'underline'
}

const STATEMENT_TOKENS: StatementToken[] = [
  { word: 'I' },
  { word: 'build' },
  { word: 'reliable,', highlight: 'shimmer' },
  { word: 'scalable', highlight: 'shimmer' },
  { word: 'web', highlight: 'shimmer' },
  { word: 'applications', highlight: 'shimmer' },
  { word: 'end-to-end' },
  { word: '—' },
  { word: 'and' },
  { word: 'connect' },
  { word: 'them' },
  { word: 'with' },
  { word: 'practical', highlight: 'shimmer' },
  { word: 'automation', highlight: 'shimmer' },
  { word: 'and' },
  { word: 'clean' },
  { word: 'conversion', highlight: 'underline' },
  { word: 'tracking.', highlight: 'underline' },
]

const TECH_ITEMS = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'PostgreSQL',
  'MongoDB',
  'Prisma',
  'Redis',
  'Docker',
  'Tailwind CSS',
  'Motion',
  'REST APIs',
  'Cloudflare',
  'Vercel',
  'n8n',
]

const SYSTEM_ITEMS = [
  'Full-Stack Architecture',
  'RBAC & Auth Security',
  'Edge Databases',
  'Server-Side Validation',
  'API Rate Limiting',
  'Workflow Automation',
  'Meta Pixel & CAPI',
  'Performance & SEO',
]

function ScrubWord({
  token,
  range,
  progress,
}: {
  token: StatementToken
  range: [number, number]
  progress: MotionValue<number>
}) {
  const opacity = useTransform(progress, range, [0.24, 1])

  if (token.highlight === 'shimmer') {
    return (
      <motion.span style={{ opacity }} className="hero-copper-shimmer mr-[0.28em] inline-block font-bold">
        {token.word}
      </motion.span>
    )
  }

  if (token.highlight === 'underline') {
    return (
      <motion.span style={{ opacity }} className="relative mr-[0.28em] inline-block font-bold text-ink-primary">
        <span>{token.word}</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '0% 50%' }}
          className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[var(--accent)]"
          aria-hidden="true"
        />
      </motion.span>
    )
  }

  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block text-ink-muted">
      {token.word}
    </motion.span>
  )
}

export function StatementStrip() {
  const containerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 96%', 'end 68%'],
  })

  const techDoubled = [...TECH_ITEMS, ...TECH_ITEMS]
  const systemsDoubled = [...SYSTEM_ITEMS, ...SYSTEM_ITEMS, ...SYSTEM_ITEMS]

  return (
    <section aria-label="Approach and technologies" className="relative pt-10 sm:pt-20">
      <div ref={containerRef} className="mx-auto max-w-5xl px-4 pb-8 text-center sm:px-6 sm:pb-12 lg:pb-14">
        <p className="font-heading text-[1.35rem] font-semibold leading-[1.38] tracking-tight text-ink-primary sm:text-4xl sm:leading-[1.32] lg:text-[2.65rem]">
          {shouldReduceMotion
            ? STATEMENT_TOKENS.map((t, index) => (
                <span
                  key={`${t.word}-${index}`}
                  className={`mr-[0.28em] inline-block ${
                    t.highlight === 'shimmer'
                      ? 'font-bold text-[var(--accent)]'
                      : t.highlight === 'underline'
                        ? 'font-bold text-ink-primary underline decoration-[var(--accent)] decoration-2 underline-offset-4'
                        : 'text-ink-muted'
                  }`}
                >
                  {t.word}
                </span>
              ))
            : STATEMENT_TOKENS.map((token, index) => {
                const start = index / STATEMENT_TOKENS.length
                const end = Math.min(1, start + 1.6 / STATEMENT_TOKENS.length)
                return (
                  <ScrubWord
                    key={`${token.word}-${index}`}
                    token={token}
                    range={[start, end]}
                    progress={scrollYProgress}
                  />
                )
              })}
        </p>
      </div>

      {/* Crisp calm color coding for both marquee rows (high contrast, zero pastel AI hues) */}
      <div className="space-y-4 py-4">
        <div className="marquee-wrapper marquee-fade-mask mx-auto max-w-7xl">
          <div className="marquee-track marquee-track-clean">
            {techDoubled.map((item, idx) => {
              const colorClass =
                idx % 3 === 0
                  ? 'text-[#73aafb] hover:text-white'
                  : idx % 3 === 1
                    ? 'text-[#4ad4a2] hover:text-white'
                    : 'text-[#f3f5f8] hover:text-[#4dd3e8]'
              return (
                <span
                  key={`tech-${item}-${idx}`}
                  className={`font-heading text-lg font-semibold tracking-tight transition-colors duration-200 sm:text-[19px] ${colorClass}`}
                >
                  {item}
                </span>
              )
            })}
          </div>
        </div>

        <div className="marquee-wrapper marquee-fade-mask mx-auto max-w-7xl">
          <div className="marquee-track marquee-track-reverse marquee-track-clean">
            {systemsDoubled.map((item, idx) => (
              <span
                key={`sys-${item}-${idx}`}
                className={`font-mono text-xs tracking-[0.06em] transition-colors duration-200 sm:text-[13px] ${
                  idx % 2 === 0
                    ? 'text-[#4dd3e8]/90 hover:text-white'
                    : 'text-[#ec8f97]/90 hover:text-white'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
