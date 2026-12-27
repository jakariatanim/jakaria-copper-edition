import { useMemo, useState } from 'react'
import { projects } from '../content'
import { TiltCard } from './TiltCard'

const isPlaceholder = (value: string) => !value.trim()

interface WorkProps {
  onOpenProject: (slug: string) => void
}

export function Work({ onOpenProject }: WorkProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All')

  // Compute filter options & counts dynamically from project data (only shown with 4+ projects)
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

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
            04 · Featured Projects
          </p>
          <h2
            id="work-heading"
            className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
          >
            Selected Work
          </h2>
        </div>
        <p className="font-mono text-xs text-ink-soft">
          Showing {visibleProjects.length} of {projects.length} projects
        </p>
      </div>

      {showFilters && (
        <div
          className="mt-6 flex flex-wrap gap-2"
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
                onClick={() => setSelectedTag(option.label)}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-accent font-semibold text-accent-ink'
                    : 'border-[var(--control-border)] bg-[var(--glass-surface)] text-ink-primary hover:bg-[var(--glass-surface-hover)]'
                }`}
              >
                <span>{option.label}</span>
                <span className={active ? 'text-accent-ink/80' : 'text-ink-soft'}>
                  ({option.count})
                </span>
              </button>
            )
          })}
        </div>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => {
          const hasGithub = !project.isRepoPrivate && !isPlaceholder(project.githubUrl)
          const hasLive = !isPlaceholder(project.liveUrl)
          const caseStudyHref = `/projects/${project.slug}`

          return (
            <TiltCard key={project.slug} className="h-full">
            <article
              className="glass-surface flex h-full flex-col overflow-hidden rounded-2xl"
            >
              <a
                href={caseStudyHref}
                onClick={(event) => {
                  event.preventDefault()
                  onOpenProject(project.slug)
                }}
                className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--glass-border)] bg-[var(--glass-surface)] transition-colors hover:bg-[var(--glass-surface-hover)]"
              >
                {isPlaceholder(project.previewImage) ? (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center">
                    <span className="font-mono text-xs text-ink-soft">
                      {project.previewImage}
                    </span>
                  </div>
                ) : (
                  <img
                    src={project.previewImage}
                    alt={project.previewAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </a>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-[var(--glass-border)] px-2 py-0.5 font-mono text-[11px] text-ink-soft">
                    {project.status}
                  </span>
                  <span className="font-mono text-[11px] text-ink-soft">
                    /projects/{project.slug}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-lg font-semibold leading-snug text-ink-primary">
                  <a
                    href={caseStudyHref}
                    onClick={(event) => {
                      event.preventDefault()
                      onOpenProject(project.slug)
                    }}
                    className="hover:underline hover:decoration-[var(--accent)] hover:underline-offset-4"
                  >
                    {project.title}
                  </a>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {project.summary}
                </p>

                <p className="mt-3 text-xs text-ink-soft">
                  <span className="font-semibold text-ink-primary">Role:</span> {project.role}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Project technologies">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-[var(--glass-border)] px-2 py-0.5 font-mono text-[11px] text-ink-soft"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  <a
                    href={caseStudyHref}
                    onClick={(event) => {
                      event.preventDefault()
                      onOpenProject(project.slug)
                    }}
                    className="inline-flex min-h-11 items-center rounded-lg bg-accent px-3.5 text-xs font-semibold text-accent-ink hover:opacity-90"
                  >
                    Case Study
                  </a>

                  {project.isRepoPrivate ? (
                    <span className="inline-flex min-h-11 items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs font-medium text-ink-soft">
                      Private Repo
                    </span>
                  ) : hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 text-xs font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
                    >
                      GitHub
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex min-h-11 cursor-not-allowed items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs font-medium text-ink-soft"
                    >
                      GitHub (TBD)
                    </span>
                  )}

                  {hasLive ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 text-xs font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
                    >
                      Live Demo
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex min-h-11 cursor-not-allowed items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs font-medium text-ink-soft"
                    >
                      Live Demo (TBD)
                    </span>
                  )}
                </div>
              </div>
            </article>
            </TiltCard>
          )
        })}
      </div>
    </section>
  )
}
