import { profile } from '../content'

const isPlaceholder = (value: string) => value.startsWith('[PLACEHOLDER')

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
        07 · About & Credentials
      </p>
      <h2
        id="about-heading"
        className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
      >
        Background
      </h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
          <h3 className="font-heading text-lg font-semibold text-ink-primary">Bio</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {profile.bio}
          </p>
          <p className="mt-4 font-mono text-xs text-ink-soft">
            Location: {profile.location}
          </p>
        </div>

        <div className="grid gap-4 lg:col-span-6">
          <div className="glass-surface rounded-2xl p-6">
            <h3 className="font-heading text-lg font-semibold text-ink-primary">
              Education
            </h3>
            <ul className="mt-3 space-y-3">
              {profile.education.map((edu, idx) => (
                <li key={idx}>
                  <p className="text-sm font-semibold text-ink-primary">{edu.title}</p>
                  <p className="text-xs text-ink-muted">
                    {edu.issuer} · {edu.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-surface rounded-2xl p-6">
            <h3 className="font-heading text-lg font-semibold text-ink-primary">
              Certifications
            </h3>
            <ul className="mt-3 space-y-3">
              {profile.certifications.map((cert, idx) => (
                <li key={idx} className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-ink-primary">{cert.title}</p>
                    <p className="text-xs text-ink-muted">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                  {cert.verificationUrl && !isPlaceholder(cert.verificationUrl) ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 text-xs text-ink-primary hover:bg-[var(--glass-surface-hover)]"
                    >
                      Verify
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-ink-soft">
                      [Verification TBD]
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
