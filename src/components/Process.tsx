import { motion, useReducedMotion } from 'motion/react'
import { processSteps } from '../content'

export function Process() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
        06 · How I Work
      </p>
      <h2
        id="process-heading"
        className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
      >
        Process
      </h2>

      <div className="relative mt-8">
        {/* Desktop connecting timeline hairline */}
        <div
          className="pointer-events-none absolute left-10 right-10 top-9 hidden h-px bg-gradient-to-r from-[var(--accent)]/60 via-[var(--glass-border)] to-[var(--accent)]/60 lg:block"
          aria-hidden="true"
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <motion.li
              key={item.step}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.2 }}
              className="glass-surface relative rounded-2xl p-6 transition-colors hover:border-[var(--accent)]/60"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent)]/50 bg-[var(--surface-drawer)] font-mono text-xs font-semibold text-[var(--accent)]">
                {item.step}
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-ink-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
