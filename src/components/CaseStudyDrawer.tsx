import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { projects, type Project } from '../content'
import { pauseLenis, resumeLenis } from '../lib/scroll'

const isPlaceholder = (value: string) => !value.trim()

const VIEW_LABELS: Record<string, string[]> = {
  naturique: ['Storefront', 'Origin story', 'Catalog & offers'],
  nexora: ['Home hero', 'Flagship feature', 'Featured gadgets'],
  'taaruf-mbti': ['English home', 'Temperament groups', 'Bangla home'],
  'bengal-brews': ['Hero', 'Signature menu', 'Guest reviews'],
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

interface CaseStudyDrawerProps {
  project: Project
  onClose: () => void
  onSelectProject?: (slug: string) => void
}

export function CaseStudyDrawer({ project, onClose, onSelectProject }: CaseStudyDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const scrollBodyRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)
  const [copied, setCopied] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const slides =
    project.previewImages && project.previewImages.length > 0
      ? project.previewImages
      : [project.previewImage]
  const currentSlide = slides[slideIndex % slides.length] ?? project.previewImage
  const labels = VIEW_LABELS[project.slug] ?? slides.map((_, i) => `View 0${i + 1}`)
  const host = getHostname(project.liveUrl)
  const shortTitle = project.title.split(' — ')[0]
  const subtitle = project.title.includes(' — ') ? project.title.split(' — ')[1] : ''

  useEffect(() => {
    setSlideIndex(0)
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0
    }
    slides.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [project.slug])

  const currentIdx = projects.findIndex((p) => p.slug === project.slug)
  const nextProject = projects[(currentIdx + 1) % projects.length]

  useEffect(() => {
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    pauseLenis()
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
      resumeLenis()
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

  const narrative = [
    { heading: 'The problem', body: project.problem },
    { heading: 'Architecture', body: project.architecture },
    { heading: 'Key decisions', body: project.decisionsAndTradeoffs },
    { heading: 'Outcome', body: project.outcome },
    { heading: 'Next steps', body: project.improvements },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-5 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Neutral dimmed backdrop */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.24 }}
        className="fixed inset-0 bg-[#0a0d13]/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Matte editorial case-study canvas (unified obsidian neutral ramp, zero colored glow) */}
      <motion.div
        ref={drawerRef}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.985 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex h-full w-full max-w-[1160px] flex-col overflow-hidden border border-white/10 bg-[#141922] sm:h-[90vh] sm:rounded-2xl"
      >
        {/* Quiet top bar: breadcrumb + plain text controls */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-5 sm:px-8">
          <p className="text-sm text-ink-soft">
            <span>Selected work</span>
            <span className="mx-2 text-white/25">/</span>
            <span className="text-ink-primary">{shortTitle}</span>
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleCopyUrl}
              className="text-xs font-medium text-ink-soft transition-colors hover:text-ink-primary"
            >
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-white/8 hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable editorial article body with subtle matte scrollbar */}
        <div
          ref={scrollBodyRef}
          data-lenis-prevent
          className="case-study-scroll flex-1 overflow-y-auto overscroll-contain"
        >
          <div className="mx-auto max-w-[980px] px-5 py-10 sm:px-10 sm:py-12">
            {/* Editorial hero header */}
            <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm text-ink-soft">
                  {project.role}
                  <span className="mx-2 text-white/25">·</span>
                  <span>{project.status}</span>
                </p>
                <h2
                  id="case-study-title"
                  className="mt-2 font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-ink-primary sm:text-5xl"
                >
                  {shortTitle}
                </h2>
                {subtitle && (
                  <p className="mt-2 text-base text-ink-muted sm:text-lg">{subtitle}</p>
                )}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-5">
                {hasLive && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-lg bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)] transition-colors duration-200 hover:bg-[#82b0f0] hover:text-[#0e1420]"
                  >
                    Visit live site
                  </a>
                )}
                {hasGithub && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-ink-muted transition-colors hover:text-ink-primary"
                  >
                    Source code
                  </a>
                )}
              </div>
            </header>

            {/* Full-width matte showcase plate */}
            <div className="mt-8">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#14171e]">
                <div
                  className="flex h-8 items-center justify-between border-b border-white/10 bg-[#181b23] px-4"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                  </div>
                  {host && <span className="truncate font-mono text-[11px] text-white/40">{host}</span>}
                  <span className="w-8" />
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0d11]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentSlide}
                      src={currentSlide}
                      alt={`${project.title} — ${labels[slideIndex % labels.length] ?? 'preview'}`}
                      decoding="async"
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover object-top"
                    />
                  </AnimatePresence>
                </div>
              </div>

              {/* Clean underline view switcher — zero bordered thumbnail boxes */}
              {slides.length > 1 && (
                <div
                  className="mt-4 flex flex-wrap items-center gap-6 border-b border-white/10"
                  role="tablist"
                  aria-label={`${shortTitle} screens`}
                >
                  {slides.map((src, sIdx) => {
                    const active = slideIndex % slides.length === sIdx
                    const label = labels[sIdx] ?? `View 0${sIdx + 1}`
                    return (
                      <button
                        key={src}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSlideIndex(sIdx)}
                        className={`relative pb-3 text-sm transition-colors focus-visible:outline-none ${
                          active ? 'font-medium text-ink-primary' : 'text-ink-soft hover:text-ink-muted'
                        }`}
                      >
                        <span className="mr-2 font-mono text-xs tabular-nums text-ink-soft">
                          0{sIdx + 1}
                        </span>
                        <span>{label}</span>
                        {active && (
                          <span
                            className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--accent)]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Asymmetric editorial narrative (generous whitespace, zero boxy tables) */}
            <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
              <aside className="space-y-8 lg:col-span-4">
                <div>
                  <h3 className="text-xs font-medium text-ink-soft">Summary</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="text-xs font-medium text-ink-soft">Stack</h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-ink-primary">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                {host && (
                  <div className="border-t border-white/10 pt-6">
                    <h3 className="text-xs font-medium text-ink-soft">Deployment</h3>
                    <p className="mt-2 font-mono text-xs text-ink-muted">{host}</p>
                  </div>
                )}
              </aside>

              <article className="space-y-8 lg:col-span-8">
                {narrative.map((item) => (
                  <div key={item.heading} className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                    <h3 className="font-heading text-lg font-medium text-ink-primary">
                      {item.heading}
                    </h3>
                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                      {item.body}
                    </p>
                  </div>
                ))}
              </article>
            </div>
          </div>
        </div>

        {/* Minimal footer bar */}
        <div className="flex h-14 shrink-0 items-center justify-between border-t border-white/10 px-5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-ink-muted transition-colors hover:text-ink-primary"
          >
            Back to work
          </button>

          {onSelectProject && nextProject && nextProject.slug !== project.slug && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject.slug)}
              className="text-sm font-medium text-ink-primary transition-colors hover:text-[var(--accent)]"
            >
              Next project: {nextProject.title.split(' — ')[0]}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
