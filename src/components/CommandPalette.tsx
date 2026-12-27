import { useEffect, useMemo, useRef, useState } from 'react'
import { profile, projects } from '../content'

interface CommandItem {
  id: string
  label: string
  group: string
  action: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onNavigate: (path: string) => void
  onToggleMotion: () => void
  motionPaused: boolean
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onToggleMotion,
  motionPaused,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const items = useMemo<CommandItem[]>(() => {
    const go = (path: string) => () => {
      onNavigate(path)
      onClose()
    }
    return [
      { id: 'home', label: 'Home', group: 'Navigate', action: go('/') },
      { id: 'architecture', label: 'System Pipeline', group: 'Navigate', action: go('/#architecture') },
      { id: 'services', label: 'Services & FAQ', group: 'Navigate', action: go('/#services') },
      { id: 'work', label: 'Featured Work', group: 'Navigate', action: go('/#work') },
      { id: 'stack', label: 'Tech Stack', group: 'Navigate', action: go('/#stack') },
      { id: 'process', label: 'Process', group: 'Navigate', action: go('/#process') },
      { id: 'about', label: 'About & Credentials', group: 'Navigate', action: go('/#about') },
      { id: 'contact', label: 'Contact Form', group: 'Navigate', action: go('/#contact') },
      { id: 'privacy', label: 'Privacy Policy', group: 'Navigate', action: go('/privacy') },
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        label: project.title,
        group: 'Case Studies',
        action: go(`/projects/${project.slug}`),
      })),
      {
        id: 'motion',
        label: motionPaused ? 'Resume Background Motion' : 'Pause Background Motion',
        group: 'Preferences',
        action: () => {
          onToggleMotion()
          onClose()
        },
      },
      {
        id: 'cv',
        label: 'Download CV (PDF)',
        group: 'Quick Links',
        action: () => {
          window.open(profile.cvUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]
  }, [onNavigate, onClose, onToggleMotion, motionPaused])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q),
    )
  }, [items, query])

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    inputRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="fixed inset-0 bg-[var(--overlay-backdrop)] backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="glass-surface relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--control-border)] bg-[var(--surface-drawer)]">
        <div className="flex items-center gap-3 border-b border-[var(--glass-border)] px-4">
          <span className="font-mono text-xs text-ink-soft" aria-hidden="true">
            &gt;_
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to section, project, or action..."
            aria-label="Search commands"
            className="min-h-14 w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-soft focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-9 items-center rounded border border-[var(--glass-border)] px-2 font-mono text-[11px] text-ink-soft hover:text-ink-primary"
          >
            Esc
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-ink-soft">
              No matching commands.
            </li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={item.action}
                  className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm text-ink-primary transition-colors hover:bg-[var(--glass-surface-hover)]"
                >
                  <span className="truncate">{item.label}</span>
                  <span className="shrink-0 font-mono text-[11px] text-ink-soft">
                    {item.group}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}
