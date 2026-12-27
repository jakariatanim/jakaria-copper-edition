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
      className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6"
    >
      <div className="glass-surface flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-sm font-semibold text-ink-primary">
            {profile.fullName}
          </p>
          <p className="mt-1 font-mono text-xs text-ink-soft">
            © {year} · Built with React, Vite, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
          {onToggleMotion && (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={motionPaused}
              className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
            >
              {motionPaused ? 'Resume motion' : 'Pause motion'}
            </button>
          )}
          <a
            href="/privacy"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/privacy')
            }}
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
          >
            Privacy Policy
          </a>
          <a
            href="https://github.com/jakariatanim/jakaria-copper-edition"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
          >
            Source Repo
          </a>
        </div>
      </div>
    </footer>
  )
}
