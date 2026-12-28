import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const STATEMENT_WORDS =
  'I build reliable, scalable web applications end-to-end — and connect them with practical automation and clean conversion tracking.'.split(
    ' ',
  )

const MARQUEE_ITEMS = [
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
  'GitHub',
  'n8n',
  'Meta CAPI',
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

  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <section aria-label="Approach and technologies" className="relative pt-4">
      {/* Glowing curved copper horizon arc */}
      <div className="horizon-arc" aria-hidden="true" />

      <div ref={containerRef} className="mx-auto max-w-5xl px-4 pb-16 pt-2 text-center sm:px-6 lg:pb-20">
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

      {/* Dark Obsidian Glass Pill Strip with Smooth Edge Fade */}
      <div className="border-y border-[var(--glass-border)] bg-white/[0.02] py-5">
        <div className="marquee-wrapper marquee-fade-mask mx-auto max-w-7xl">
          <div className="marquee-track">
            {doubled.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="glass-surface inline-flex items-center gap-2.5 rounded-full border-[var(--glass-border)] px-4 py-2 font-mono text-xs font-medium text-ink-primary sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
