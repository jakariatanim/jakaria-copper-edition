import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Project } from '../content'

const isPlaceholder = (value: string) => !value.trim()

interface CaseStudyDrawerProps {
  project: Project
  onClose: () => void
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)
  const [copied, setCopied] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      lastFocusedRef.current?.focus()
    }
  }, [onClose])

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const hasGithub = !project.isRepoPrivate && !isPlaceholder(project.githubUrl)
  const hasLive = !isPlaceholder(project.liveUrl)

  const sections = [
    { label: 'Problem', body: project.problem },
    { label: 'My Role', body: project.role },
    { label: 'Architecture', body: project.architecture },
    { label: 'Key Decisions & Trade-offs', body: project.decisionsAndTradeoffs },
    { label: 'Outcome / Status', body: project.outcome },
    { label: 'What I would improve', body: project.improvements },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-[var(--overlay-backdrop)] backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={drawerRef}
        initial={shouldReduceMotion ? false : { x: '100%' }}
        animate={{ x: 0 }}
        exit={shouldReduceMotion ? undefined : { x: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        className="glass-surface relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--glass-border)] bg-[var(--surface-drawer)] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--glass-border)] pb-4">
          <div className="flex items-center gap-2">
            <span className="rounded border border-[var(--glass-border)] px-2.5 py-1 font-mono text-xs text-ink-soft">
              {project.status}
            </span>
            <span className="font-mono text-xs text-ink-soft">
              /projects/{project.slug}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 text-xs font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
            >
              {copied ? 'Link Copied' : 'Copy Link'}
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[var(--control-border)] text-ink-primary hover:bg-[var(--glass-surface-hover)]"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-6 flex-1">
          <h2
            id="case-study-title"
            className="font-heading text-2xl font-bold leading-tight text-ink-primary sm:text-3xl"
          >
            {project.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {project.summary}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-[var(--glass-border)] px-2.5 py-1 font-mono text-xs text-ink-soft"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--glass-border)] bg-[var(--glass-surface)]">
            {isPlaceholder(project.previewImage) ? (
              <div className="flex h-full w-full items-center justify-center p-4 text-center">
                <span className="font-mono text-xs text-ink-soft">{project.previewImage}</span>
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
          </div>

          <div className="mt-8 space-y-6">
            {sections.map((section) => (
              <div key={section.label}>
                <h3 className="font-heading text-lg font-semibold text-ink-primary">
                  {section.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--glass-border)] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-4 text-sm font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
          >
            ← Back to Work
          </button>

          <div className="flex flex-wrap gap-2">
            {project.isRepoPrivate ? (
              <span className="inline-flex min-h-11 items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs text-ink-soft">
                Private Repo
              </span>
            ) : hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-4 text-sm font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
              >
                GitHub
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs text-ink-soft">
                GitHub (TBD)
              </span>
            )}

            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink hover:opacity-90"
              >
                Live Demo
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs text-ink-soft">
                Live Demo (TBD)
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
