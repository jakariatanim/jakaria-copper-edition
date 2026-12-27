import { useCallback, useEffect, useState } from 'react'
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
import { Services } from './components/Services'
import { Stack } from './components/Stack'
import { Work } from './components/Work'
import { profile, projects } from './content'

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

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((target: string) => {
    const hashIndex = target.indexOf('#')
    const rawPath = hashIndex >= 0 ? target.slice(0, hashIndex) || '/' : target
    const hash = hashIndex >= 0 ? target.slice(hashIndex) : ''
    const nextPath = normalizePath(rawPath)

    if (window.location.pathname !== nextPath || window.location.hash !== hash) {
      window.history.pushState({}, '', `${nextPath}${hash}`)
    }
    setPathname(nextPath)

    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash.slice(1))
        el?.scrollIntoView()
      })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [])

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
      <div className="bg-layer bg-noise-layer" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar onNavigate={navigate} />

        {isPrivacy ? (
          <PrivacyPage onNavigate={navigate} />
        ) : isNotFound ? (
          <NotFoundPage onNavigate={navigate} />
        ) : (
          <main id="main-content">
            <Hero />
            <Pipeline />
            <Services />
            <Work onOpenProject={(slug) => navigate(`/projects/${slug}`)} />
            <Stack />
            <Process />
            <About />
            <Contact onNavigate={navigate} />
          </main>
        )}

        <Footer onNavigate={navigate} />

        {activeProject && (
          <CaseStudyDrawer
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
      </div>
    </div>
  )
}
