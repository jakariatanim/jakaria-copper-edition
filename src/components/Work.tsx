import { useCallback, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { projects } from '../content'
import { useStickyStepWheel } from '../hooks/useStickyStepWheel'
import { isProgrammaticNavigation, smoothScrollTo } from '../lib/scroll'

const PROJECT_CATEGORY: Record<string, string> = {
  naturique: 'Organic food e-commerce',
  nexora: 'Electronics storefront & API',
  'taaruf-mbti': 'Bilingual personality portal',
  'bengal-brews': 'Specialty coffee & bakery',
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

interface WorkProps {
  onOpenProject: (slug: string) => void
}

export function Work({ onOpenProject }: WorkProps) {
  const shouldReduceMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const steppingUntilRef = useRef(0)
  const targetStepRef = useRef<number | null>(null)

  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isProgrammaticNavigation()) return
    const now = performance.now()
    const raw = Math.min(projects.length - 1, Math.max(0, Math.floor(latest * projects.length)))

    if (now < steppingUntilRef.current) {
      // Clear lock early once scroll genuinely enters the target step band
      if (targetStepRef.current !== null && raw === targetStepRef.current) {
        const bandCenter = (targetStepRef.current + 0.5) / projects.length
        if (Math.abs(latest - bandCenter) < 0.06) {
          steppingUntilRef.current = 0
          targetStepRef.current = null
        }
      }
      return
    }

    targetStepRef.current = null
    setActiveIndex(raw)
  })

  const scrollToProject = useCallback(
    (index: number) => {
      const clamped = Math.min(projects.length - 1, Math.max(0, index))
      // Lock scrollYProgress feedback long enough for Lenis easing to settle cleanly inside the band
      steppingUntilRef.current = performance.now() + 760
      targetStepRef.current = clamped
      setActiveIndex(clamped)

      const el = trackRef.current
      if (!el || window.innerWidth < 1024) return
      const rect = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable <= 0) return

      // Aim strictly at the center of each step band (0.125, 0.375, 0.625, 0.875)
      // so the last step (index 3) never hovers near the 0.75 boundary and bounces back to 3.
      const bandCenter = (clamped + 0.5) / projects.length
      const targetTop = window.scrollY + rect.top + bandCenter * scrollable
      smoothScrollTo(targetTop, {
        duration: 0.46,
        reducedMotion: Boolean(shouldReduceMotion),
      })
    },
    [shouldReduceMotion],
  )

  useStickyStepWheel({
    trackRef,
    totalSteps: projects.length,
    currentStep: activeIndex,
    onStepChange: scrollToProject,
    disabled: Boolean(shouldReduceMotion),
  })

  const activeProject = projects[activeIndex] ?? projects[0]
  const activeCategory = PROJECT_CATEGORY[activeProject.slug] ?? activeProject.role
  const activeHost = getHostname(activeProject.liveUrl)
  const hasGithub = !activeProject.isRepoPrivate && Boolean(activeProject.githubUrl.trim())
  const hasLive = Boolean(activeProject.liveUrl.trim())

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-4 py-16 sm:px-6 lg:px-10 lg:py-0"
    >
      {/* Desktop: Quiet sticky split-screen showcase (unified obsidian + copper craft) */}
      <div
        ref={trackRef}
        className={`hidden lg:block ${shouldReduceMotion ? 'py-20' : 'relative h-[300vh]'}`}
      >
        <div
          className={
            shouldReduceMotion
              ? 'flex flex-col justify-center'
              : 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-20 pb-12'
          }
        >
          {/* Minimal header bar */}
          <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-baseline gap-4">
              <p className="text-sm font-medium text-ink-primary">Selected work</p>
              <span className="font-mono text-xs tabular-nums text-ink-soft">
                {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
            </div>

            {/* Quiet horizontal step lines */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Selected projects">
              {projects.map((p, idx) => {
                const active = idx === activeIndex
                return (
                  <button
                    key={p.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={p.title}
                    onClick={() => scrollToProject(idx)}
                    className="py-2 focus-visible:outline-none"
                  >
                    <span
                      className={`block h-[2px] rounded-full transition-[width,background-color] duration-300 ${
                        active ? 'w-12 bg-[var(--accent)]' : 'w-6 bg-white/18 hover:bg-white/35'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-12 xl:gap-16">
            {/* Left column: calm editorial typography, zero pill boxes, zero arrow spam */}
            <div className="col-span-5">
              <div className="min-h-[248px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-sm text-ink-soft">
                      {activeCategory}
                      <span className="mx-2 text-white/25">·</span>
                      <span>{activeProject.status}</span>
                    </p>

                    <h2
                      id="work-heading"
                      className="mt-3 font-heading text-4xl font-semibold leading-[1.06] tracking-tight text-ink-primary xl:text-6xl"
                    >
                      {activeProject.title.split(' — ')[0]}
                    </h2>

                    <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-muted">
                      {activeProject.summary}
                    </p>

                    <p className="mt-5 font-mono text-xs text-ink-soft">
                      {activeProject.tags.slice(0, 4).join(' · ')}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Quiet action row: one solid off-white button + calm text links */}
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject.slug)}
                  className="inline-flex h-10 items-center rounded-lg bg-[#f5f4ef] px-5 text-sm font-medium text-[#090a0e] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090a0e]"
                >
                  Read case study
                </button>

                {hasLive && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-ink-muted transition-colors hover:text-ink-primary"
                  >
                    Live site
                  </a>
                )}

                {hasGithub && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-ink-soft transition-colors hover:text-ink-primary"
                  >
                    Source code
                  </a>
                )}
              </div>
            </div>

            {/* Right column: single matte obsidian plate frame (zero colored glow, zero nested borders) */}
            <div className="col-span-7">
              <div
                role="button"
                tabIndex={0}
                aria-label={`Open case study for ${activeProject.title}`}
                onClick={() => onOpenProject(activeProject.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onOpenProject(activeProject.slug)
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#12141a] transition-colors duration-300 hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Subtle neutral window strip */}
                    <div
                      className="flex h-9 items-center justify-between border-b border-white/8 bg-[#161920] px-4"
                      aria-hidden="true"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/16" />
                        <span className="h-2 w-2 rounded-full bg-white/16" />
                        <span className="h-2 w-2 rounded-full bg-white/16" />
                      </div>
                      {activeHost && (
                        <span className="truncate font-mono text-[11px] text-white/40">
                          {activeHost}
                        </span>
                      )}
                      <span className="w-8" />
                    </div>

                    {/* Sharp static screenshot plate */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0d11]">
                      <img
                        src={activeProject.previewImage}
                        alt={activeProject.previewAlt}
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Calm vertical editorial stack */}
      <div className="space-y-14 lg:hidden">
        <div className="border-b border-white/10 pb-4">
          <p className="text-sm font-medium text-ink-soft">Selected work</p>
          <h2 className="mt-1 font-heading text-3xl font-semibold tracking-tight text-ink-primary">
            Featured projects
          </h2>
        </div>

        {projects.map((project) => {
          const category = PROJECT_CATEGORY[project.slug] ?? project.role
          const host = getHostname(project.liveUrl)
          return (
            <article key={project.slug} className="space-y-4">
              <div
                onClick={() => onOpenProject(project.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onOpenProject(project.slug)
                  }
                }}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#12141a]"
              >
                <div
                  className="flex h-7 items-center justify-between border-b border-white/8 bg-[#161920] px-3"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                  </div>
                  {host && <span className="truncate font-mono text-[10px] text-white/40">{host}</span>}
                  <span className="w-6" />
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0d11]">
                  <img
                    src={project.previewImage}
                    alt={project.previewAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs text-ink-soft">
                  {category}
                  <span className="mx-1.5 text-white/25">·</span>
                  <span>{project.status}</span>
                </p>
                <h3 className="mt-1 font-heading text-2xl font-semibold text-ink-primary">
                  {project.title.split(' — ')[0]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
                <div className="mt-4 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.slug)}
                    className="inline-flex h-9 items-center rounded-lg bg-[#f5f4ef] px-4 text-xs font-medium text-[#090a0e]"
                  >
                    Read case study
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-ink-muted"
                    >
                      Live site
                    </a>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
