import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { profile } from '../content'
import { isProgrammaticNavigation } from '../lib/scroll'

const navItems = [
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Services', href: '/#services', id: 'services' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
]

interface NavbarProps {
  onNavigate?: (path: string) => void
  onOpenPalette?: () => void
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>('')
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const sectionIds = ['work', 'services', 'about', 'contact']

    const updateActive = () => {
      setScrolled(window.scrollY > 56)

      // Avoid intermediate active-link flicker during Hero -> Contact flights
      if (isProgrammaticNavigation()) return

      if (window.scrollY < 260) {
        setActiveId('')
        return
      }

      const probeY = window.innerHeight * 0.35
      let current = ''
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      if (atBottom) {
        current = 'contact'
      } else {
        for (const id of sectionIds) {
          const el = document.getElementById(id)
          if (!el) continue
          const rect = el.getBoundingClientRect()
          if (rect.top <= probeY && rect.bottom >= probeY * 0.4) {
            current = id
          }
        }
      }
      setActiveId(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('portfolio:scroll-settled', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('portfolio:scroll-settled', updateActive)
    }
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

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id?: string,
  ) => {
    if (id !== undefined) {
      setActiveId(id)
    }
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
      {!shouldReduceMotion && (
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[var(--accent)]"
          aria-hidden="true"
        />
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-accent focus:px-4 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 px-3 pt-2.5 transition-all duration-300 sm:px-6 sm:pt-3 lg:px-10">
        <nav
          aria-label="Primary"
          className={`glass-pill mx-auto flex items-center justify-between gap-4 rounded-full bg-[#131720]/94 transition-all duration-300 md:bg-transparent ${
            scrolled
              ? 'max-w-5xl px-3.5 py-1.5 sm:px-5'
              : 'max-w-[1440px] px-3.5 py-1.5 sm:px-6 sm:py-2'
          }`}
        >
          <a
            href="/"
            onClick={(event) => handleLinkClick(event, '/', '')}
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-full px-2 font-heading text-base font-bold tracking-tight text-ink-primary transition-colors hover:text-[var(--accent)] sm:text-lg"
          >
            <svg
              className="h-6 w-6 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <g
                className={
                  shouldReduceMotion
                    ? ''
                    : 'origin-center transition-transform duration-300 ease-out group-hover:rotate-90'
                }
              >
                <path
                  d="M9.5 6.5a8 8 0 0 1 8 8"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="9.5" cy="14.5" r="3.2" fill="var(--accent)" />
              </g>
            </svg>
            <span>{profile.fullName}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item.href, item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group relative inline-flex min-h-10 items-center rounded-full px-3.5 text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-white/[0.06] font-semibold text-ink-primary'
                        : 'text-ink-muted hover:bg-white/[0.06] hover:text-[#73aafb]'
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-3.5 bottom-1.5 h-[2px] rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="absolute inset-x-3.5 bottom-1.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#3b82f6] transition-transform duration-200 group-hover:scale-x-100"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="/#contact"
              onClick={(event) => handleLinkClick(event, '/#contact', 'contact')}
              className="btn-copper btn-sheen group hidden min-h-10 items-center gap-1.5 rounded-full bg-accent px-4.5 text-sm font-semibold text-accent-ink md:inline-flex"
            >
              <span>Get in Touch</span>
              <svg
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-ink-primary transition-colors hover:bg-white/[0.06] md:hidden"
            >
              {menuOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 8h16M4 16h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* 50% right-side overlay drawer — does not push page content down, closes on outside click */}
        <AnimatePresence>
          {menuOpen && (
            <div className="fixed inset-0 z-50 md:hidden">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closeMenu}
                className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
                aria-hidden="true"
              />

              <motion.div
                id="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
                initial={shouldReduceMotion ? false : { opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: 24, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="fixed right-3 top-3 w-fit min-w-[156px] rounded-2xl border border-white/12 bg-[#141922]/95 p-3.5 shadow-2xl backdrop-blur-xl"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                    Menu
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu()
                      menuButtonRef.current?.focus()
                    }}
                    aria-label="Close navigation menu"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-ink-primary transition-colors hover:bg-white/10"
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <ul className="mt-1 flex flex-col divide-y divide-white/[0.08]">
                  <li>
                    <a
                      href="/"
                      onClick={(event) => handleLinkClick(event, '/', '')}
                      className={`flex min-h-9 items-center justify-start px-1.5 py-2 text-left text-sm font-medium transition-colors ${
                        activeId === ''
                          ? 'font-semibold text-[#73aafb]'
                          : 'text-ink-primary hover:text-[#73aafb]'
                      }`}
                    >
                      Home
                    </a>
                  </li>
                  {navItems.map((item) => {
                    const isActive = activeId === item.id
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={(event) => handleLinkClick(event, item.href, item.id)}
                          className={`flex min-h-9 items-center justify-start px-1.5 py-2 text-left text-sm font-medium transition-colors ${
                            isActive
                              ? 'font-semibold text-[#73aafb]'
                              : 'text-ink-primary hover:text-[#73aafb]'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-2.5 flex justify-center border-t border-white/10 pt-3">
                  <a
                    href="/#contact"
                    onClick={(event) => handleLinkClick(event, '/#contact', 'contact')}
                    className="inline-flex min-h-9 w-full items-center justify-center whitespace-nowrap rounded-lg bg-accent px-4 text-xs font-semibold text-accent-ink"
                  >
                    Get in Touch
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
