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
      className="mx-auto max-w-[1440px] border-t border-[var(--glass-border)] px-4 pb-12 pt-10 sm:px-6 lg:px-10"
    >
      <div className="grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            Email
          </p>
          <p className="mt-2 font-heading text-base font-semibold text-ink-primary">
            {profile.email}
          </p>
          <p className="mt-1 font-mono text-xs text-ink-soft">
            © {year} {profile.fullName}
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            Links
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
            <li>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                GitHub ↗
              </a>
            </li>
            <li>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a
                href="/privacy"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate('/privacy')
                }}
                className="hover:text-[var(--accent)]"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="https://github.com/jakariatanim/jakaria-copper-edition"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                Source Repo ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            Controls
          </p>
          <div className="flex flex-wrap gap-2">
            {onToggleMotion && (
              <button
                type="button"
                onClick={onToggleMotion}
                aria-pressed={motionPaused}
                className="inline-flex min-h-10 items-center rounded-full border border-[var(--control-border)] px-4 text-xs font-medium text-ink-primary hover:border-[var(--accent)]"
              >
                {motionPaused ? 'Resume motion' : 'Pause motion'}
              </button>
            )}
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="inline-flex min-h-10 items-center rounded-full border border-[var(--glass-border)] px-4 text-xs font-medium text-ink-muted hover:border-[var(--accent)] hover:text-ink-primary"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
