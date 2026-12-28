import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const STATEMENT_WORDS =
  'I build reliable, scalable web applications end-to-end — and connect them with practical automation and clean conversion tracking.'.split(
    ' ',
  )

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
  word,
  range,
  progress,
}: {
  word: string
  range: [number, number]
  progress: MotionValue<number>
}) {
  const opacity = useTransform(progress, range, [0.24, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  )
}

export function StatementStrip() {
  const containerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 88%', 'end 52%'],
  })

  const techDoubled = [...TECH_ITEMS, ...TECH_ITEMS]
  const systemsDoubled = [...SYSTEM_ITEMS, ...SYSTEM_ITEMS, ...SYSTEM_ITEMS]

  return (
    <section aria-label="Approach and technologies" className="relative pt-4">
      {/* Glowing curved copper horizon arc */}
      <div className="horizon-arc" aria-hidden="true" />

      <div ref={containerRef} className="mx-auto max-w-5xl px-4 pb-12 pt-2 text-center sm:px-6 lg:pb-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Approach
        </p>

        <p className="mt-6 font-heading text-2xl font-semibold leading-[1.3] tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]">
          {shouldReduceMotion
            ? STATEMENT_WORDS.join(' ')
            : STATEMENT_WORDS.map((word, index) => {
                const start = index / STATEMENT_WORDS.length
                const end = Math.min(1, start + 1.6 / STATEMENT_WORDS.length)
                return (
                  <ScrubWord
                    key={`${word}-${index}`}
                    word={word}
                    range={[start, end]}
                    progress={scrollYProgress}
                  />
                )
              })}
        </p>
      </div>

      {/* Option B: Alternating White & Soft Copper with 48px whitespace (no bar, no boxes, no symbols) */}
      <div className="space-y-4 py-4">
        <div className="marquee-wrapper marquee-fade-mask mx-auto max-w-[1440px]">
          <div className="marquee-track marquee-track-clean">
            {techDoubled.map((item, idx) => (
              <span
                key={`tech-${item}-${idx}`}
                className={`font-heading text-lg font-semibold tracking-tight transition-colors duration-200 sm:text-[19px] ${
                  idx % 2 === 0
                    ? 'text-ink-primary hover:text-[var(--accent)]'
                    : 'text-[var(--accent)]/85 hover:text-ink-primary'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="marquee-wrapper marquee-fade-mask mx-auto max-w-[1440px]">
          <div className="marquee-track marquee-track-reverse marquee-track-clean">
            {systemsDoubled.map((item, idx) => (
              <span
                key={`sys-${item}-${idx}`}
                className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-200 sm:text-[12.5px] ${
                  idx % 2 === 0
                    ? 'text-ink-muted hover:text-[var(--accent)]'
                    : 'text-ink-soft hover:text-ink-primary'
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
