import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { About } from './components/About'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { NotFoundPage } from './components/NotFoundPage'
import { Pipeline } from './components/Pipeline'
import { PrivacyPage } from './components/PrivacyPage'
import { Process } from './components/Process'
import { ScrollReveal } from './components/ScrollReveal'
import { Services } from './components/Services'
import { Stack } from './components/Stack'
import { StatementStrip } from './components/StatementStrip'
import { Work } from './components/Work'
import { profile, projects } from './content'

const ConstellationCanvas = lazy(() =>
  import('./components/ConstellationCanvas').then((m) => ({
    default: m.ConstellationCanvas,
  })),
)
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  })),
)

function normalizePath(rawPath: string) {
  const clean = rawPath.split('?')[0].split('#')[0]
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1)
  }
  return clean || '/'
}

interface LenisInstance {
  raf: (time: number) => void
  destroy: () => void
  scrollTo: (
    target: HTMLElement | number,
    options?: {
      offset?: number
      duration?: number
      easing?: (t: number) => number
      onComplete?: () => void
    },
  ) => void
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname),
  )
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [motionPaused, setMotionPaused] = useState(false)
  const lenisRef = useRef<LenisInstance | null>(null)
  const arrivalTimerRef = useRef<number | null>(null)

  const triggerArrival = useCallback((el: HTMLElement) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (arrivalTimerRef.current) window.clearTimeout(arrivalTimerRef.current)
    el.removeAttribute('data-arrived')
    void el.offsetWidth
    el.setAttribute('data-arrived', 'true')
    arrivalTimerRef.current = window.setTimeout(() => {
      el.removeAttribute('data-arrived')
    }, 1000)
  }, [])

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  // Desktop-only Lenis smooth scroll, dynamically imported to protect initial JS budget
  useEffect(() => {
    if (
      motionPaused ||
      window.innerWidth < 1024 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let cancelled = false
    let rafId = 0
    let instance: LenisInstance | null = null

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      instance = new Lenis({ lerp: 0.1, smoothWheel: true }) as unknown as LenisInstance
      lenisRef.current = instance
      const raf = (time: number) => {
        if (cancelled || !instance) return
        instance.raf(time)
        rafId = window.requestAnimationFrame(raf)
      }
      rafId = window.requestAnimationFrame(raf)
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      instance?.destroy()
      lenisRef.current = null
    }
  }, [motionPaused])

  const navigate = useCallback(
    (target: string) => {
      const hashIndex = target.indexOf('#')
      const rawPath = hashIndex >= 0 ? target.slice(0, hashIndex) || '/' : target
      const hash = hashIndex >= 0 ? target.slice(hashIndex) : ''
      const nextPath = normalizePath(rawPath)
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (window.location.pathname !== nextPath || window.location.hash !== hash) {
        window.history.pushState({}, '', `${nextPath}${hash}`)
      }
      setPathname(nextPath)

      if (hash) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(hash.slice(1))
          if (!el) return
          if (lenisRef.current && !prefersReduced) {
            lenisRef.current.scrollTo(el, {
              offset: -72,
              duration: 1.15,
              easing: easeOutQuart,
              onComplete: () => triggerArrival(el),
            })
          } else {
            const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72)
            window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' })
            window.setTimeout(() => triggerArrival(el), prefersReduced ? 0 : 450)
          }
        })
      } else if (lenisRef.current && !prefersReduced) {
        lenisRef.current.scrollTo(0, { duration: 1.0, easing: easeOutQuart })
      } else {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
      }
    },
    [triggerArrival],
  )

  const projectMatch = pathname.match(/^\/projects\/([\w-]+)$/)
  const activeProject = projectMatch
    ? projects.find((project) => project.slug === projectMatch[1])
    : undefined

  const isPrivacy = pathname === '/privacy'
  const isHomeOrDrawer = pathname === '/' || Boolean(activeProject)
  const isNotFound = !isPrivacy && !isHomeOrDrawer

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title} — ${profile.fullName}`
    } else if (isPrivacy) {
      document.title = `Privacy Policy — ${profile.fullName}`
    } else if (isNotFound) {
      document.title = `404 Not Found — ${profile.fullName}`
    } else {
      document.title = `${profile.fullName} — Full-Stack Developer`
    }
  }, [activeProject, isPrivacy, isNotFound])

  return (
    <div className="relative min-h-screen">
      <div className="bg-layer bg-gradient-layer" aria-hidden="true" />
      <div className="bg-layer bg-dots-layer" aria-hidden="true" />
      <Suspense fallback={null}>
        <ConstellationCanvas paused={motionPaused} />
      </Suspense>
      <div className="bg-layer bg-noise-layer" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar
          onNavigate={navigate}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        {isPrivacy ? (
          <PrivacyPage onNavigate={navigate} />
        ) : isNotFound ? (
          <NotFoundPage onNavigate={navigate} />
        ) : (
          <main id="main-content">
            <Hero onNavigate={navigate} />
            <StatementStrip />
            <ScrollReveal>
              <Pipeline />
            </ScrollReveal>
            <ScrollReveal>
              <Services />
            </ScrollReveal>
            <ScrollReveal>
              <Work onOpenProject={(slug) => navigate(`/projects/${slug}`)} />
            </ScrollReveal>
            <ScrollReveal>
              <Stack />
            </ScrollReveal>
            <ScrollReveal>
              <Process />
            </ScrollReveal>
            <ScrollReveal>
              <About />
            </ScrollReveal>
            <ScrollReveal>
              <Contact onNavigate={navigate} />
            </ScrollReveal>
          </main>
        )}

        <Footer
          onNavigate={navigate}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((prev) => !prev)}
        />

        <AnimatePresence>
          {activeProject && (
            <CaseStudyDrawer
              key={activeProject.slug}
              project={activeProject}
              onClose={() => {
                if (window.history.length > 1) {
                  window.history.back()
                } else {
                  navigate('/#work')
                }
              }}
            />
          )}
        </AnimatePresence>

        <Suspense fallback={null}>
          {paletteOpen && (
            <CommandPalette
              open={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              onNavigate={navigate}
              motionPaused={motionPaused}
              onToggleMotion={() => setMotionPaused((prev) => !prev)}
            />
          )}
        </Suspense>
      </div>
    </div>
  )
}
