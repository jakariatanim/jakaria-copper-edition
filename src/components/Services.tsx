import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { services } from '../content'

interface ServicePalette {
  accent: string
  ink: string
  wash: string
  kicker: string
}

// 4 harmonious Deep Navy Charcoal accents (Iris, Sky, Mint, Soft Rose)
const SERVICE_PALETTES: Record<string, ServicePalette> = {
  websites: {
    accent: '#a796e0',
    ink: '#beb1ea',
    wash: 'rgba(167, 150, 224, 0.1)',
    kicker: 'Launch',
  },
  'web-apps': {
    accent: '#82b0f0',
    ink: '#9ec4f5',
    wash: 'rgba(130, 176, 240, 0.1)',
    kicker: 'Software',
  },
  integrations: {
    accent: '#6ec4a6',
    ink: '#8ad4b9',
    wash: 'rgba(110, 196, 166, 0.1)',
    kicker: 'Workflows',
  },
  handover: {
    accent: '#e092a3',
    ink: '#e9abb8',
    wash: 'rgba(224, 146, 163, 0.1)',
    kicker: 'Quality',
  },
}

const FALLBACK_PALETTE: ServicePalette = SERVICE_PALETTES.websites

function DiamondBullet({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke={color}
      strokeWidth="1.4"
      className="h-3 w-3 shrink-0"
      aria-hidden="true"
    >
      <polygon points="6,1.5 10.5,6 6,10.5 1.5,6" />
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
        className="text-center font-heading text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]"
      >
        Services &amp; Capabilities
      </h2>
      <div className="relative mt-4 h-px w-full overflow-hidden bg-white/10" aria-hidden="true">
        <div
          className="absolute inset-0 h-full"
          style={{
            background:
              'linear-gradient(90deg, #a796e0 0%, #82b0f0 34%, #6ec4a6 67%, #e092a3 100%)',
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
                  ? `radial-gradient(ellipse 85% 90% at 22% 20%, ${palette.wash} 0%, transparent 72%)`
                  : 'transparent',
              }}
              className={`relative border-b border-white/10 px-8 py-11 transition-[opacity,background] duration-300 lg:px-12 xl:px-16 xl:py-13 ${
                isRightCol ? 'border-l border-white/10' : ''
              }`}
            >
              {/* Crisp hairline accent bar gliding along the top edge on hover */}
              <span
                aria-hidden="true"
                style={{
                  backgroundColor: palette.accent,
                  transform: `scaleX(${isActive ? 1 : 0})`,
                  transformOrigin: '0% 50%',
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setPinnedIndex((curr) => (curr === index ? null : index))}
                className="block w-full max-w-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-ink-primary"
                        >
                          <DiamondBullet color={palette.ink} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <a
                        href="#contact"
                        onClick={(event) => {
                          if (onNavigate) {
                            event.preventDefault()
                            onNavigate('/#contact')
                          }
                        }}
                        style={{
                          ['--svc-accent' as string]: palette.accent,
                        }}
                        className="inline-flex h-9 items-center rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-[var(--accent-ink)] transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[var(--svc-accent)] hover:text-[#0f1520]"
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
                className="flex min-h-14 w-full items-center justify-between gap-3 py-4 text-left"
              >
                <div className="min-w-0">
                  <span
                    style={{ color: isOpen ? palette.ink : undefined }}
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft"
                  >
                    {palette.kicker}
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  style={{ color: isOpen ? palette.ink : undefined }}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 text-ink-soft transition-colors"
                >
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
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
                      className="mb-5 border-l-2 pl-4"
                    >
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-2.5 text-sm text-ink-primary">
                            <DiamondBullet color={palette.ink} />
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
                          ['--svc-accent' as string]: palette.accent,
                        }}
                        className="mt-5 inline-flex h-9 items-center rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--svc-accent)] hover:text-[#0f1520]"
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
