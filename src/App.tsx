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
import {
  beginProgrammaticNavigation,
  endProgrammaticNavigation,
  instantScrollTo,
  setLenisInstance,
  smoothScrollTo,
  type LenisController,
} from './lib/scroll'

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

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname),
  )
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [motionPaused, setMotionPaused] = useState(false)
  const [navFading, setNavFading] = useState(false)
  const lenisRef = useRef<LenisController | null>(null)
  const arrivalTimerRef = useRef<number | null>(null)
  const navFadeTimerRef = useRef<number | null>(null)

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
    let instance: LenisController | null = null

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      instance = new Lenis({ lerp: 0.1, smoothWheel: true }) as unknown as LenisController
      lenisRef.current = instance
      setLenisInstance(instance)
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
      setLenisInstance(null)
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

      const runJump = (target: HTMLElement | number, offset: number, onDone?: () => void) => {
        const destTop =
          typeof target === 'number'
            ? Math.max(0, target + offset)
            : Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset)
        const distance = Math.abs(destTop - window.scrollY)
        const isLongJump = !prefersReduced && distance > window.innerHeight * 2.2

        // On long jumps (e.g. Hero <-> Contact), crossfade cleanly instead of flying slowly through sticky tracks
        if (isLongJump) {
          if (navFadeTimerRef.current) window.clearTimeout(navFadeTimerRef.current)
          beginProgrammaticNavigation(380)
          setNavFading(true)
          navFadeTimerRef.current = window.setTimeout(() => {
            instantScrollTo(destTop)
            window.requestAnimationFrame(() => {
              setNavFading(false)
              endProgrammaticNavigation()
              onDone?.()
            })
          }, 90)
          return
        }

        smoothScrollTo(target, {
          offset,
          duration: 0.72,
          reducedMotion: prefersReduced,
          isNavigation: true,
          onComplete: onDone,
        })
      }

      if (hash) {
        window.requestAnimationFrame(() => {
          const targetId = hash.slice(1)
          const el = document.getElementById(targetId)
          if (!el) return
          // Sticky pinned tracks already have internal navbar clearance and must land at top=0
          const isStickyTrack =
            window.innerWidth >= 1024 &&
            (targetId === 'architecture' || targetId === 'services' || targetId === 'work')
          const scrollTarget = isStickyTrack
            ? Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY))
            : el
          runJump(scrollTarget, isStickyTrack ? 0 : -72, () => triggerArrival(el))
        })
      } else {
        runJump(0, 0)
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
          <main
            id="main-content"
            style={{
              opacity: navFading ? 0.32 : 1,
              transition: navFading ? 'opacity 90ms ease-out' : 'opacity 180ms ease-out',
            }}
          >
            <Hero onNavigate={navigate} />
            <StatementStrip />
            <Pipeline />
            <Services onNavigate={navigate} />
            <Work onOpenProject={(slug) => navigate(`/projects/${slug}`)} />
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
              onSelectProject={(slug) => {
                window.history.replaceState({}, '', `/projects/${slug}`)
                setPathname(`/projects/${slug}`)
              }}
              onClose={() => {
                navigate('/#work')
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
