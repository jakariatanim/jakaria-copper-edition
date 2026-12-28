import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { projects } from '../content'
import { TiltCard } from './TiltCard'

const isPlaceholder = (value: string) => !value.trim()

interface WorkProps {
  onOpenProject: (slug: string) => void
}

type ViewMode = 'showcase' | 'index'

export function Work({ onOpenProject }: WorkProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All')
  const [viewMode, setViewMode] = useState<ViewMode>('showcase')
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null)
  const shouldReduceMotion = useReducedMotion()

  const filterOptions = useMemo(() => {
    const counts = new Map<string, number>()
    projects.forEach((project) => {
      project.tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) ?? 0) + 1)
      })
    })
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    return [{ label: 'All', count: projects.length }, ...entries.map(([label, count]) => ({ label, count }))]
  }, [])

  const showFilters = projects.length >= 4
  const visibleProjects =
    selectedTag === 'All'
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag))

  const safeIndex = activeIndex >= visibleProjects.length ? 0 : activeIndex
  const featured = visibleProjects[safeIndex] ?? visibleProjects[0]
  const hoveredProject =
    visibleProjects.find((p) => p.slug === hoveredSlug) ?? visibleProjects[0]

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + visibleProjects.length) % visibleProjects.length)
  }
  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % visibleProjects.length)
  }

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            04 · Selected Work
          </p>
          <h2
            id="work-heading"
            className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl"
          >
            Featured Projects
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Project layout view"
            className="glass-surface inline-flex rounded-full p-1 font-mono text-xs"
          >
            {(['showcase', 'index'] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={`min-h-9 rounded-full px-4 capitalize transition-colors ${
                  viewMode === mode
                    ? 'bg-accent font-semibold text-accent-ink'
                    : 'text-ink-soft hover:text-ink-primary'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs text-ink-soft">
            {visibleProjects.length} of {projects.length}
          </span>
        </div>
      </div>

      {/* Dynamic filter pills with computed counts */}
      {showFilters && (
        <div
          className="mt-7 flex flex-wrap gap-2 border-b border-[var(--glass-border)] pb-6"
          role="group"
          aria-label="Filter projects by technology"
        >
          {filterOptions.map((option) => {
            const active = selectedTag === option.label
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedTag(option.label)
                  setActiveIndex(0)
                }}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-accent font-semibold text-accent-ink'
                    : 'border-[var(--glass-border)] text-ink-muted hover:border-[var(--control-border)] hover:text-ink-primary'
                }`}
              >
                <span>{option.label}</span>
                <span className={active ? 'text-accent-ink/75' : 'text-ink-soft'}>
                  {option.count}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* VIEW 1: Numbered Showcase Deck (01 / 04) */}
      {viewMode === 'showcase' && featured && (
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={featured.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Big visual preview */}
              <div className="lg:col-span-7">
                <TiltCard>
                  <a
                    href={`/projects/${featured.slug}`}
                    onClick={(event) => {
                      event.preventDefault()
                      onOpenProject(featured.slug)
                    }}
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-drawer)]"
                  >
                    {!isPlaceholder(featured.previewImage) && (
                      <img
                        src={featured.previewImage}
                        alt={featured.previewAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#090a0e]/90 via-[#090a0e]/40 to-transparent px-5 pb-4 pt-12">
                      <span className="font-mono text-xs text-ink-primary">
                        {String(safeIndex + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')}
                      </span>
                      <span className="rounded-full border border-[var(--accent)]/60 bg-[#090a0e]/75 px-3 py-1 font-mono text-[11px] text-[var(--accent)]">
                        Open Case Study ↗
                      </span>
                    </div>
                  </a>
                </TiltCard>
              </div>

              {/* Project details & selectors */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 font-mono text-xs text-ink-soft">
                  <span className="text-[var(--accent)]">
                    {String(safeIndex + 1).padStart(2, '0')} OF {String(visibleProjects.length).padStart(2, '0')}
                  </span>
                  <span>·</span>
                  <span>{featured.status}</span>
                </div>

                <h3 className="mt-3 font-heading text-2xl font-bold leading-tight text-ink-primary sm:text-3xl">
                  {featured.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {featured.summary}
                </p>

                <p className="mt-4 font-mono text-xs text-ink-soft">
                  Role: <span className="text-ink-primary">{featured.role}</span>
                </p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Project technologies">
                  {featured.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[var(--glass-border)] px-3 py-1 font-mono text-[11px] text-ink-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`/projects/${featured.slug}`}
                    onClick={(event) => {
                      event.preventDefault()
                      onOpenProject(featured.slug)
                    }}
                    className="btn-copper inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink"
                  >
                    <span>Case Study</span>
                    <span aria-hidden="true">→</span>
                  </a>

                  {!featured.isRepoPrivate && !isPlaceholder(featured.githubUrl) && (
                    <a
                      href={featured.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full border border-[var(--control-border)] px-4 text-sm font-medium text-ink-primary hover:border-[var(--accent)]"
                    >
                      GitHub
                    </a>
                  )}

                  {!isPlaceholder(featured.liveUrl) && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full border border-[var(--control-border)] px-4 text-sm font-medium text-ink-primary hover:border-[var(--accent)]"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>

                {/* Numbered deck switcher */}
                {visibleProjects.length > 1 && (
                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-[var(--glass-border)] pt-5">
                    <div className="flex flex-wrap gap-2">
                      {visibleProjects.map((proj, idx) => (
                        <button
                          key={proj.slug}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Show project ${idx + 1}: ${proj.title}`}
                          aria-pressed={idx === safeIndex}
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs transition-colors ${
                            idx === safeIndex
                              ? 'border-[var(--accent)] bg-accent font-semibold text-accent-ink'
                              : 'border-[var(--glass-border)] text-ink-soft hover:border-[var(--accent)] hover:text-ink-primary'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous project"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--control-border)] text-ink-primary hover:border-[var(--accent)]"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next project"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--control-border)] text-ink-primary hover:border-[var(--accent)]"
                      >
                        →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* VIEW 2: Editorial Horizontal Index List with Hover Preview */}
      {viewMode === 'index' && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="divide-y divide-[var(--glass-border)] border-b border-[var(--glass-border)] lg:col-span-8">
            {visibleProjects.map((project, idx) => (
              <a
                key={project.slug}
                href={`/projects/${project.slug}`}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onFocus={() => setHoveredSlug(project.slug)}
                onClick={(event) => {
                  event.preventDefault()
                  onOpenProject(project.slug)
                }}
                className="group flex flex-col gap-3 py-7 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-3"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-ink-primary transition-transform duration-200 group-hover:translate-x-1 sm:text-3xl">
                      {project.title.split('—')[0].trim()}
                    </h3>
                    <p className="mt-1 max-w-md text-xs text-ink-soft sm:text-sm">
                      {project.role} · {project.status}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pl-8 sm:pl-0">
                  <span className="hidden font-mono text-xs text-ink-soft xl:inline">
                    {project.tags.slice(0, 2).join(' · ')}
                  </span>
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] text-lg text-[var(--accent)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:bg-accent group-hover:text-accent-ink"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Sticky desktop preview thumbnail */}
          {hoveredProject && (
            <div className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
              <div className="overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-drawer)]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={hoveredProject.previewImage}
                    alt={hoveredProject.previewAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-4">
                  <p className="font-heading text-base font-semibold text-ink-primary">
                    {hoveredProject.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {hoveredProject.summary}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
