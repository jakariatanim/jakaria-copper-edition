import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { services } from '../content'

interface ServicePalette {
  accent: string
  soft: string
  glow: string
  kicker: string
}

const SERVICE_PALETTES: Record<string, ServicePalette> = {
  websites: {
    accent: '#f59e0b',
    soft: 'rgba(245, 158, 11, 0.10)',
    glow: 'rgba(245, 158, 11, 0.18)',
    kicker: 'Launch',
  },
  'web-apps': {
    accent: '#60a5fa',
    soft: 'rgba(96, 165, 250, 0.10)',
    glow: 'rgba(96, 165, 250, 0.18)',
    kicker: 'Software',
  },
  integrations: {
    accent: '#2dd4bf',
    soft: 'rgba(45, 212, 191, 0.10)',
    glow: 'rgba(45, 212, 191, 0.18)',
    kicker: 'Workflows',
  },
  handover: {
    accent: '#a78bfa',
    soft: 'rgba(167, 139, 250, 0.10)',
    glow: 'rgba(167, 139, 250, 0.18)',
    kicker: 'Quality',
  },
}

const FALLBACK_PALETTE: ServicePalette = SERVICE_PALETTES.websites

export function Services() {
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0)

  const currentIndex = hoveredIndex ?? activeIndex
  const activeService = services[currentIndex] ?? services[0]
  const activePalette = SERVICE_PALETTES[activeService.id] ?? FALLBACK_PALETTE

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      {/* Calm editorial header */}
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-soft">
          What I Build
        </p>
        <h2
          id="services-heading"
          className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl"
        >
          Services &amp; Capabilities
        </h2>
      </div>

      {/* Balanced 12-col split: Left interactive rows | Right dedicated preview stage */}
      <div
        className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        onPointerLeave={() => setHoveredIndex(null)}
      >
        {/* Left: Giant typography rows — 100% readable, zero floating obstruction */}
        <div className="lg:col-span-7">
          <motion.div
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-px w-full bg-white/10"
            aria-hidden="true"
          />

          {services.map((service, index) => {
            const palette = SERVICE_PALETTES[service.id] ?? FALLBACK_PALETTE
            const isActiveDesktop = currentIndex === index
            const isDimmed = hoveredIndex !== null && hoveredIndex !== index
            const isMobileOpen = mobileOpenIndex === index
            const panelId = `service-mobile-panel-${service.id}`

            return (
              <motion.div
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <button
                  type="button"
                  onPointerEnter={() => setHoveredIndex(index)}
                  onFocus={() => {
                    setActiveIndex(index)
                    setHoveredIndex(index)
                  }}
                  onClick={() => {
                    setActiveIndex(index)
                    setMobileOpenIndex(isMobileOpen ? null : index)
                  }}
                  aria-pressed={isActiveDesktop}
                  aria-expanded={isMobileOpen}
                  aria-controls={panelId}
                  style={{ opacity: isDimmed ? 0.38 : 1 }}
                  className="group relative flex w-full items-center justify-between gap-4 py-7 text-left transition-opacity duration-300 sm:py-9"
                >
                  <h3
                    className="font-heading text-[clamp(1.5rem,2.9vw,2.65rem)] font-bold leading-[1.08] tracking-tight transition-all duration-300 ease-out"
                    style={{
                      color: isActiveDesktop ? palette.accent : 'var(--ink-primary)',
                      transform:
                        !shouldReduceMotion && isActiveDesktop
                          ? 'translateX(10px)'
                          : 'translateX(0px)',
                    }}
                  >
                    {service.title}
                  </h3>

                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
                    style={{
                      borderColor: isActiveDesktop
                        ? palette.accent
                        : 'rgba(255, 255, 255, 0.14)',
                      backgroundColor: isActiveDesktop ? palette.soft : 'transparent',
                      color: isActiveDesktop ? palette.accent : 'var(--ink-muted)',
                      transform: isActiveDesktop ? 'rotate(-45deg)' : 'rotate(0deg)',
                    }}
                    aria-hidden="true"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                    >
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>

                {/* Mobile/tablet inline expandable details (hidden on lg+ where right panel shows) */}
                <AnimatePresence initial={false}>
                  {isMobileOpen && (
                    <motion.div
                      id={panelId}
                      initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="pb-7 pl-2 pr-2">
                        <p className="text-sm leading-relaxed text-ink-muted">
                          {service.description}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-center gap-3 text-sm text-ink-primary">
                              <span
                                className="h-px w-3 shrink-0"
                                style={{ backgroundColor: palette.accent }}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#contact"
                          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-all duration-200 hover:translate-x-0.5"
                          style={{
                            borderColor: `${palette.accent}66`,
                            backgroundColor: palette.soft,
                            color: palette.accent,
                          }}
                        >
                          <span>Start a project</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Clean hairline + themed active draw */}
                <div className="relative h-px w-full" aria-hidden="true">
                  <div className="h-full w-full bg-white/10" />
                  <div
                    className="absolute inset-0 origin-left transition-transform duration-500 ease-out"
                    style={{
                      backgroundColor: palette.accent,
                      transform: isActiveDesktop ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Right: Dedicated airy preview panel — never overlaps text, zero dark-widget clutter */}
        <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
          <div
            className="relative overflow-hidden rounded-3xl border bg-white/[0.025] p-8 backdrop-blur-md transition-colors duration-500 xl:p-10"
            style={{
              borderColor: `${activePalette.accent}45`,
            }}
          >
            {/* Ultra-soft corner mood glow */}
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[90px] transition-all duration-700"
              style={{ backgroundColor: activePalette.glow }}
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex min-h-[296px] flex-col justify-between gap-8"
              >
                <div>
                  <span
                    className="font-mono text-xs uppercase tracking-[0.2em]"
                    style={{ color: activePalette.accent }}
                  >
                    {activePalette.kicker}
                  </span>
                  <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink-primary">
                    {activeService.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">
                    {activeService.description}
                  </p>
                </div>

                <div>
                  <ul className="space-y-3 border-t border-white/10 pt-5">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-ink-primary"
                      >
                        <span
                          className="h-px w-3.5 shrink-0"
                          style={{ backgroundColor: activePalette.accent }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="group mt-7 inline-flex min-h-10 items-center gap-2.5 rounded-full border px-5 text-xs font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      borderColor: `${activePalette.accent}66`,
                      backgroundColor: activePalette.soft,
                      color: activePalette.accent,
                    }}
                  >
                    <span>Start a project</span>
                    <svg
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
