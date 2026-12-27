import { useEffect, useRef, useState } from 'react'
import { profile } from '../content'

const navItems = [
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Services', href: '/#services', id: 'services' },
  { label: 'Stack', href: '/#stack', id: 'stack' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
]

interface NavbarProps {
  onNavigate?: (path: string) => void
  onOpenPalette?: () => void
}

export function Navbar({ onNavigate, onOpenPalette }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sectionIds = ['work', 'services', 'stack', 'about']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (!('IntersectionObserver' in window) || sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate && href.startsWith('/')) {
      event.preventDefault()
      onNavigate(href)
      closeMenu()
    } else {
      closeMenu()
    }
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-accent focus:px-4 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
        <nav
          aria-label="Primary"
          className="glass-surface mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-2 sm:px-5"
        >
          <a
            href="/"
            onClick={(event) => handleLinkClick(event, '/')}
            aria-label={`${profile.fullName} — Home`}
            className="inline-flex min-h-11 items-center gap-2.5 rounded-lg px-1 font-heading text-sm font-semibold tracking-tight text-ink-primary sm:text-base"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--control-border)] bg-[var(--glass-surface-hover)] font-mono text-xs font-semibold text-ink-primary">
              {profile.monogram}
            </span>
            <span className="hidden truncate sm:inline">{profile.fullName}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors ${
                      isActive
                        ? 'font-semibold text-ink-primary underline decoration-[var(--accent)] decoration-2 underline-offset-8'
                        : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open command palette"
                className="hidden min-h-11 items-center gap-2 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-surface)] px-3 font-mono text-xs text-ink-soft transition-colors hover:bg-[var(--glass-surface-hover)] hover:text-ink-primary lg:inline-flex"
              >
                <span>Search</span>
                <kbd className="rounded border border-[var(--glass-border)] px-1.5 py-0.5 text-[10px]">
                  Ctrl+K
                </kbd>
              </button>
            )}
            <a
              href="/#contact"
              onClick={(event) => handleLinkClick(event, '/#contact')}
              className="hidden min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 md:inline-flex"
            >
              Get in Touch
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[var(--control-border)] text-ink-primary md:hidden"
            >
              {menuOpen ? (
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
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="glass-surface mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item.href)}
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="/#contact"
                  onClick={(event) => handleLinkClick(event, '/#contact')}
                  className="flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink"
                >
                  Get in Touch
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>
    </>
  )
}
