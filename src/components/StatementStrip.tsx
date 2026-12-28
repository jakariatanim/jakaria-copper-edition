import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const STATEMENT_WORDS =
  'I build reliable, scalable web applications end-to-end — and connect them with practical automation and clean conversion tracking.'.split(
    ' ',
  )

const MARQUEE_ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'REST APIs',
  'Cloudflare Workers',
  'Cloudflare D1',
  'Drizzle ORM',
  'Webhooks',
  'n8n',
  'Meta Pixel & CAPI',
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
  const opacity = useTransform(progress, range, [0.22, 1])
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
    <section aria-label="Positioning statement and technologies" className="relative pt-4">
      {/* Glowing curved copper horizon arc */}
      <div className="horizon-arc" aria-hidden="true" />

      <div ref={containerRef} className="mx-auto max-w-5xl px-4 pb-16 pt-2 text-center sm:px-6 lg:pb-20">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
          01 · Manifesto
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

      {/* Full-width bold Copper Tech Marquee Ribbon */}
      <div className="marquee-wrapper border-y border-[var(--accent)] bg-accent py-3.5 text-accent-ink">
        <div className="marquee-track font-heading text-sm font-bold uppercase tracking-[0.08em] sm:text-base">
          {doubled.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-6">
              <span>{item}</span>
              <span className="text-accent-ink/50" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
