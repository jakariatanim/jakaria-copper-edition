import { motion, useReducedMotion } from 'motion/react'

interface ArchitectureStage {
  id: 'frontend' | 'backend' | 'database' | 'edge'
  tag: string
  title: string
  description: string
}

const STAGES: ArchitectureStage[] = [
  {
    id: 'frontend',
    tag: 'Client',
    title: 'Frontend UI',
    description: 'Fast, responsive interfaces built for clarity.',
  },
  {
    id: 'backend',
    tag: 'Server',
    title: 'Backend API',
    description: 'Clean server logic, auth, and input validation.',
  },
  {
    id: 'database',
    tag: 'Storage',
    title: 'Database',
    description: 'Structured storage with fast, reliable queries.',
  },
  {
    id: 'edge',
    tag: 'Edge',
    title: 'Cloud & Edge',
    description: 'Global CDN hosting, HTTPS, and zero-downtime deploy.',
  },
]

function StageIcon({ id }: { id: ArchitectureStage['id'] }) {
  if (id === 'frontend') {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18M8 14l2 2-2 2M13 18h3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (id === 'backend') {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3 4 7v5c0 5 3.5 8.5 8 9.5 4.5-1 8-4.5 8-9.5V7l-8-4Z" strokeLinejoin="round" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (id === 'database') {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
        <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    )
  }
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" strokeLinecap="round" />
    </svg>
  )
}

export function Pipeline() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
          Architecture
        </p>
        <h2
          id="architecture-heading"
          className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
        >
          From Interface to Production
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          A clean look at how I design, secure, and ship modern web applications.
        </p>
      </div>

      <div className="relative mt-10">
        {/* Continuous copper flow rail behind the 4 stages on large screens */}
        <div
          className="pointer-events-none absolute inset-x-10 top-1/2 hidden h-[1px] -translate-y-1/2 overflow-hidden bg-white/[0.08] lg:block"
          aria-hidden="true"
        >
          {!shouldReduceMotion && (
            <motion.div
              initial={{ x: '-20%' }}
              animate={{ x: '120%' }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              className="h-full w-1/4 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-80"
            />
          )}
        </div>

        <div className="relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {STAGES.map((stage, index) => (
            <motion.article
              key={stage.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="glass-surface group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-[var(--accent)]/60 hover:bg-[var(--glass-surface-hover)] hover:shadow-[0_18px_42px_rgba(240,168,75,0.14)]"
            >
              {/* Sliding top copper accent bar on hover */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] via-[#ffe6ba] to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />

              {/* Subtle corner radial glow on hover */}
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[var(--accent)]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ink-muted transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[var(--accent)]/60 group-hover:bg-[var(--accent)]/15 group-hover:text-[var(--accent)]">
                    <StageIcon id={stage.id} />
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-soft transition-colors duration-300 group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent)]">
                    {stage.tag}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold text-ink-primary transition-colors duration-200 group-hover:text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
