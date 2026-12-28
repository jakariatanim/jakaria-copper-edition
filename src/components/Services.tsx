import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { faqs, services } from '../content'

export function Services() {
  const [openServiceIndex, setOpenServiceIndex] = useState<number>(0)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            03 · What I Do
          </p>
          <h2
            id="services-heading"
            className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl"
          >
            Services &amp; Capabilities
          </h2>
        </div>
        <span className="font-mono text-xs text-ink-soft">
          ({String(services.length).padStart(2, '0')})
        </span>
      </div>

      {/* Editorial Numbered Accordion Rows (01 - 04) */}
      <div className="mt-10 divide-y divide-[var(--glass-border)] border-y border-[var(--glass-border)]">
        {services.map((service, index) => {
          const isOpen = openServiceIndex === index
          const panelId = `service-panel-${service.id}`
          const buttonId = `service-btn-${service.id}`

          return (
            <div key={service.id} className="transition-colors">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenServiceIndex(isOpen ? -1 : index)}
                className="group flex w-full items-center justify-between gap-4 py-7 text-left sm:py-9"
              >
                <div className="flex items-baseline gap-5 sm:gap-10">
                  <span className="font-mono text-xs text-ink-soft sm:text-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3
                      className={`font-heading text-2xl font-bold tracking-tight transition-colors sm:text-4xl ${
                        isOpen ? 'text-[var(--accent)]' : 'text-ink-primary group-hover:text-[var(--accent)]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <span className="mt-1 inline-block font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                      {service.tier}
                    </span>
                  </div>
                </div>

                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-lg transition-all duration-200 ${
                    isOpen
                      ? 'border-[var(--accent)] bg-accent text-accent-ink'
                      : 'border-[var(--control-border)] text-ink-primary group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-0 sm:pl-[4.75rem]">
                      <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                        {service.description}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-[var(--glass-border)] px-3.5 py-1.5 font-mono text-xs text-ink-primary"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      {/* 2-Column Minimal FAQ Grid */}
      <div className="mt-16">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">
          Common Questions
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[var(--accent)]/60 bg-[var(--glass-surface-hover)]'
                    : 'border-[var(--glass-border)] bg-[var(--glass-surface)]'
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-ink-primary"
                >
                  <span>{faq.question}</span>
                  <span
                    className={`font-mono text-base transition-transform duration-200 ${
                      isOpen ? 'rotate-45 text-[var(--accent)]' : 'text-ink-soft'
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink-muted">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
