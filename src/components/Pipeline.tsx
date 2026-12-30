import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

type StageId = 'frontend' | 'backend' | 'database' | 'edge'

interface StageTheme {
  accent: string
  ink: string
  accentInk: string
  screenBg: string
  glow: string
  softBg: string
}

interface ArchitectureStage {
  id: StageId
  tag: string
  title: string
  description: string
  theme: StageTheme
}

// 4 harmonious Deep Navy Charcoal accents (Iris, Sky, Mint, Soft Rose)
const STAGES: ArchitectureStage[] = [
  {
    id: 'frontend',
    tag: 'Client',
    title: 'Frontend UI',
    description: 'Fast, responsive interfaces built for clarity.',
    theme: {
      accent: '#a796e0',
      ink: '#beb1ea',
      accentInk: '#161b24',
      screenBg: '#191628',
      glow: 'rgba(167, 150, 224, 0.2)',
      softBg: 'rgba(167, 150, 224, 0.14)',
    },
  },
  {
    id: 'backend',
    tag: 'Server',
    title: 'Backend API',
    description: 'Clean server logic, auth, and input validation.',
    theme: {
      accent: '#82b0f0',
      ink: '#9ec4f5',
      accentInk: '#161b24',
      screenBg: '#131d2e',
      glow: 'rgba(130, 176, 240, 0.2)',
      softBg: 'rgba(130, 176, 240, 0.14)',
    },
  },
  {
    id: 'database',
    tag: 'Storage',
    title: 'Database',
    description: 'Structured storage with fast, reliable queries.',
    theme: {
      accent: '#6ec4a6',
      ink: '#8ad4b9',
      accentInk: '#161b24',
      screenBg: '#112220',
      glow: 'rgba(110, 196, 166, 0.2)',
      softBg: 'rgba(110, 196, 166, 0.14)',
    },
  },
  {
    id: 'edge',
    tag: 'Edge',
    title: 'Cloud & Edge',
    description: 'Global CDN hosting, HTTPS, and zero-downtime deploy.',
    theme: {
      accent: '#e092a3',
      ink: '#e9abb8',
      accentInk: '#161b24',
      screenBg: '#231620',
      glow: 'rgba(224, 146, 163, 0.2)',
      softBg: 'rgba(224, 146, 163, 0.14)',
    },
  },
]

function PhoneScreenContent({
  stage,
  onAdvance,
}: {
  stage: ArchitectureStage
  onAdvance?: () => void
}) {
  const { theme } = stage

  if (stage.id === 'frontend') {
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-4">
          <div className="border-b border-white/10 pb-3.5">
            <p className="font-mono text-[10px] text-ink-soft">Lighthouse Score</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span
                className="font-heading text-4xl font-extrabold tracking-tight"
                style={{ color: theme.ink }}
              >
                98
              </span>
              <span className="font-mono text-xs text-ink-soft">/ 100</span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-ink-muted">
              {stage.description}
            </p>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {[
              { label: 'Frame Rate', value: '60fps' },
              { label: 'Layout', value: 'Responsive' },
              { label: 'Accessibility', value: 'WCAG AA' },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2.5">
                <span className="text-[11px] text-ink-muted">{row.label}</span>
                <span className="font-mono text-[11px] text-ink-primary">{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onAdvance}
          style={{ backgroundColor: theme.accent, color: theme.accentInk }}
          className="w-full cursor-pointer rounded-full py-2.5 text-center text-xs font-semibold transition-all duration-200 hover:scale-[1.02] hover:brightness-115 active:scale-[0.98]"
        >
          Next: Backend API
        </button>
      </div>
    )
  }

  if (stage.id === 'backend') {
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-4">
          <div className="border-b border-white/10 pb-3.5">
            <p className="font-mono text-[10px]" style={{ color: theme.ink }}>
              POST /api/records · 200 OK
            </p>
            <p className="mt-1 font-heading text-xl font-bold text-ink-primary">
              Request Verified
            </p>
            <p className="mt-1 text-[11px] leading-snug text-ink-muted">
              {stage.description}
            </p>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {[
              { label: 'Session Auth', status: 'Verified' },
              { label: 'Input Validation', status: 'Clean' },
              { label: 'Role Permission', status: 'Allowed' },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2.5">
                <span className="text-[11px] text-ink-muted">{row.label}</span>
                <span className="font-mono text-[11px]" style={{ color: theme.ink }}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="border-t border-white/[0.08] pt-3 text-center font-mono text-[10px] text-ink-soft">
          Zero Unvalidated Writes
        </p>
      </div>
    )
  }

  if (stage.id === 'database') {
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-4">
          <div className="border-b border-white/10 pb-3.5">
            <p className="font-mono text-[10px] text-ink-soft">Query Latency</p>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span
                className="font-heading text-4xl font-extrabold tracking-tight"
                style={{ color: theme.ink }}
              >
                26
              </span>
              <span className="font-mono text-xs text-ink-soft">ms</span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-ink-muted">
              {stage.description}
            </p>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {[
              { name: 'users_table', meta: 'Indexed' },
              { name: 'records_table', meta: 'Synced' },
              { name: 'audit_logs', meta: 'Protected' },
            ].map((tbl) => (
              <div
                key={tbl.name}
                className="flex items-center justify-between py-2.5 font-mono text-[11px]"
              >
                <span className="text-ink-primary">{tbl.name}</span>
                <span style={{ color: theme.ink }}>{tbl.meta}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="border-t border-white/[0.08] pt-3 text-center font-mono text-[10px] text-ink-soft">
          Parameterized Queries Active
        </p>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-4">
        <div className="border-b border-white/10 pb-3.5">
          <p className="font-mono text-[10px]" style={{ color: theme.ink }}>
            Live Worldwide
          </p>
          <p className="mt-1 font-heading text-xl font-bold text-ink-primary">
            Global Edge CDN
          </p>
          <p className="mt-1 text-[11px] leading-snug text-ink-muted">
            {stage.description}
          </p>

          <div className="mt-3.5 grid grid-cols-3 divide-x divide-white/10 text-center font-mono text-[10px]">
            {['SG', 'EU', 'US'].map((region) => (
              <div key={region} className="px-1">
                <p className="font-semibold text-ink-primary">{region}</p>
                <p className="mt-0.5 text-[10px]" style={{ color: theme.ink }}>
                  Online
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="divide-y divide-white/[0.07]">
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[11px] text-ink-muted">Transport</span>
            <span className="font-mono text-[11px]" style={{ color: theme.ink }}>
              SSL / HTTPS
            </span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[11px] text-ink-muted">Deploy</span>
            <span className="font-mono text-[11px] text-ink-primary">Zero-Downtime</span>
          </div>
        </div>
      </div>

      <p
        className="border-t border-white/[0.08] pt-3 text-center font-mono text-[10px]"
        style={{ color: theme.ink }}
      >
        Production Ready
      </p>
    </div>
  )
}

function RealisticPhone({
  stage,
  shouldReduceMotion,
  onAdvance,
}: {
  stage: ArchitectureStage
  shouldReduceMotion: boolean
  onAdvance?: () => void
}) {
  const { theme } = stage

  return (
    <motion.div
      animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
      transition={
        shouldReduceMotion
          ? undefined
          : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
      }
      className="relative mx-auto w-[240px] sm:w-[270px] lg:w-[238px] xl:w-[258px]"
    >
      {/* Photorealistic phone frame container — clean floating cutout with zero boxed halo */}
      <div className="relative z-10 aspect-[600/1066] w-full">
        <img
          src="/phone-frame.png"
          alt={`Smartphone preview for ${stage.title}`}
          width={600}
          height={1066}
          loading="lazy"
          decoding="async"
          className="pointer-events-none relative z-10 h-full w-full select-none object-contain"
        />

        {/* Live morphing UI mounted precisely inside the phone bezel */}
        <div
          className="absolute bottom-[3.6%] left-[11.2%] right-[11.4%] top-[3.1%] z-20 flex flex-col overflow-hidden rounded-[30px] px-3.5 pb-3.5 pt-2.5 transition-colors duration-400 xl:rounded-[34px] xl:px-4 xl:pb-4 xl:pt-3"
          style={{
            backgroundColor: theme.screenBg,
            color: '#f1f4f8',
            ['--ink-primary' as string]: '#f1f4f8',
            ['--ink-muted' as string]: 'rgba(241,244,248,0.8)',
            ['--ink-soft' as string]: 'rgba(241,244,248,0.62)',
          }}
        >
          {/* Dynamic Island pill matching the mockup */}
          <div
            className="mx-auto mb-3 h-4 w-20 shrink-0 rounded-full bg-black ring-1 ring-white/10 xl:mb-3.5 xl:h-5 xl:w-24"
            aria-hidden="true"
          />

          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={stage.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full"
              >
                <PhoneScreenContent stage={stage} onAdvance={onAdvance} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Home indicator */}
          <div
            className="mx-auto mt-2.5 h-1 w-20 shrink-0 rounded-full bg-white/20 xl:w-24"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.div>
  )
}

export function Pipeline() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null)
  const [mobileIndex, setMobileIndex] = useState<number>(0)

  const currentIndex = hoveredIndex ?? pinnedIndex
  const isRevealed = currentIndex !== null
  const activeStage = isRevealed ? (STAGES[currentIndex] ?? STAGES[0]) : null
  const mobileStage = STAGES[mobileIndex] ?? STAGES[0]

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-28"
    >
      {/* Unified single-line 44px section heading + clean cool-to-rose hairline */}
      <h2
        id="architecture-heading"
        className="text-center font-heading text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]"
      >
        From Interface to Production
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

      {/* Desktop: 4-column typographic strip -> ONLY the phone unfolds directly underneath the hovered column */}
      <div
        className="mt-12 hidden lg:block"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <div
          role="tablist"
          aria-label="Architecture stages"
          className="grid grid-cols-4 divide-x divide-white/10 border-b border-white/10"
        >
          {STAGES.map((stage, idx) => {
            const isCurrent = currentIndex === idx
            const { theme } = stage

            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex((curr) => (curr === idx ? null : curr))}
                onClick={() => setPinnedIndex((curr) => (curr === idx ? null : idx))}
                className="group relative flex flex-col justify-between px-6 py-7 text-left transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] xl:px-8"
              >
                {/* Thin bottom accent hairline on active column (no pill dash, no box!) */}
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: theme.accent,
                    transform: `scaleX(${isCurrent ? 1 : 0})`,
                    transformOrigin: '0% 50%',
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />

                <span
                  style={{ color: isCurrent ? theme.ink : undefined }}
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-250 ${
                    isCurrent ? 'font-medium' : 'text-ink-soft'
                  }`}
                >
                  {stage.tag}
                </span>

                <h3
                  style={{ color: isCurrent ? '#f1f4f8' : 'var(--ink-primary)' }}
                  className={`mt-2.5 font-heading text-2xl font-semibold tracking-tight transition-[color,opacity,transform] duration-250 xl:text-[1.75rem] ${
                    isRevealed && !isCurrent ? 'opacity-45' : 'opacity-100'
                  } ${isCurrent && !shouldReduceMotion ? '-translate-y-0.5' : ''}`}
                >
                  {stage.title}
                </h3>
              </button>
            )
          })}
        </div>

        {/* Phone drops straight down inside the hovered column (zero duplicate title/text!) */}
        <AnimatePresence initial={false}>
          {isRevealed && activeStage && currentIndex !== null && (
            <motion.div
              key="pipeline-phone-rail"
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="relative py-10">
                <motion.div
                  animate={{ x: `${currentIndex * 100}%` }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 280, damping: 32 }
                  }
                  className="flex w-1/4 justify-center px-3"
                >
                  <RealisticPhone
                    stage={activeStage}
                    shouldReduceMotion={shouldReduceMotion}
                    onAdvance={() => {
                      const next = (currentIndex + 1) % STAGES.length
                      setPinnedIndex(next)
                      setHoveredIndex(next)
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile / Tablet: Clean 2x2 pill selectors -> phone unfolds on tap */}
      <div className="mt-7 lg:hidden">
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:justify-center">
          {STAGES.map((stage, index) => {
            const active = mobileIndex === index
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setMobileIndex(index)}
                aria-pressed={active}
                style={
                  active
                    ? {
                        borderColor: stage.theme.accent,
                        backgroundColor: stage.theme.softBg,
                        color: stage.theme.ink,
                      }
                    : {
                        borderColor: `${stage.theme.accent}38`,
                      }
                }
                className={`flex min-h-11 items-center justify-between gap-2 rounded-full border px-3.5 font-mono text-xs transition-all duration-200 sm:gap-3 sm:px-4 ${
                  active
                    ? 'font-semibold'
                    : 'bg-white/[0.03] text-ink-muted hover:text-ink-primary'
                }`}
              >
                <span className="truncate">{stage.title}</span>
                <span
                  aria-hidden="true"
                  style={
                    active
                      ? {
                          borderColor: stage.theme.accent,
                          color: stage.theme.ink,
                        }
                      : {
                          borderColor: `${stage.theme.accent}55`,
                          color: stage.theme.accent,
                        }
                  }
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors"
                >
                  {active ? (
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  )}
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence initial={false}>
          {mobileStage && mobileIndex !== null && (
            <motion.div
              key="mobile-pipeline-phone"
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-7">
                <RealisticPhone
                  stage={mobileStage}
                  shouldReduceMotion={shouldReduceMotion}
                  onAdvance={() => setMobileIndex((prev) => ((prev ?? 0) + 1) % STAGES.length)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
