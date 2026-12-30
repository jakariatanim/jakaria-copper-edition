import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { profile } from '../content'
import type { CredentialItem } from '../content/types'
import { isProgrammaticNavigation, smoothScrollTo } from '../lib/scroll'
import { MagneticButton } from './MagneticButton'

const isPlaceholder = (value: string) => !value.trim()

interface MilestoneTheme {
  dot: string
  ink: string
  solidActive: string
  glow: string
  orb: string
  textGlow: string
}

// 4 harmonious Deep Navy Charcoal accents (Iris, Mint, Sky, Soft Rose)
const MILESTONE_THEMES: MilestoneTheme[] = [
  {
    dot: '#a796e0',
    ink: '#beb1ea',
    solidActive: '#262138',
    glow: '0 0 22px rgba(167, 150, 224, 0.42)',
    orb: 'rgba(167, 150, 224, 0.2)',
    textGlow: '0 0 24px rgba(167, 150, 224, 0.26)',
  },
  {
    dot: '#6ec4a6',
    ink: '#8ad4b9',
    solidActive: '#182b2a',
    glow: '0 0 22px rgba(110, 196, 166, 0.42)',
    orb: 'rgba(110, 196, 166, 0.2)',
    textGlow: '0 0 24px rgba(110, 196, 166, 0.26)',
  },
  {
    dot: '#82b0f0',
    ink: '#9ec4f5',
    solidActive: '#1c293e',
    glow: '0 0 22px rgba(130, 176, 240, 0.42)',
    orb: 'rgba(130, 176, 240, 0.2)',
    textGlow: '0 0 24px rgba(130, 176, 240, 0.26)',
  },
  {
    dot: '#e092a3',
    ink: '#e9abb8',
    solidActive: '#2f1e29',
    glow: '0 0 22px rgba(224, 146, 163, 0.42)',
    orb: 'rgba(224, 146, 163, 0.2)',
    textGlow: '0 0 24px rgba(224, 146, 163, 0.26)',
  },
]

interface TimelineEntry extends CredentialItem {
  key: string
  theme: MilestoneTheme
}

const BIO_HIGHLIGHTS: Array<{ phrase: string; color: string; delay: string }> = [
  { phrase: 'clear thinking', color: '#82b0f0', delay: '0s' },
  { phrase: 'honest communication', color: '#a796e0', delay: '1.1s' },
  { phrase: 'solid on every screen', color: '#6ec4a6', delay: '2.2s' },
]

function renderHighlightedBio(bio: string, reducedMotion: boolean) {
  let parts: Array<{ text: string; color?: string; delay?: string }> = [{ text: bio }]
  for (const { phrase, color, delay } of BIO_HIGHLIGHTS) {
    parts = parts.flatMap((part) => {
      if (part.color || !part.text.includes(phrase)) return [part]
      const segments = part.text.split(phrase)
      const next: Array<{ text: string; color?: string; delay?: string }> = []
      segments.forEach((seg, idx) => {
        if (seg) next.push({ text: seg })
        if (idx < segments.length - 1) next.push({ text: phrase, color, delay })
      })
      return next
    })
  }
  return parts.map((part, idx) =>
    part.color ? (
      <span
        key={idx}
        className={reducedMotion ? '' : 'about-phrase-shimmer'}
        style={{ color: part.color, animationDelay: part.delay }}
      >
        {part.text}
      </span>
    ) : (
      part.text
    ),
  )
}

export function About() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const sectionRef = useRef<HTMLElement>(null)
  const spineRef = useRef<HTMLDivElement>(null)
  const suppressScrollSyncUntilRef = useRef(0)
  const [autoIndex, setAutoIndex] = useState(0)
  const [scrollOverride, setScrollOverride] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null)

  const timeline = useMemo<TimelineEntry[]>(() => {
    const merged = [
      ...profile.certifications.map((item, idx) => ({
        ...item,
        key: `cert-${idx}`,
      })),
      ...profile.education.map((item, idx) => ({
        ...item,
        key: `edu-${idx}`,
      })),
    ]

    merged.sort((a, b) => {
      const ya = Number.parseInt(a.year, 10)
      const yb = Number.parseInt(b.year, 10)
      if (Number.isFinite(ya) && Number.isFinite(yb)) return yb - ya
      return 0
    })

    return merged.map((entry, idx) => ({
      ...entry,
      theme: MILESTONE_THEMES[idx % MILESTONE_THEMES.length],
    }))
  }, [])

  // Always-on sequential spotlight wave (pauses cleanly when hovered/pinned/scrolling)
  useEffect(() => {
    if (shouldReduceMotion || hoveredIndex !== null || pinnedIndex !== null || timeline.length <= 1) {
      return
    }
    const timer = window.setInterval(() => {
      setScrollOverride(null)
      setAutoIndex((prev) => (prev + 1) % timeline.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [shouldReduceMotion, hoveredIndex, pinnedIndex, timeline.length])

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 35%'],
  })
  const headerLineScale = useSpring(sectionProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  const { scrollYProgress: spineProgress } = useScroll({
    target: spineRef,
    offset: ['start 36%', 'end 30%'],
  })
  const smoothSpine = useSpring(spineProgress, {
    stiffness: 165,
    damping: 28,
    restDelta: 0.001,
  })
  const dialParallaxY = useTransform(smoothSpine, [0, 1], [6, -10])

  useMotionValueEvent(spineProgress, 'change', (latest) => {
    if (
      timeline.length === 0 ||
      isProgrammaticNavigation() ||
      performance.now() < suppressScrollSyncUntilRef.current
    ) {
      return
    }
    if (latest <= 0.01 || latest >= 0.99) {
      setScrollOverride(null)
      return
    }
    const next = Math.min(
      timeline.length - 1,
      Math.max(0, Math.floor(latest * timeline.length)),
    )
    setPinnedIndex(null)
    setScrollOverride(next)
  })

  const activeIndex = hoveredIndex ?? pinnedIndex ?? scrollOverride ?? autoIndex
  const activeEntry = timeline[activeIndex] ?? timeline[0]

  const selectMilestone = (idx: number, shouldScroll = false) => {
    suppressScrollSyncUntilRef.current = performance.now() + 950
    setPinnedIndex(idx)
    setAutoIndex(idx)
    setScrollOverride(idx)

    if (!shouldScroll) return
    const el = document.getElementById(`credential-${timeline[idx]?.key}`)
    if (!el) return
    const rect = el.getBoundingClientRect()
    const isComfortable = rect.top >= 96 && rect.bottom <= window.innerHeight - 36
    if (!isComfortable) {
      const targetOffset = -Math.round((window.innerHeight - rect.height) / 2)
      smoothScrollTo(el, {
        offset: targetOffset,
        duration: 0.6,
        reducedMotion: shouldReduceMotion,
      })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      {/* Unified single-line 44px section heading */}
      <h2
        id="about-heading"
        className="text-center font-heading text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]"
      >
        About &amp; Credentials
      </h2>

      {/* Scroll-drawn chromatic hairline with continuous shimmer beam */}
      <div className="relative mt-4 h-px w-full overflow-hidden bg-white/10" aria-hidden="true">
        <motion.div
          style={{
            scaleX: shouldReduceMotion ? 1 : headerLineScale,
            transformOrigin: '0% 50%',
            background:
              'linear-gradient(90deg, #a796e0 0%, #82b0f0 34%, #6ec4a6 67%, #e092a3 100%)',
          }}
          className="absolute inset-0 h-full"
        />
        {!shouldReduceMotion && (
          <div
            className="about-header-beam absolute inset-y-0 left-0 w-1/4"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)',
            }}
          />
        )}
      </div>

      {/* Main asymmetric editorial stage */}
      <div className="mt-7 grid gap-9 lg:mt-10 lg:grid-cols-12 lg:gap-16">
        {/* Left sticky narrative + pure kinetic Year Dial (zero 01/04 numbering, zero Training/Honours label) */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 lg:self-start">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Larger, unique, non-repetitive bio statement (Option 2) */}
            <p className="text-center font-heading text-[1.25rem] font-medium leading-[1.38] tracking-tight text-ink-primary sm:text-2xl lg:text-left lg:text-[clamp(1.4rem,2.05vw,1.98rem)] lg:leading-[1.28]">
              {renderHighlightedBio(profile.bio, shouldReduceMotion)}
            </p>

            {/* Clean primary CV action */}
            <div className="mt-7 flex justify-center lg:justify-start">
              <MagneticButton>
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper btn-sheen group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-7 text-sm font-semibold text-accent-ink sm:text-[15px]"
                >
                  <span>Download CV</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4v12" />
                    <path d="m7 11 5 5 5-5" />
                    <path d="M5 20h14" />
                  </svg>
                </a>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Desktop kinetic Year Dial — pure year with blur-roll flip (no numbering, no kind labels) */}
          {activeEntry && (
            <motion.div
              style={{ y: shouldReduceMotion ? 0 : dialParallaxY }}
              className="mt-8 hidden lg:block xl:mt-10"
            >
              <div className="relative flex min-h-[72px] items-end overflow-hidden xl:min-h-[92px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeEntry.key}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 28, filter: 'blur(7px)' }
                    }
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, y: -28, filter: 'blur(7px)' }
                    }
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      color: activeEntry.theme.ink,
                      textShadow: activeEntry.theme.textGlow,
                    }}
                    className="block font-heading text-[4.25rem] font-semibold leading-none tracking-tighter tabular-nums transition-[color,text-shadow] duration-300 xl:text-[5.5rem]"
                  >
                    {activeEntry.year}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Clean year selector bars (no numbering) */}
              <div
                className="mt-4 flex items-center gap-2.5"
                role="group"
                aria-label="Highlight credential year"
              >
                {timeline.map((entry, idx) => {
                  const isCurrent = idx === activeIndex
                  return (
                    <button
                      key={entry.key}
                      type="button"
                      aria-pressed={isCurrent}
                      aria-label={`Highlight ${entry.year} ${entry.title}`}
                      onClick={() => selectMilestone(idx, true)}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className="group flex flex-1 flex-col gap-2 rounded py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <span className="relative block h-[2px] w-full overflow-hidden rounded-full bg-white/15">
                        <motion.span
                          initial={false}
                          animate={{ scaleX: isCurrent ? 1 : 0 }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            transformOrigin: '0% 50%',
                            backgroundColor: entry.theme.dot,
                          }}
                          className="absolute inset-0 block h-full w-full rounded-full"
                        />
                      </span>
                      <span
                        className="font-mono text-xs tabular-nums transition-colors duration-200"
                        style={{
                          color: isCurrent
                            ? entry.theme.ink
                            : 'rgba(241, 244, 248, 0.48)',
                        }}
                      >
                        {entry.year}
                      </span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </div>

        {/* Right chromatic timeline — ONLY Title + Institution + Score/Completed */}
        <div
          ref={spineRef}
          className="relative lg:col-span-7"
          onMouseLeave={() => {
            setHoveredIndex(null)
            setPinnedIndex(null)
          }}
        >
          {/* Ambient tinted rail with continuous light spark */}
          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(180deg, rgba(168,85,247,0.34) 0%, rgba(16,185,129,0.28) 36%, rgba(59,130,246,0.28) 68%, rgba(244,63,94,0.34) 100%)',
            }}
            className="pointer-events-none absolute bottom-12 left-[11px] top-12 w-[2px] overflow-hidden rounded-full"
          >
            {!shouldReduceMotion && (
              <div
                className="about-spine-stream absolute inset-x-0 top-0 h-32 w-full rounded-full"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.92) 50%, transparent 100%)',
                }}
              />
            )}
          </div>

          {/* Scroll-linked chromatic gradient beam */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: shouldReduceMotion ? 1 : smoothSpine,
              transformOrigin: '50% 0%',
              background:
                'linear-gradient(180deg, #a796e0 0%, #6ec4a6 36%, #82b0f0 68%, #e092a3 100%)',
            }}
            className="pointer-events-none absolute bottom-12 left-[11px] top-12 w-[2px] rounded-full"
          />

          <ol>
            {timeline.map((entry, idx) => {
              const isActive = idx === activeIndex
              const isDimmed = hoveredIndex !== null && hoveredIndex !== idx
              const hasGrade = Boolean(entry.gradeValue)

              return (
                <motion.li
                  id={`credential-${entry.key}`}
                  key={entry.key}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  className={`group relative pl-10 transition-opacity duration-300 sm:pl-14 ${
                    isDimmed ? 'opacity-45' : 'opacity-100'
                  }`}
                >
                  {/* Unclipped soft circular ambient orb anchored behind the active diamond pin */}
                  <span
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle, ${entry.theme.orb} 0%, transparent 70%)`,
                      opacity: isActive ? 1 : 0,
                      transform: `translate(-50%, -50%) scale(${isActive ? 1 : 0.72})`,
                    }}
                    className="pointer-events-none absolute left-[12px] top-1/2 h-44 w-44 rounded-full transition-[opacity,transform] duration-500"
                  />

                  {/* Expanding concentric beacon ripple on the active diamond pin */}
                  {isActive && !shouldReduceMotion && (
                    <span
                      aria-hidden="true"
                      style={{ borderColor: entry.theme.dot }}
                      className="about-beacon-ring pointer-events-none absolute left-[12px] top-1/2 h-7 w-7 rounded-full border"
                    />
                  )}

                  {/* Breathing diamond timeline pin */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[12px] top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                  >
                    <span
                      className={shouldReduceMotion ? '' : 'about-diamond-idle'}
                      style={{ animationDelay: `${idx * 0.45}s` }}
                    >
                      <motion.span
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : {
                                rotate: 45,
                                scale: isActive ? 1.28 : 0.94,
                              }
                        }
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          transform: shouldReduceMotion ? 'rotate(45deg)' : undefined,
                          backgroundColor: isActive
                            ? entry.theme.solidActive
                            : '#0b0d12',
                          borderColor: isActive
                            ? entry.theme.dot
                            : 'rgba(255, 255, 255, 0.28)',
                          boxShadow: isActive ? entry.theme.glow : 'none',
                        }}
                        className="block h-3.5 w-3.5 rounded-[3px] border-2 transition-colors duration-300"
                      />
                    </span>
                  </span>

                  {/* Clean boxless row — ONLY Title, Institution, Score/Completed */}
                  <div
                    className={`relative py-7 pr-2 sm:py-8 sm:pr-4 ${
                      idx < timeline.length - 1
                        ? 'border-b border-white/[0.08]'
                        : ''
                    }`}
                  >
                    {/* Crisp active accent hairline along the left gutter */}
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: entry.theme.dot,
                        opacity: isActive ? 1 : 0,
                        transform: `scaleY(${isActive ? 1 : 0.3})`,
                      }}
                      className="pointer-events-none absolute left-0 top-7 bottom-7 hidden w-[2px] rounded-full transition-[opacity,transform] duration-300 sm:block"
                    />

                    <div
                      className={`flex flex-col gap-4 pl-1 transition-transform duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:pl-5 ${
                        isActive && !shouldReduceMotion ? 'sm:translate-x-1.5' : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => selectMilestone(idx, false)}
                          onFocus={() => setHoveredIndex(idx)}
                          onBlur={() =>
                            setHoveredIndex((curr) => (curr === idx ? null : curr))
                          }
                          aria-pressed={isActive}
                          className="block w-full rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#161b24]"
                        >
                          <h3
                            style={{
                              color: isActive ? entry.theme.ink : 'var(--ink-primary)',
                            }}
                            className="font-heading text-xl font-semibold leading-snug tracking-tight transition-colors duration-250 sm:text-[1.45rem]"
                          >
                            {entry.title}
                          </h3>

                          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                            {entry.issuer}
                          </p>
                        </button>

                        {entry.verificationUrl &&
                          !isPlaceholder(entry.verificationUrl) && (
                            <a
                              href={entry.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-1.5 border-b border-white/25 pb-0.5 text-xs font-medium text-ink-primary transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              <span>Verify credential</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          )}
                      </div>

                      {/* Right focal readout: bold CGPA/GPA or Completed */}
                      <div className="shrink-0 sm:min-w-[120px] sm:text-right">
                        {hasGrade ? (
                          <div className="inline-flex items-baseline gap-2.5 sm:flex-col sm:items-end sm:gap-0">
                            <span className="font-mono text-xs text-ink-soft">
                              {entry.gradeLabel ?? 'GPA'}
                            </span>
                            <span
                              style={{
                                color: isActive
                                  ? entry.theme.ink
                                  : 'var(--ink-primary)',
                                textShadow: isActive
                                  ? entry.theme.textGlow
                                  : 'none',
                              }}
                              className="mt-0.5 inline-block font-heading text-4xl font-semibold leading-none tracking-tight tabular-nums transition-[color,text-shadow] duration-300 sm:text-[2.85rem]"
                            >
                              {entry.gradeValue}
                            </span>
                            <span
                              aria-hidden="true"
                              style={{
                                backgroundColor: entry.theme.dot,
                                transform: `scaleX(${isActive ? 1 : 0.45})`,
                                opacity: isActive ? 1 : 0.45,
                              }}
                              className="mt-2.5 hidden h-[2px] w-12 origin-right rounded-full transition-[transform,opacity] duration-300 sm:block"
                            />
                          </div>
                        ) : (
                          <div className="inline-flex flex-col sm:items-end">
                            <span
                              style={{
                                color: entry.theme.ink,
                                textShadow: isActive
                                  ? entry.theme.textGlow
                                  : 'none',
                              }}
                              className="inline-flex items-center gap-1.5 font-heading text-lg font-semibold tracking-tight transition-[text-shadow] duration-300 sm:text-xl"
                            >
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-[18px] w-[18px]"
                                aria-hidden="true"
                              >
                                <path d="M4.5 10.5 8.2 14l7.3-8" />
                              </svg>
                              <span>Completed</span>
                            </span>
                            <span
                              aria-hidden="true"
                              style={{
                                backgroundColor: entry.theme.dot,
                                transform: `scaleX(${isActive ? 1 : 0.45})`,
                                opacity: isActive ? 1 : 0.45,
                              }}
                              className="mt-2.5 hidden h-[2px] w-12 origin-right rounded-full transition-[transform,opacity] duration-300 sm:block"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
