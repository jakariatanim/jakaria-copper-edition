import { Fragment, useState } from 'react'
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

// 4 sharp engineered signal hues (Cyan, Cobalt, Emerald, Coral-Crimson — zero blurry neon glow)
const DIAMOND_THEMES: DiamondTheme[] = [
  {
    accent: '#06b6d4',
    solidActive: '#10212a',
    solidIdle: '#181d27',
    borderIdle: 'rgba(6, 182, 212, 0.34)',
    glow: '0 8px 20px rgba(4, 8, 16, 0.45)',
    before: 'We clarify what you need, who it serves, and ',
    highlight: 'what success looks like',
    after: '.',
    iconAnim: 'process-icon-scan',
  },
  {
    accent: '#3b82f6',
    solidActive: '#122038',
    solidIdle: '#181d27',
    borderIdle: 'rgba(59, 130, 246, 0.34)',
    glow: '0 8px 20px rgba(4, 8, 16, 0.45)',
    before: 'Screen layouts, data structure, and ',
    highlight: 'user flows mapped cleanly',
    after: '.',
    iconAnim: 'process-icon-lift',
  },
  {
    accent: '#10b981',
    solidActive: '#0f241f',
    solidIdle: '#181d27',
    borderIdle: 'rgba(16, 185, 129, 0.34)',
    glow: '0 8px 20px rgba(4, 8, 16, 0.45)',
    before: 'Features are built, connected, and ',
    highlight: 'tested on phone and desktop',
    after: '.',
    iconAnim: 'process-icon-lift',
  },
  {
    accent: '#e06c75',
    solidActive: '#26171b',
    solidIdle: '#181d27',
    borderIdle: 'rgba(224, 108, 117, 0.34)',
    glow: '0 8px 20px rgba(4, 8, 16, 0.45)',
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
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const isRevealed = hoveredIndex !== null
  const currentStep = isRevealed ? (processSteps[hoveredIndex] ?? processSteps[0]) : null
  const currentTheme = isRevealed ? (DIAMOND_THEMES[hoveredIndex] ?? DIAMOND_THEMES[0]) : null

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-28"
    >
      {/* Unified single-line section heading */}
      <h2
        id="process-heading"
        className="text-center font-heading text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]"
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
            const isCurrent = hoveredIndex === idx
            const nextTheme = DIAMOND_THEMES[idx + 1]
            const isLit = hoveredIndex !== null && idx < hoveredIndex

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
                      onClick={() => setHoveredIndex((curr) => (curr === idx ? null : idx))}
                      className="flex h-28 w-28 items-center justify-center focus-visible:outline-none lg:h-32 lg:w-32"
                    >
                      <motion.div
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : {
                                rotate: 45,
                                scale: isCurrent ? 1.08 : 1,
                              }
                        }
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          transform: shouldReduceMotion ? 'rotate(45deg)' : undefined,
                          backgroundColor: isCurrent ? theme.solidActive : theme.solidIdle,
                          borderColor: isCurrent ? theme.accent : theme.borderIdle,
                          boxShadow: isCurrent ? theme.glow : '0 6px 18px rgba(4, 8, 16, 0.34)',
                        }}
                        className="relative flex h-[78px] w-[78px] items-center justify-center overflow-hidden rounded-2xl border transition-colors duration-300 lg:h-[90px] lg:w-[90px]"
                      >
                        {/* Sharp spinning 1px edge highlight */}
                        {!shouldReduceMotion && (
                          <span
                            aria-hidden="true"
                            style={{
                              animationDelay: `${idx * -1.4}s`,
                              background: `conic-gradient(from 0deg, transparent 70%, ${theme.accent} 92%, transparent 100%)`,
                            }}
                            className="process-ring-spin pointer-events-none absolute -inset-4 opacity-55"
                          />
                        )}
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundColor: isCurrent ? theme.solidActive : theme.solidIdle,
                          }}
                          className="absolute inset-[1.5px] rounded-[14px] transition-colors duration-300"
                        />
                        <div className="relative z-10 -rotate-45">
                          <StageIcon
                            index={idx}
                            color={isCurrent ? theme.accent : `${theme.accent}cc`}
                            animClass={shouldReduceMotion ? '' : theme.iconAnim}
                          />
                        </div>
                      </motion.div>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setHoveredIndex((curr) => (curr === idx ? null : idx))}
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

        {/* Option 1 Quiet Index: description appears smoothly ONLY on hover/focus/click */}
        <div className="mx-auto mt-10 flex min-h-[76px] max-w-3xl items-center justify-center text-center">
          <AnimatePresence mode="wait">
            {isRevealed && currentStep && currentTheme && (
              <motion.p
                key={currentStep.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-heading text-2xl font-semibold leading-snug tracking-tight text-ink-primary lg:text-[2rem]"
              >
                {currentTheme.before}
                <span style={{ color: currentTheme.accent }}>{currentTheme.highlight}</span>
                {currentTheme.after}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: Sharp 2x2 centered grid with crisp animated hairline borders (zero blurry neon glow) */}
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:hidden">
        {processSteps.map((item, idx) => {
          const theme = DIAMOND_THEMES[idx] ?? DIAMOND_THEMES[0]
          return (
            <div
              key={item.title}
              className="flex flex-col items-center text-center"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center ${
                  shouldReduceMotion ? '' : 'process-breathe'
                }`}
                style={{ animationDelay: `${idx * 0.5}s` }}
              >
                <div
                  style={{
                    backgroundColor: theme.solidActive,
                    borderColor: theme.borderIdle,
                  }}
                  className="relative flex h-12 w-12 rotate-45 items-center justify-center overflow-hidden rounded-xl border"
                >
                  {!shouldReduceMotion && (
                    <span
                      aria-hidden="true"
                      style={{
                        animationDelay: `${idx * -1.4}s`,
                        background: `conic-gradient(from 0deg, transparent 68%, ${theme.accent} 92%, transparent 100%)`,
                      }}
                      className="process-ring-spin pointer-events-none absolute -inset-3 opacity-65"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: theme.solidActive }}
                    className="absolute inset-[1.5px] rounded-[10px]"
                  />
                  <div className="relative z-10 -rotate-45 scale-[0.62]">
                    <StageIcon
                      index={idx}
                      color={theme.accent}
                      animClass={shouldReduceMotion ? '' : theme.iconAnim}
                    />
                  </div>
                </div>
              </div>

              <h3 className="mt-3 font-heading text-base font-semibold tracking-tight text-ink-primary">
                {item.title}
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {theme.before}
                <span style={{ color: theme.accent }}>{theme.highlight}</span>
                {theme.after}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
