import { Fragment, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { processSteps } from '../content'

interface DiamondTheme {
  accent: string
  solidActive: string
  solidIdle: string
  borderIdle: string
  glow: string
  before: string
  highlight: string
  after: string
  iconAnim: string
}

// 4 completely distinct, saturated, high-contrast hues (Purple, Blue, Emerald, Crimson)
// — zero yellow, zero washed-out pastel bleed against white text.
const DIAMOND_THEMES: DiamondTheme[] = [
  {
    accent: '#a855f7',
    solidActive: '#1c102b',
    solidIdle: '#0d0f15',
    borderIdle: 'rgba(168, 85, 247, 0.34)',
    glow: '0 16px 42px rgba(168, 85, 247, 0.30)',
    before: 'We clarify what you need, who it serves, and ',
    highlight: 'what success looks like',
    after: '.',
    iconAnim: 'process-icon-scan',
  },
  {
    accent: '#3b82f6',
    solidActive: '#0d1c36',
    solidIdle: '#0d0f15',
    borderIdle: 'rgba(59, 130, 246, 0.34)',
    glow: '0 16px 42px rgba(59, 130, 246, 0.30)',
    before: 'Screen layouts, data structure, and ',
    highlight: 'user flows mapped cleanly',
    after: '.',
    iconAnim: 'process-icon-lift',
  },
  {
    accent: '#10b981',
    solidActive: '#08241b',
    solidIdle: '#0d0f15',
    borderIdle: 'rgba(16, 185, 129, 0.34)',
    glow: '0 16px 42px rgba(16, 185, 129, 0.28)',
    before: 'Features are built, connected, and ',
    highlight: 'tested on phone and desktop',
    after: '.',
    iconAnim: 'process-icon-lift',
  },
  {
    accent: '#f43f5e',
    solidActive: '#2b0f18',
    solidIdle: '#0d0f15',
    borderIdle: 'rgba(244, 63, 94, 0.34)',
    glow: '0 16px 42px rgba(244, 63, 94, 0.30)',
    before: 'Your site ships live with ',
    highlight: 'full source code & clear notes',
    after: '.',
    iconAnim: 'process-icon-rocket',
  },
]

function StageIcon({
  index,
  color,
  animClass,
}: {
  index: number
  color: string
  animClass: string
}) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: `h-9 w-9 lg:h-10 lg:w-10 transition-colors duration-300 ${animClass}`,
    'aria-hidden': true as const,
  }

  if (index === 0) {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg {...common}>
        <polygon points="12 3 21 8 12 13 3 8 12 3" />
        <polyline points="3 13 12 18 21 13" />
        <polyline points="3 17 12 22 21 17" />
      </svg>
    )
  }
  if (index === 2) {
    return (
      <svg {...common}>
        <polyline points="8 7 3 12 8 17" />
        <polyline points="16 7 21 12 16 17" />
        <line x1="14" y1="5" x2="10" y2="19" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
    </svg>
  )
}

export function Process() {
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const currentIndex = hoveredIndex ?? activeIndex
  const currentStep = processSteps[currentIndex] ?? processSteps[0]
  const currentTheme = DIAMOND_THEMES[currentIndex] ?? DIAMOND_THEMES[0]

  // Continuous living sequential wave (pauses cleanly while hovering a diamond)
  useEffect(() => {
    if (shouldReduceMotion || hoveredIndex !== null) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % processSteps.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [shouldReduceMotion, hoveredIndex])

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      {/* Unified single-line section heading */}
      <h2
        id="process-heading"
        className="font-heading text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]"
      >
        Work Process
      </h2>

      {/* Desktop / Tablet: Animated Diamond Rail + Boxless Large Color-Highlighted Statement */}
      <div className="mt-14 hidden md:block">
        <div
          className="mx-auto flex max-w-6xl items-center justify-between"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {processSteps.map((item, idx) => {
            const theme = DIAMOND_THEMES[idx] ?? DIAMOND_THEMES[0]
            const isCurrent = idx === currentIndex
            const nextTheme = DIAMOND_THEMES[idx + 1]
            const isLit = idx < currentIndex

            return (
              <Fragment key={item.title}>
                {/* Permanent mounted diamond node (instant hover response) */}
                <div
                  className="flex shrink-0 flex-col items-center"
                  onMouseEnter={() => setHoveredIndex(idx)}
                >
                  <div
                    className={shouldReduceMotion ? '' : 'process-breathe'}
                    style={{ animationDelay: `${idx * 0.55}s` }}
                  >
                    <button
                      type="button"
                      aria-expanded={isCurrent}
                      onFocus={() => setHoveredIndex(idx)}
                      onBlur={() => setHoveredIndex((curr) => (curr === idx ? null : curr))}
                      onClick={() => setActiveIndex(idx)}
                      className="flex h-28 w-28 items-center justify-center focus-visible:outline-none lg:h-32 lg:w-32"
                    >
                      <motion.div
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : {
                                rotate: 45,
                                scale: isCurrent ? 1.12 : 1,
                              }
                        }
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          transform: shouldReduceMotion ? 'rotate(45deg)' : undefined,
                          backgroundColor: isCurrent ? theme.solidActive : theme.solidIdle,
                          borderColor: isCurrent ? theme.accent : theme.borderIdle,
                          boxShadow: isCurrent ? theme.glow : '0 10px 28px rgba(0,0,0,0.45)',
                        }}
                        className="flex h-[78px] w-[78px] items-center justify-center rounded-2xl border-2 transition-colors duration-300 lg:h-[90px] lg:w-[90px]"
                      >
                        <div className="-rotate-45">
                          <StageIcon
                            index={idx}
                            color={isCurrent ? theme.accent : `${theme.accent}b8`}
                            animClass={shouldReduceMotion ? '' : theme.iconAnim}
                          />
                        </div>
                      </motion.div>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{ color: isCurrent ? theme.accent : 'var(--ink-primary)' }}
                    className="mt-3 font-heading text-xl font-semibold tracking-tight transition-colors duration-250 lg:text-2xl"
                  >
                    {item.title}
                  </button>
                </div>

                {/* Clean GAP connector with continuous flowing light stream */}
                {idx < processSteps.length - 1 && nextTheme && (
                  <div
                    className="mb-10 flex flex-1 items-center px-3 lg:px-6"
                    aria-hidden="true"
                  >
                    <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="absolute inset-0 transition-opacity duration-500"
                        style={{
                          opacity: isLit ? 0.9 : 0.32,
                          background: `linear-gradient(90deg, ${theme.accent}, ${nextTheme.accent})`,
                        }}
                      />
                      {!shouldReduceMotion && (
                        <div
                          className="process-stream absolute inset-y-0 left-0 w-1/2 rounded-full"
                          style={{
                            animationDelay: `${idx * 0.65}s`,
                            background: `linear-gradient(90deg, transparent, ${nextTheme.accent}, rgba(255,255,255,0.9), transparent)`,
                          }}
                        />
                      )}
                    </div>
                    <svg
                      viewBox="0 0 12 12"
                      className="-ml-1 h-3.5 w-3.5 shrink-0 transition-colors duration-300"
                      fill="none"
                      stroke={isLit ? nextTheme.accent : `${nextTheme.accent}7a`}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 2.5 8 6l-4 3.5" />
                    </svg>
                  </div>
                )}
              </Fragment>
            )
          })}
        </div>

        {/* Option 2: Boxless large centered statement with bold matching inline color highlight */}
        <div className="mx-auto mt-14 flex min-h-[84px] max-w-3xl items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentStep.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-2xl font-semibold leading-snug tracking-tight text-white lg:text-[2rem]"
            >
              {currentTheme.before}
              <span style={{ color: currentTheme.accent }}>{currentTheme.highlight}</span>
              {currentTheme.after}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: Vertical always-animated diamond flow with bold color-highlighted copy */}
      <div className="relative mt-10 pl-20 md:hidden">
        <div
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(168,85,247,0.65) 0%, rgba(59,130,246,0.65) 33%, rgba(16,185,129,0.65) 66%, rgba(244,63,94,0.65) 100%)',
          }}
          className="pointer-events-none absolute left-7 top-8 bottom-8 w-[2px] -translate-x-1/2 rounded-full"
        />

        <div className="space-y-6">
          {processSteps.map((item, idx) => {
            const theme = DIAMOND_THEMES[idx] ?? DIAMOND_THEMES[0]
            const isCurrent = idx === currentIndex
            return (
              <div key={item.title} className="relative">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isCurrent}
                  className="flex min-h-14 w-full items-center text-left focus-visible:outline-none"
                >
                  <div
                    className={`absolute -left-20 top-0 flex h-14 w-14 items-center justify-center ${
                      shouldReduceMotion ? '' : 'process-breathe'
                    }`}
                    style={{ animationDelay: `${idx * 0.5}s` }}
                  >
                    <div
                      style={{
                        backgroundColor: isCurrent ? theme.solidActive : theme.solidIdle,
                        borderColor: isCurrent ? theme.accent : theme.borderIdle,
                        boxShadow: isCurrent ? theme.glow : 'none',
                      }}
                      className="flex h-11 w-11 rotate-45 items-center justify-center rounded-xl border-2 transition-colors"
                    >
                      <div className="-rotate-45 scale-[0.58]">
                        <StageIcon
                          index={idx}
                          color={theme.accent}
                          animClass={shouldReduceMotion ? '' : theme.iconAnim}
                        />
                      </div>
                    </div>
                  </div>

                  <span
                    style={{ color: isCurrent ? theme.accent : 'var(--ink-primary)' }}
                    className="font-heading text-xl font-semibold transition-colors"
                  >
                    {item.title}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isCurrent && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-2 pb-2 font-heading text-base font-medium leading-relaxed text-white">
                        {theme.before}
                        <span style={{ color: theme.accent }}>{theme.highlight}</span>
                        {theme.after}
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
