import { profile } from '../content'

const isPlaceholder = (value: string) => !value.trim()

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
    >
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
        07 · About &amp; Credentials
      </p>
      <h2
        id="about-heading"
        className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl"
      >
        Background
      </h2>

      <div className="mt-10 grid gap-12 border-t border-[var(--glass-border)] pt-10 lg:grid-cols-12">
        {/* Left editorial bio column */}
        <div className="lg:col-span-6">
          <p className="font-heading text-xl font-medium leading-relaxed text-ink-primary sm:text-2xl">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-copper inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink"
            >
              <span>Download CV</span>
              <span aria-hidden="true">↗</span>
            </a>
            <span className="font-mono text-xs text-ink-soft">
              {profile.location}
            </span>
          </div>
        </div>

        {/* Right clean hairline Education & Training list */}
        <div className="space-y-10 lg:col-span-6">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">
              Education
            </h3>
            <ul className="mt-4 divide-y divide-[var(--glass-border)] border-y border-[var(--glass-border)]">
              {profile.education.map((edu, idx) => (
                <li key={idx} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="font-heading text-base font-semibold text-ink-primary">
                      {edu.title}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">{edu.issuer}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[var(--accent)]">
                    {edu.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">
              Training &amp; Certifications
            </h3>
            <ul className="mt-4 divide-y divide-[var(--glass-border)] border-y border-[var(--glass-border)]">
              {profile.certifications.map((cert, idx) => (
                <li key={idx} className="flex flex-wrap items-start justify-between gap-3 py-4">
                  <div>
                    <p className="font-heading text-base font-semibold text-ink-primary">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">{cert.issuer}</p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--accent)]">
                      {cert.year}
                    </p>
                  </div>
                  {cert.verificationUrl && !isPlaceholder(cert.verificationUrl) && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center rounded-full border border-[var(--control-border)] px-3 text-xs text-ink-primary hover:border-[var(--accent)]"
                    >
                      Verify ↗
                    </a>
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
