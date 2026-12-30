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
      className="mx-auto max-w-[1440px] border-t border-white/10 px-4 py-7 sm:px-6 sm:py-8 lg:px-10"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="hidden text-sm text-ink-soft sm:block">
          © {year} {profile.fullName}
        </p>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm sm:justify-end sm:gap-x-6"
        >
          <a
            href="/#work"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/#work')
            }}
            className="inline-flex min-h-10 items-center text-ink-soft transition-colors hover:text-[#82b0f0] sm:min-h-11"
          >
            Work
          </a>

          <a
            href="/#about"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/#about')
            }}
            className="inline-flex min-h-10 items-center text-ink-soft transition-colors hover:text-[#82b0f0] sm:min-h-11"
          >
            About
          </a>

          <a
            href="/privacy"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/privacy')
            }}
            className="inline-flex min-h-10 items-center text-ink-soft transition-colors hover:text-[#82b0f0] sm:min-h-11"
          >
            Privacy Policy
          </a>

          {onToggleMotion && (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={motionPaused}
              className="inline-flex min-h-10 items-center text-ink-soft transition-colors hover:text-[#82b0f0] sm:min-h-11"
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
            className="hidden min-h-11 items-center font-medium text-ink-primary transition-colors hover:text-[#82b0f0] sm:inline-flex"
          >
            Back to top
          </a>
        </nav>

        {/* Mobile bottom row: Copyright far left, Back to top far right */}
        <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4 sm:hidden">
          <p className="text-xs text-ink-soft">
            © {year} {profile.fullName}
          </p>

          <a
            href="/"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/')
            }}
            className="inline-flex min-h-10 items-center text-xs font-medium text-ink-primary transition-colors hover:text-[#82b0f0]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
