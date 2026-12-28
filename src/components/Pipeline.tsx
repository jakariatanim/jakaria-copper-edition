import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'

type StageId = 'frontend' | 'backend' | 'database' | 'edge'

interface StageTheme {
  accent: string
  accentInk: string
  screenBg: string
  glow: string
  softBg: string
  border: string
}

interface ArchitectureStage {
  id: StageId
  tag: string
  title: string
  description: string
  theme: StageTheme
}

const STAGES: ArchitectureStage[] = [
  {
    id: 'frontend',
    tag: 'Client',
    title: 'Frontend UI',
    description: 'Fast, responsive interfaces built for clarity.',
    theme: {
      accent: '#f0a84b',
      accentInk: '#14151b',
      screenBg: '#15120e',
      glow: 'rgba(240, 168, 75, 0.28)',
      softBg: 'rgba(240, 168, 75, 0.12)',
      border: 'rgba(240, 168, 75, 0.42)',
    },
  },
  {
    id: 'backend',
    tag: 'Server',
    title: 'Backend API',
    description: 'Clean server logic, auth, and input validation.',
    theme: {
      accent: '#7dd3fc',
      accentInk: '#0a1220',
      screenBg: '#0e1420',
      glow: 'rgba(125, 211, 252, 0.26)',
      softBg: 'rgba(125, 211, 252, 0.12)',
      border: 'rgba(125, 211, 252, 0.42)',
    },
  },
  {
    id: 'database',
    tag: 'Storage',
    title: 'Database',
    description: 'Structured storage with fast, reliable queries.',
    theme: {
      accent: '#34d399',
      accentInk: '#061812',
      screenBg: '#0d1714',
      glow: 'rgba(52, 211, 153, 0.25)',
      softBg: 'rgba(52, 211, 153, 0.12)',
      border: 'rgba(52, 211, 153, 0.42)',
    },
  },
  {
    id: 'edge',
    tag: 'Edge',
    title: 'Cloud & Edge',
    description: 'Global CDN hosting, HTTPS, and zero-downtime deploy.',
    theme: {
      accent: '#e8927c',
      accentInk: '#1c0e0c',
      screenBg: '#171214',
      glow: 'rgba(232, 146, 124, 0.26)',
      softBg: 'rgba(232, 146, 124, 0.12)',
      border: 'rgba(232, 146, 124, 0.42)',
    },
  },
]

const TICKS = Array.from({ length: 21 }, (_, i) => i)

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
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
              Client View
            </span>
            <span
              className="inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: theme.accent, boxShadow: `0 0 8px ${theme.accent}` }}
            />
          </div>

          <div
            className="rounded-2xl border p-3.5"
            style={{ borderColor: theme.border, backgroundColor: theme.softBg }}
          >
            <p className="font-mono text-[10px] text-ink-soft">Active Workspace</p>
            <p className="mt-1 font-heading text-lg font-bold text-ink-primary">Dashboard UI</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-black/25 p-2.5">
                <p className="font-mono text-[10px] text-ink-soft">Speed</p>
                <p
                  className="mt-0.5 font-heading text-sm font-bold"
                  style={{ color: theme.accent }}
                >
                  98 / 100
                </p>
              </div>
              <div className="rounded-xl bg-black/25 p-2.5">
                <p className="font-mono text-[10px] text-ink-soft">Motion</p>
                <p className="mt-0.5 font-heading text-sm font-bold text-ink-primary">60fps</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
              <span className="text-xs text-ink-primary">Responsive Layout</span>
              <span className="font-mono text-[10px]" style={{ color: theme.accent }}>
                Ready
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
              <span className="text-xs text-ink-primary">Accessible Forms</span>
              <span className="font-mono text-[10px]" style={{ color: theme.accent }}>
                AA
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onAdvance}
          style={{ backgroundColor: theme.accent, color: theme.accentInk }}
          className="w-full cursor-pointer rounded-full py-2.5 text-center text-xs font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Next: Backend API →
        </button>
      </div>
    )
  }

  if (stage.id === 'backend') {
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
              API Gateway
            </span>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px]"
              style={{ backgroundColor: theme.softBg, color: theme.accent }}
            >
              200 OK
            </span>
          </div>

          <div
            className="rounded-2xl border p-3.5"
            style={{ borderColor: theme.border, backgroundColor: theme.softBg }}
          >
            <p className="font-mono text-[10px]" style={{ color: theme.accent }}>
              POST /api/records
            </p>
            <p className="mt-1 font-heading text-base font-bold text-ink-primary">
              Request Verified
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
              Tokens checked and payloads sanitized before storage.
            </p>
          </div>

          <div className="space-y-2">
            {[
              { label: 'Session Auth', status: 'Verified' },
              { label: 'Input Validation', status: 'Clean' },
              { label: 'Role Permission', status: 'Allowed' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5"
              >
                <span className="text-xs text-ink-primary">{row.label}</span>
                <span className="font-mono text-[10px]" style={{ color: theme.accent }}>
                  ✓ {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl border px-3 py-2 text-center font-mono text-[10px]"
          style={{ borderColor: theme.border, backgroundColor: theme.softBg, color: theme.accent }}
        >
          Zero Unvalidated Writes
        </div>
      </div>
    )
  }

  if (stage.id === 'database') {
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
              SQL Storage
            </span>
            <span className="font-mono text-[10px]" style={{ color: theme.accent }}>
              26ms
            </span>
          </div>

          <div
            className="rounded-2xl border p-3.5"
            style={{ borderColor: theme.border, backgroundColor: theme.softBg }}
          >
            <p className="font-mono text-[10px] text-ink-soft">Indexed Query</p>
            <p className="mt-1 font-heading text-base font-bold text-ink-primary">
              Structured Tables
            </p>
            <div className="mt-3 space-y-1.5">
              {[
                { name: 'users_table', meta: 'Indexed' },
                { name: 'records_table', meta: 'Synced' },
                { name: 'audit_logs', meta: 'Safe' },
              ].map((tbl) => (
                <div
                  key={tbl.name}
                  className="flex items-center justify-between rounded-lg bg-black/30 px-2.5 py-2 font-mono text-[10px]"
                >
                  <span className="text-ink-primary">{tbl.name}</span>
                  <span style={{ color: theme.accent }}>{tbl.meta}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-ink-muted">Query Latency</span>
              <span
                className="font-mono text-xs font-semibold"
                style={{ color: theme.accent }}
              >
                26 ms
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full w-4/5 rounded-full"
                style={{ backgroundColor: theme.accent }}
              />
            </div>
          </div>
        </div>

        <div
          className="rounded-xl border px-3 py-2 text-center font-mono text-[10px]"
          style={{ borderColor: theme.border, backgroundColor: theme.softBg, color: theme.accent }}
        >
          Parameterized Queries Active
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
            Global Edge
          </span>
          <span
            className="inline-flex items-center gap-1 font-mono text-[10px]"
            style={{ color: theme.accent }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.accent, boxShadow: `0 0 8px ${theme.accent}` }}
            />
            Live
          </span>
        </div>

        <div
          className="rounded-2xl border p-3.5"
          style={{ borderColor: theme.border, backgroundColor: theme.softBg }}
        >
          <p className="font-mono text-[10px]" style={{ color: theme.accent }}>
            Production Deploy
          </p>
          <p className="mt-1 font-heading text-base font-bold text-ink-primary">
            Shipped Worldwide
          </p>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {['SG', 'EU', 'US'].map((region) => (
              <div
                key={region}
                className="rounded-lg border border-white/10 bg-black/30 py-2 text-center font-mono text-[10px]"
              >
                <p className="font-semibold text-ink-primary">{region}</p>
                <p style={{ color: theme.accent }}>OK</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
            <span className="text-xs text-ink-primary">SSL / HTTPS</span>
            <span className="font-mono text-[10px]" style={{ color: theme.accent }}>
              Locked
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
            <span className="text-xs text-ink-primary">Zero-Downtime</span>
            <span className="font-mono text-[10px]" style={{ color: theme.accent }}>
              Active
            </span>
          </div>
        </div>
      </div>

      <div
        className="rounded-full border py-2 text-center font-mono text-[11px] font-semibold"
        style={{ borderColor: theme.border, backgroundColor: theme.softBg, color: theme.accent }}
      >
        Production Ready
      </div>
    </div>
  )
}

function RealisticPhone({
  stage,
  shouldReduceMotion,
  onAdvance,
}: {
  stage: ArchitectureStage
  shouldReduceMotion: boolean | null
  onAdvance?: () => void
}) {
  const { theme } = stage

  return (
    <div className="relative mx-auto w-[280px] sm:w-[310px] lg:w-[325px] xl:w-[340px]">
      {/* Dynamic tinted studio glow behind the titanium frame */}
      <div
        className="pointer-events-none absolute -inset-12 rounded-full blur-3xl transition-all duration-500"
        style={{
          background: `radial-gradient(circle, ${theme.glow} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Photorealistic phone frame container matching 600x1066 aspect */}
      <div className="relative aspect-[600/1066] w-full">
        <img
          src="/phone-frame.png"
          alt="Smartphone showing application architecture layer"
          width={600}
          height={1066}
          loading="lazy"
          decoding="async"
          className="pointer-events-none relative z-10 h-full w-full select-none object-contain drop-shadow-[0_32px_70px_rgba(0,0,0,0.72)]"
        />

        {/* Live morphing UI mounted precisely inside the phone bezel */}
        <div
          className="absolute bottom-[3.6%] left-[11.2%] right-[11.4%] top-[3.1%] z-20 flex flex-col overflow-hidden rounded-[34px] px-4 pb-4 pt-3 transition-colors duration-500 sm:rounded-[38px]"
          style={{ backgroundColor: theme.screenBg }}
        >
          {/* Subtle Dynamic Island pill matching the mockup */}
          <div
            className="mx-auto mb-3.5 h-5 w-24 shrink-0 rounded-full bg-black ring-1 ring-white/10"
            aria-hidden="true"
          />

          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <PhoneScreenContent stage={stage} onAdvance={onAdvance} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Home indicator */}
          <div
            className="mx-auto mt-3 h-1 w-24 shrink-0 rounded-full bg-white/20"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  )
}

export function Pipeline() {
  const shouldReduceMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const STAGE_START = 0.28

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const normalized = (latest - STAGE_START) / (1 - STAGE_START)
    const next = Math.min(STAGES.length - 1, Math.max(0, Math.floor(normalized * STAGES.length)))
    setActiveIndex(next)
  })

  // Phase 1: Huge centered intro title fades & lifts out as scrolling begins
  const introOpacity = useTransform(scrollYProgress, [0, 0.14, 0.26], [1, 1, 0])
  const introScale = useTransform(scrollYProgress, [0, 0.14, 0.26], [1, 1, 0.9])
  const introY = useTransform(scrollYProgress, [0, 0.14, 0.26], [0, 0, -56])
  const introPointer = useTransform(scrollYProgress, (v) => (v > 0.24 ? 'none' : 'auto'))

  // Phase 2: Compact top-left header, phone, narrative & tick ruler emerge smoothly
  const stageOpacity = useTransform(scrollYProgress, [0.18, 0.3], [0, 1])
  const stageHeaderY = useTransform(scrollYProgress, [0.18, 0.3], [18, 0])
  const phoneY = useTransform(scrollYProgress, [0.16, 0.3], [110, 0])
  const phoneScale = useTransform(scrollYProgress, [0.16, 0.3, 0.65, 1], [0.88, 1, 1.02, 0.98])
  const phoneRotate = useTransform(scrollYProgress, [0.28, 0.64, 1], [-1.5, 0, 1.5])
  const tickProgress = useTransform(scrollYProgress, [STAGE_START, 1], ['0%', '100%'])

  const activeStage = STAGES[activeIndex] ?? STAGES[0]
  const activeAccent = activeStage.theme.accent

  const scrollToStage = (index: number) => {
    setActiveIndex(index)
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const scrollable = el.offsetHeight - window.innerHeight
    if (scrollable <= 0) return
    const stageFraction = STAGE_START + ((index + 0.15) / STAGES.length) * (1 - STAGE_START)
    const targetTop = window.scrollY + rect.top + stageFraction * scrollable
    window.scrollTo({ top: targetTop, behavior: shouldReduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-4 py-16 sm:px-6 lg:px-10 lg:py-0"
    >
      {/* Desktop: Apple-style intro headline -> scroll-reveal phone -> 4-theme journey */}
      <div
        ref={trackRef}
        className={`hidden lg:block ${shouldReduceMotion ? 'py-16' : 'relative h-[380vh]'}`}
      >
        <div
          className={
            shouldReduceMotion
              ? 'flex flex-col justify-center'
              : 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-20 pb-8'
          }
        >
          {/* Cinematic Centered Intro Overlay (Desktop only, no phone visible yet) */}
          {!shouldReduceMotion && (
            <motion.div
              style={{
                opacity: introOpacity,
                scale: introScale,
                y: introY,
                pointerEvents: introPointer,
              }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
              aria-hidden="true"
            >
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent)]">
                Architecture
              </p>
              <p className="mt-4 max-w-4xl font-heading text-5xl font-extrabold leading-[1.06] tracking-tight text-ink-primary xl:text-7xl">
                From Interface
                <br />
                <span className="hero-copper-shimmer">to Production</span>
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted xl:text-lg">
                A clean look at how I design, secure, and ship modern web applications.
              </p>
              <div className="mt-10 flex flex-col items-center gap-2 text-ink-soft">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  Scroll to explore
                </span>
                <span className="h-7 w-[1.5px] rounded-full bg-gradient-to-b from-[var(--accent)] to-transparent" />
              </div>
            </motion.div>
          )}

          {/* Main Pinned Stage (fades & glides in as intro lifts away) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: stageOpacity }}
            className="mx-auto w-full max-w-6xl"
          >
            <motion.div
              style={shouldReduceMotion ? undefined : { y: stageHeaderY }}
              className="max-w-xl"
            >
              <p
                className="font-mono text-xs uppercase tracking-wider transition-colors duration-500"
                style={{ color: activeAccent }}
              >
                Architecture
              </p>
              <h2
                id="architecture-heading"
                className="mt-1.5 font-heading text-3xl font-bold text-ink-primary xl:text-4xl"
              >
                From Interface to Production
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                A clean look at how I design, secure, and ship modern web applications.
              </p>
            </motion.div>

            <div className="mt-6 grid w-full grid-cols-12 items-center gap-6">
              {/* Left: Single clean bold narrative synced to stage theme color */}
              <div className="col-span-4 space-y-6 pr-2">
                <div className="min-h-[140px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3
                        className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight transition-colors duration-500 xl:text-5xl"
                        style={{ color: activeAccent }}
                      >
                        {activeStage.title}
                      </h3>
                      <p className="mt-3.5 max-w-xs text-base leading-relaxed text-ink-muted">
                        {activeStage.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Minimal clickable stage dots */}
                <div className="flex items-center gap-2" role="tablist" aria-label="Architecture stages">
                  {STAGES.map((stage, idx) => {
                    const active = idx === activeIndex
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={stage.title}
                        onClick={() => scrollToStage(idx)}
                        style={{
                          backgroundColor: active ? stage.theme.accent : 'rgba(255,255,255,0.2)',
                        }}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          active ? 'w-10' : 'w-3 hover:opacity-80'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>

              {/* Center: Photorealistic Titanium Smartphone (rises smoothly from below) */}
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : { y: phoneY, scale: phoneScale, rotateZ: phoneRotate }
                }
                className="col-span-5 flex items-center justify-center"
              >
                <RealisticPhone
                  stage={activeStage}
                  shouldReduceMotion={shouldReduceMotion}
                  onAdvance={() => scrollToStage((activeIndex + 1) % STAGES.length)}
                />
              </motion.div>

              {/* Right: Minimal vertical tick ruler synced to active theme color */}
              <div className="col-span-3 flex items-center justify-end gap-5">
                <div className="flex h-64 flex-col justify-between text-right">
                  {STAGES.map((stage, idx) => {
                    const active = idx === activeIndex
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => scrollToStage(idx)}
                        style={active ? { color: stage.theme.accent } : undefined}
                        className={`font-mono text-xs uppercase tracking-wider transition-colors duration-300 ${
                          active ? 'font-semibold' : 'text-ink-soft hover:text-ink-primary'
                        }`}
                      >
                        {stage.tag}
                      </button>
                    )
                  })}
                </div>

                <div
                  className="relative flex h-64 w-6 flex-col items-end justify-between py-1"
                  aria-hidden="true"
                >
                  {TICKS.map((tick) => {
                    const major = tick % 5 === 0
                    return (
                      <span
                        key={tick}
                        className={`h-[1.5px] rounded-full ${
                          major ? 'w-4 bg-white/45' : 'w-2 bg-white/15'
                        }`}
                      />
                    )
                  })}
                  {!shouldReduceMotion && (
                    <motion.span
                      style={{
                        top: tickProgress,
                        backgroundColor: activeAccent,
                        boxShadow: `0 0 12px ${activeAccent}`,
                      }}
                      className="absolute right-0 h-[3px] w-6 -translate-y-1/2 rounded-full transition-colors duration-500"
                    />
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile / Tablet: Same 4-theme photorealistic phone + pill selectors */}
      <div className="lg:hidden">
        <div className="max-w-xl">
          <p
            className="font-mono text-xs uppercase tracking-wider transition-colors duration-500"
            style={{ color: activeAccent }}
          >
            Architecture
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-3xl">
            From Interface to Production
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            A clean look at how I design, secure, and ship modern web applications.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {STAGES.map((stage, index) => {
            const active = activeIndex === index
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={active}
                style={
                  active
                    ? {
                        borderColor: stage.theme.accent,
                        backgroundColor: stage.theme.softBg,
                        color: stage.theme.accent,
                      }
                    : undefined
                }
                className={`min-h-10 rounded-full border px-3.5 font-mono text-xs transition-all ${
                  active
                    ? 'font-semibold'
                    : 'border-white/10 bg-white/[0.03] text-ink-soft hover:text-ink-primary'
                }`}
              >
                {stage.title}
              </button>
            )
          })}
        </div>

        <div className="mt-8">
          <RealisticPhone
            stage={activeStage}
            shouldReduceMotion={shouldReduceMotion}
            onAdvance={() => setActiveIndex((prev) => (prev + 1) % STAGES.length)}
          />
        </div>

        <div className="mx-auto mt-6 max-w-sm text-center">
          <p
            className="font-heading text-xl font-bold transition-colors duration-500"
            style={{ color: activeAccent }}
          >
            {activeStage.title}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{activeStage.description}</p>
        </div>
      </div>
    </section>
  )
}
