import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { services } from '../content'

interface ServicePalette {
  accent: string
  ink: string
  wash: string
  kicker: string
}

// 4 clean, cool-to-crimson distinct hues — zero yellow, zero muddy orange/brown
const SERVICE_PALETTES: Record<string, ServicePalette> = {
  websites: {
    accent: '#a855f7',
    ink: '#c084fc',
    wash: 'rgba(168, 85, 247, 0.08)',
    kicker: 'Launch',
  },
  'web-apps': {
    accent: '#3b82f6',
    ink: '#60a5fa',
    wash: 'rgba(59, 130, 246, 0.08)',
    kicker: 'Software',
  },
  integrations: {
    accent: '#10b981',
    ink: '#34d399',
    wash: 'rgba(16, 185, 129, 0.08)',
    kicker: 'Workflows',
  },
  handover: {
    accent: '#f43f5e',
    ink: '#fb7185',
    wash: 'rgba(244, 63, 94, 0.08)',
    kicker: 'Quality',
  },
}

const FALLBACK_PALETTE: ServicePalette = SERVICE_PALETTES.websites

function CheckMark({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M3.2 8.4 6.5 11.6 12.8 4.8" />
    </svg>
  )
}

interface ServicesProps {
  onNavigate?: (path: string) => void
}

export function Services({ onNavigate }: ServicesProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null)
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0)

  const activeIndex = hoveredIndex ?? pinnedIndex

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      {/* Unified single-line 44px section heading + clean cool-to-rose hairline */}
      <h2
        id="services-heading"
        className="font-heading text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]"
      >
        Services &amp; Capabilities
      </h2>
      <div className="relative mt-4 h-px w-full overflow-hidden bg-white/10" aria-hidden="true">
        <div
          className="absolute inset-0 h-full"
          style={{
            background:
              'linear-gradient(90deg, #a855f7 0%, #3b82f6 34%, #10b981 67%, #f43f5e 100%)',
          }}
        />
        {!shouldReduceMotion && (
          <div
            className="about-header-beam absolute inset-y-0 left-0 w-1/4"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.88) 50%, transparent 100%)',
            }}
          />
        )}
      </div>

      {/* Desktop: Symmetrical Centered Editorial 2x2 Hairline Ledger (balanced spacing, check icons, zero dashes) */}
      <div
        className="mt-12 hidden grid-cols-2 border-t border-white/10 lg:grid"
        onPointerLeave={() => setHoveredIndex(null)}
      >
        {services.map((service, index) => {
          const palette = SERVICE_PALETTES[service.id] ?? FALLBACK_PALETTE
          const isActive = activeIndex === index
          const isDimmed = activeIndex !== null && !isActive
          const isRightCol = index % 2 === 1

          return (
            <div
              key={service.id}
              onPointerEnter={() => setHoveredIndex(index)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setHoveredIndex((curr) => (curr === index ? null : curr))
                }
              }}
              style={{
                opacity: isDimmed ? 0.44 : 1,
                background: isActive
                  ? `radial-gradient(ellipse 75% 85% at 50% 25%, ${palette.wash} 0%, transparent 72%)`
                  : 'transparent',
              }}
              className={`relative flex flex-col items-center border-b border-white/10 px-10 py-11 text-center transition-[opacity,background] duration-300 xl:px-14 xl:py-13 ${
                isRightCol ? 'border-l border-white/10' : ''
              }`}
            >
              {/* Centered expanding top hairline accent */}
              <span
                aria-hidden="true"
                style={{
                  backgroundColor: palette.accent,
                  transform: `scaleX(${isActive ? 1 : 0})`,
                  transformOrigin: '50% 50%',
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setPinnedIndex((curr) => (curr === index ? null : index))}
                className="flex w-full max-w-md flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span
                  style={{ color: isActive ? palette.ink : undefined }}
                  className={`font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-250 ${
                    isActive ? 'font-medium' : 'text-ink-soft'
                  }`}
                >
                  {palette.kicker}
                </span>

                <h3
                  className={`mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:text-[1.8rem] ${
                    isActive && !shouldReduceMotion ? '-translate-y-0.5 text-white' : ''
                  }`}
                >
                  {service.title}
                </h3>

                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-muted">
                  {service.description}
                </p>
              </button>

              {/* In-place vertical expand with crisp check icons (no dashes) */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-md overflow-hidden"
                  >
                    <ul className="mt-6 flex flex-col items-center space-y-2.5 border-t border-white/10 pt-5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-2.5 text-sm text-ink-primary"
                        >
                          <CheckMark color={palette.ink} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex justify-center">
                      <a
                        href="#contact"
                        onClick={(event) => {
                          if (onNavigate) {
                            event.preventDefault()
                            onNavigate('/#contact')
                          }
                        }}
                        style={{
                          color: palette.ink,
                          borderBottomColor: `${palette.accent}88`,
                        }}
                        className="inline-flex items-center border-b pb-1 text-sm font-medium transition-opacity hover:opacity-80"
                      >
                        Start a project
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      {/* Mobile / Tablet: Boxless clean inline accordion with check icons */}
      <div className="mt-8 border-t border-white/10 lg:hidden">
        {services.map((service, index) => {
          const palette = SERVICE_PALETTES[service.id] ?? FALLBACK_PALETTE
          const isOpen = mobileOpenIndex === index
          const panelId = `service-mobile-panel-${service.id}`

          return (
            <div key={service.id} className="border-b border-white/10">
              <button
                type="button"
                onClick={() => setMobileOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-14 w-full items-baseline justify-between gap-4 py-5 text-left"
              >
                <h3 className="font-heading text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
                  {service.title}
                </h3>
                <span
                  style={{ color: isOpen ? palette.ink : undefined }}
                  className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft"
                >
                  {palette.kicker}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div
                      style={{ borderLeftColor: palette.accent }}
                      className="mb-6 border-l-2 pl-4"
                    >
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {service.description}
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-2.5 text-sm text-ink-primary">
                            <CheckMark color={palette.ink} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#contact"
                        onClick={(event) => {
                          if (onNavigate) {
                            event.preventDefault()
                            onNavigate('/#contact')
                          }
                        }}
                        style={{
                          color: palette.ink,
                          borderBottomColor: `${palette.accent}88`,
                        }}
                        className="mt-5 inline-flex items-center border-b pb-0.5 text-sm font-medium"
                      >
                        Start a project
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
