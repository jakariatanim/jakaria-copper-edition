import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { projects } from '../content'

interface ProjectAccent {
  color: string
  ink: string
  glow: string
  category: string
}

// 4 sharp engineered signal hues (Emerald, Cobalt, Cyan, Coral-Crimson)
const PROJECT_ACCENTS: Record<string, ProjectAccent> = {
  naturique: {
    color: '#10b981',
    ink: '#4ad4a2',
    glow: 'rgba(16, 185, 129, 0.16)',
    category: 'Organic food e-commerce',
  },
  nexora: {
    color: '#3b82f6',
    ink: '#73aafb',
    glow: 'rgba(59, 130, 246, 0.16)',
    category: 'Electronics storefront & API',
  },
  'taaruf-mbti': {
    color: '#06b6d4',
    ink: '#4dd3e8',
    glow: 'rgba(6, 182, 212, 0.16)',
    category: 'Bilingual personality portal',
  },
  'bengal-brews': {
    color: '#e06c75',
    ink: '#ec8f97',
    glow: 'rgba(224, 108, 117, 0.16)',
    category: 'Specialty coffee & bakery',
  },
}

const DEFAULT_ACCENT: ProjectAccent = PROJECT_ACCENTS.naturique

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
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const isRevealed = hoveredIndex !== null
  const activeProject = isRevealed ? (projects[hoveredIndex] ?? projects[0]) : null
  const activeAccent = activeProject
    ? (PROJECT_ACCENTS[activeProject.slug] ?? DEFAULT_ACCENT)
    : DEFAULT_ACCENT
  const activeHost = activeProject ? getHostname(activeProject.liveUrl) : ''

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      {/* Unified single-line 44px section heading + chromatic shimmer hairline */}
      <h2
        id="work-heading"
        className="text-center font-heading text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]"
      >
        Selected Work
      </h2>
      <div className="relative mt-4 h-px w-full overflow-hidden bg-white/10" aria-hidden="true">
        <div
          className="absolute inset-0 h-full opacity-55"
          style={{
            background:
              'linear-gradient(90deg, #10b981 0%, #3b82f6 34%, #06b6d4 67%, #e06c75 100%)',
          }}
        />
        {!shouldReduceMotion && (
          <div
            className="about-header-beam absolute inset-y-0 left-0 w-1/5"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)',
            }}
          />
        )}
      </div>

      {/* Desktop: Option 1 Quiet Index -> Split Reveal (no default image stuck open, zero scroll-lock) */}
      <div
        className="mt-12 hidden min-h-[420px] lg:flex lg:items-center lg:gap-12 xl:gap-16"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {/* Left / Quiet Index hairline rows */}
        <motion.ul
          layout={!shouldReduceMotion}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className={`divide-y divide-white/10 border-y border-white/10 transition-[width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isRevealed ? 'w-[42%] shrink-0' : 'w-full'
          }`}
        >
          {projects.map((project, idx) => {
            const accent = PROJECT_ACCENTS[project.slug] ?? DEFAULT_ACCENT
            const isCurrent = hoveredIndex === idx
            const isDimmed = isRevealed && !isCurrent
            const shortTitle = project.title.split(' — ')[0]
            const hasGithub = !project.isRepoPrivate && Boolean(project.githubUrl.trim())
            const hasLive = Boolean(project.liveUrl.trim())

            return (
              <li
                key={project.slug}
                onMouseEnter={() => setHoveredIndex(idx)}
                className="relative"
              >
                {/* Sliding vertical color marker */}
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: accent.color,
                    transform: `scaleY(${isCurrent ? 1 : 0})`,
                  }}
                  className="pointer-events-none absolute -left-3 top-5 bottom-5 w-[2.5px] rounded-full transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />

                {/* Soft unclipped color wash behind active row */}
                <span
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(ellipse at 18% 50%, ${accent.glow} 0%, transparent 72%)`,
                    opacity: isCurrent ? 0.55 : 0,
                  }}
                  className="pointer-events-none absolute -inset-x-3 inset-y-0 transition-opacity duration-300"
                />

                <div
                  style={{ opacity: isDimmed ? 0.66 : 1 }}
                  className={`relative transition-[padding,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCurrent ? 'py-6' : 'py-7'
                  } ${isCurrent && !shouldReduceMotion ? 'translate-x-1.5' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.slug)}
                    onFocus={() => setHoveredIndex(idx)}
                    className="flex w-full items-baseline justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <h3
                      style={{ color: isCurrent ? accent.ink : 'var(--ink-primary)' }}
                      className={`font-heading font-semibold tracking-tight transition-[color,font-size] duration-250 ${
                        isRevealed
                          ? 'text-xl xl:text-2xl'
                          : 'text-2xl xl:text-[1.85rem]'
                      }`}
                    >
                      {shortTitle}
                    </h3>
                    <span
                      style={{ color: isCurrent ? accent.ink : undefined }}
                      className={`shrink-0 text-xs transition-colors duration-250 ${
                        isCurrent ? 'font-medium' : 'text-ink-soft'
                      }`}
                    >
                      {accent.category}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isCurrent && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink-muted">
                          {project.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-5">
                          <button
                            type="button"
                            onClick={() => onOpenProject(project.slug)}
                            style={{ backgroundColor: accent.color }}
                            className="inline-flex h-9 items-center rounded-full px-5 text-xs font-semibold text-[#161b24] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-115"
                          >
                            Read case study
                          </button>
                          {hasLive && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-medium text-ink-primary transition-colors hover:text-[#73aafb]"
                            >
                              Live site
                            </a>
                          )}
                          {hasGithub && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-medium text-ink-soft transition-colors hover:text-[#73aafb]"
                            >
                              Source code
                            </a>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            )
          })}
        </motion.ul>

        {/* Right: Single crisp browser-framed preview (reveals ONLY on hover/focus) */}
        <AnimatePresence mode="popLayout">
          {isRevealed && activeProject && (
            <motion.div
              key="work-preview-stage"
              initial={shouldReduceMotion ? false : { opacity: 0, x: 32, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, x: 24, scale: 0.96 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex-1"
            >
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${activeAccent.glow} 0%, transparent 68%)`,
                }}
                className="pointer-events-none absolute -inset-12 -z-0 transition-[background] duration-500"
              />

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
                style={{
                  borderColor: `${activeAccent.color}55`,
                  boxShadow: `0 26px 72px rgba(6, 9, 14, 0.56), 0 0 38px ${activeAccent.glow}`,
                }}
                className="group relative z-10 cursor-pointer overflow-hidden rounded-2xl border bg-[#171e28] transition-[border-color,box-shadow] duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div
                      className="flex h-9 items-center justify-between border-b border-white/12 bg-[#141a24] px-4"
                      aria-hidden="true"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/18" />
                        <span className="h-2 w-2 rounded-full bg-white/18" />
                        <span className="h-2 w-2 rounded-full bg-white/18" />
                      </div>
                      {activeHost && (
                        <span className="truncate font-mono text-[11px] text-white/45">
                          {activeHost}
                        </span>
                      )}
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: activeAccent.color }}
                      />
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0d11]">
                      <img
                        src={activeProject.previewImage}
                        alt={activeProject.previewAlt}
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile / Tablet: Clean chromatic vertical stack */}
      <div className="mt-8 space-y-10 lg:hidden">
        {projects.map((project) => {
          const accent = PROJECT_ACCENTS[project.slug] ?? DEFAULT_ACCENT
          const host = getHostname(project.liveUrl)
          return (
            <article key={project.slug} className="space-y-3.5">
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
                style={{ borderColor: `${accent.color}50` }}
                className="overflow-hidden rounded-xl border bg-[#171e28]"
              >
                <div
                  className="flex h-7 items-center justify-between border-b border-white/12 bg-[#141a24] px-3"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/18" />
                    <span className="h-2 w-2 rounded-full bg-white/18" />
                    <span className="h-2 w-2 rounded-full bg-white/18" />
                  </div>
                  {host && <span className="truncate font-mono text-[10px] text-white/45">{host}</span>}
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent.color }} />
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
                <p className="text-xs font-medium" style={{ color: accent.ink }}>
                  {accent.category}
                </p>
                <h3 className="mt-1 font-heading text-xl font-semibold text-ink-primary sm:text-2xl">
                  {project.title.split(' — ')[0]}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.slug)}
                    style={{ backgroundColor: accent.color }}
                    className="inline-flex min-h-10 items-center rounded-full px-4.5 text-xs font-semibold text-[#161b24]"
                  >
                    Read case study
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs font-medium text-ink-primary transition-colors hover:border-white/30"
                    >
                      <span>Live site</span>
                      <span aria-hidden="true">↗</span>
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
