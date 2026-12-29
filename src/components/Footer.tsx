import { profile } from '../content'

interface FooterProps {
  onNavigate: (path: string) => void
  motionPaused?: boolean
  onToggleMotion?: () => void
}

export function Footer({ onNavigate, motionPaused, onToggleMotion }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer
      id="footer"
      className="mx-auto max-w-[1440px] border-t border-white/10 px-4 py-8 sm:px-6 lg:px-10"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-soft">
          © {year} {profile.fullName}
        </p>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm"
        >
          <a
            href="/#work"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/#work')
            }}
            className="inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-ink-primary"
          >
            Work
          </a>

          <a
            href="/#about"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/#about')
            }}
            className="inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-ink-primary"
          >
            About
          </a>

          <a
            href="/privacy"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/privacy')
            }}
            className="inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-ink-primary"
          >
            Privacy Policy
          </a>

          {onToggleMotion && (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={motionPaused}
              className="inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-ink-primary"
            >
              {motionPaused ? 'Resume motion' : 'Pause motion'}
            </button>
          )}

          <a
            href="/"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/')
            }}
            className="inline-flex min-h-11 items-center font-medium text-ink-primary transition-colors hover:text-[var(--accent)]"
          >
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  )
}
