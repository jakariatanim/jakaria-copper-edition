import { useCallback, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { services } from '../content'
import { useStickyStepWheel } from '../hooks/useStickyStepWheel'
import { isProgrammaticNavigation, smoothScrollTo } from '../lib/scroll'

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

interface ServicesProps {
  onNavigate?: (path: string) => void
}

export function Services({ onNavigate }: ServicesProps) {
  const shouldReduceMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const [scrollIndex, setScrollIndex] = useState<number>(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0)
  const steppingUntilRef = useRef(0)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isProgrammaticNavigation() || performance.now() < steppingUntilRef.current) return
    const next = Math.min(services.length - 1, Math.max(0, Math.floor(latest * services.length)))
    // Scrolling always takes priority over a resting hover cursor so UI never appears frozen
    setHoveredIndex(null)
    setScrollIndex(next)
  })

  // Hovering/focusing any row overrides scroll position temporarily; scrolling resumes live flow
  const currentIndex = hoveredIndex ?? scrollIndex
  const activeService = services[currentIndex] ?? services[0]
  const activePalette = SERVICE_PALETTES[activeService.id] ?? FALLBACK_PALETTE

  const scrollToService = useCallback(
    (index: number) => {
      steppingUntilRef.current = performance.now() + 560
      setHoveredIndex(null)
      setScrollIndex(index)
      const el = trackRef.current
      if (!el || window.innerWidth < 1024) return
      const rect = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable <= 0) return
      const targetTop = window.scrollY + rect.top + ((index + 0.18) / services.length) * scrollable
      smoothScrollTo(targetTop, {
        duration: 0.48,
        reducedMotion: Boolean(shouldReduceMotion),
      })
    },
    [shouldReduceMotion],
  )

  useStickyStepWheel({
    trackRef,
    totalSteps: services.length,
    currentStep: scrollIndex,
    onStepChange: scrollToService,
    disabled: Boolean(shouldReduceMotion),
  })

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-4 py-16 sm:px-6 lg:px-10 lg:py-0"
    >
      {/* Desktop: Pinned scroll sequence (scroll steps 1->4 sequentially, hover overrides instantly) */}
      <div
        ref={trackRef}
        className={`hidden lg:block ${shouldReduceMotion ? 'py-20' : 'relative h-[210vh]'}`}
      >
        <div
          className={
            shouldReduceMotion
              ? 'flex flex-col justify-center'
              : 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16'
          }
        >
          <div className="flex items-end justify-between gap-6">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-300"
                style={{ color: activePalette.accent }}
              >
                What I Build
              </p>
              <h2
                id="services-heading"
                className="mt-2 font-heading text-4xl font-bold tracking-tight text-ink-primary xl:text-5xl"
              >
                Services &amp; Capabilities
              </h2>
            </div>

            {/* Horizontal 4-segment progress rail (distinct from Pipeline's vertical tick ruler) */}
            <div className="flex items-center gap-2 pb-1.5" role="tablist" aria-label="Service progress">
              {services.map((service, idx) => {
                const palette = SERVICE_PALETTES[service.id] ?? FALLBACK_PALETTE
                const active = idx === currentIndex
                const passed = idx < currentIndex
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={service.title}
                    onClick={() => scrollToService(idx)}
                    className="group py-2"
                  >
                    <span
                      className="block h-[3px] rounded-full transition-all duration-300"
                      style={{
                        width: active ? '44px' : '22px',
                        backgroundColor: active
                          ? palette.accent
                          : passed
                            ? `${palette.accent}66`
                            : 'rgba(255, 255, 255, 0.16)',
                        boxShadow: active ? `0 0 12px ${palette.glow}` : 'none',
                      }}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className="mt-10 grid grid-cols-12 items-center gap-12"
            onPointerLeave={() => setHoveredIndex(null)}
          >
            {/* Left: Interactive rows */}
            <div className="col-span-7">
              <div className="h-px w-full bg-white/10" aria-hidden="true" />

              {services.map((service, index) => {
                const palette = SERVICE_PALETTES[service.id] ?? FALLBACK_PALETTE
                const isActive = currentIndex === index
                const isDimmed = hoveredIndex !== null && hoveredIndex !== index

                return (
                  <div key={service.id} className="relative">
                    <button
                      type="button"
                      onPointerEnter={() => setHoveredIndex(index)}
                      onFocus={() => setHoveredIndex(index)}
                      onClick={() => scrollToService(index)}
                      aria-pressed={isActive}
                      style={{ opacity: isDimmed ? 0.38 : 1 }}
                      className="group relative flex w-full items-center justify-between gap-4 py-7 text-left transition-opacity duration-300 xl:py-8"
                    >
                      <h3
                        className="font-heading text-[clamp(1.65rem,2.8vw,2.65rem)] font-bold leading-[1.08] tracking-tight transition-all duration-300 ease-out"
                        style={{
                          color: isActive ? palette.accent : 'var(--ink-primary)',
                          transform:
                            !shouldReduceMotion && isActive ? 'translateX(10px)' : 'translateX(0px)',
                        }}
                      >
                        {service.title}
                      </h3>

                      <span
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
                        style={{
                          borderColor: isActive ? palette.accent : 'rgba(255, 255, 255, 0.14)',
                          backgroundColor: isActive ? palette.soft : 'transparent',
                          color: isActive ? palette.accent : 'var(--ink-muted)',
                          transform: isActive ? 'rotate(-45deg)' : 'rotate(0deg)',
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

                    <div className="relative h-px w-full" aria-hidden="true">
                      <div className="h-full w-full bg-white/10" />
                      <div
                        className="absolute inset-0 origin-left transition-transform duration-500 ease-out"
                        style={{
                          backgroundColor: palette.accent,
                          transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Right: Dedicated preview panel */}
            <div className="col-span-5">
              <div
                className="relative overflow-hidden rounded-3xl border bg-white/[0.025] p-8 backdrop-blur-md transition-colors duration-500 xl:p-10"
                style={{ borderColor: `${activePalette.accent}45` }}
              >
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
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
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
                        onClick={(event) => {
                          if (onNavigate) {
                            event.preventDefault()
                            onNavigate('/#contact')
                          }
                        }}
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
        </div>
      </div>

      {/* Mobile / Tablet: Clean inline accordion */}
      <div className="lg:hidden">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-soft">
            What I Build
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink-primary">
            Services &amp; Capabilities
          </h2>
        </div>

        <div className="mt-8 border-t border-white/10">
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
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <h3
                    className="font-heading text-2xl font-bold tracking-tight transition-colors"
                    style={{ color: isOpen ? palette.accent : 'var(--ink-primary)' }}
                  >
                    {service.title}
                  </h3>
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200"
                    style={{
                      borderColor: isOpen ? palette.accent : 'rgba(255, 255, 255, 0.14)',
                      backgroundColor: isOpen ? palette.soft : 'transparent',
                      color: isOpen ? palette.accent : 'var(--ink-muted)',
                      transform: isOpen ? 'rotate(-45deg)' : 'rotate(0deg)',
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

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-2">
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
                          onClick={(event) => {
                            if (onNavigate) {
                              event.preventDefault()
                              onNavigate('/#contact')
                            }
                          }}
                          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold"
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
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
