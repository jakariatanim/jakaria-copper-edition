import { useState } from 'react'
import { faqs, services } from '../content'

export function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const primaryServices = services.filter((s) => s.tier === 'Primary')
  const supportingServices = services.filter((s) => s.tier === 'Supporting')

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
        03 · Services (70 / 30 Focus)
      </p>
      <h2
        id="services-heading"
        className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
      >
        Full-Stack Core & Supporting Automation
      </h2>

      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {primaryServices.map((service) => (
            <article
              key={service.id}
              className="glass-surface flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-soft">
                  Primary · Full-Stack
                </span>
                <h3 className="mt-2 font-heading text-xl font-semibold text-ink-primary">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {service.description}
                </p>
              </div>
              <ul className="mt-5 space-y-2 border-t border-[var(--glass-border)] pt-4">
                {service.deliverables.map((item) => (
                  <li key={item} className="font-mono text-xs text-ink-soft">
                    · {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="grid gap-4 lg:col-span-4">
          {supportingServices.map((service) => (
            <article key={service.id} className="glass-surface rounded-2xl p-5">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-soft">
                Supporting
              </span>
              <h3 className="mt-1.5 font-heading text-lg font-semibold text-ink-primary">
                {service.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {service.description}
              </p>
              <ul className="mt-3 space-y-1">
                {service.deliverables.map((item) => (
                  <li key={item} className="font-mono text-xs text-ink-soft">
                    · {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="mt-12">
        <h3 className="font-heading text-xl font-semibold text-ink-primary">
          Frequently Asked Questions
        </h3>
        <div className="mt-4 divide-y divide-[var(--glass-border)] rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-surface)]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <div key={faq.question}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-medium text-ink-primary transition-colors hover:bg-[var(--glass-surface-hover)]"
                >
                  <span>{faq.question}</span>
                  <span className="font-mono text-sm text-ink-soft" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 text-sm leading-relaxed text-ink-muted"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
