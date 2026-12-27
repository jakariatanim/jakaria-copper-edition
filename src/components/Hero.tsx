import { profile, projects, skillCategories } from '../content'
import { MagneticButton } from './MagneticButton'
import { ScrambleText } from './ScrambleText'

const isPlaceholder = (value: string) => !value.trim()

export function Hero() {
  const coreSkills = skillCategories.flatMap((category) =>
    category.items.filter((item) => item.level === 'Core').map((item) => item.name),
  )

  const liveProjectCount = projects.filter((p) => p.status === 'Live').length

  const secondaryLinks = [
    { label: 'Download CV', value: profile.cvUrl, isExternal: false },
    { label: 'GitHub', value: profile.links.github, isExternal: true },
    { label: 'LinkedIn', value: profile.links.linkedin, isExternal: true },
    {
      label: 'Email',
      value: isPlaceholder(profile.email) ? profile.email : `mailto:${profile.email}`,
      isExternal: false,
    },
  ]

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <div className="glass-pill inline-flex min-h-9 items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-ink-primary sm:text-sm">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-status-live shadow-[0_0_10px_rgba(74,222,128,0.85)]"
              aria-hidden="true"
            />
            <ScrambleText text={profile.availabilityLabel} />
          </div>

          <h1
            id="hero-heading"
            className="mt-7 font-heading text-4xl font-bold leading-[1.06] tracking-tight text-ink-primary sm:text-5xl lg:text-[4rem]"
          >
            Full-Stack Developer Building{' '}
            <span className="hero-copper-accent">Modern Web Applications</span>{' '}
            &amp; Business Solutions.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {profile.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href="#work"
                className="btn-copper inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-accent-ink"
              >
                <span>View Case Studies</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </MagneticButton>

            {secondaryLinks.map((item) => {
              const placeholder = isPlaceholder(item.value)
              if (placeholder) {
                return (
                  <span
                    key={item.label}
                    aria-disabled="true"
                    title={item.value}
                    className="glass-pill inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-xl px-4 text-sm font-medium text-ink-soft opacity-70"
                  >
                    {item.label}
                  </span>
                )
              }

              return (
                <a
                  key={item.label}
                  href={item.value}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noopener noreferrer' : undefined}
                  className="glass-pill inline-flex min-h-12 items-center justify-center rounded-xl px-4 text-sm font-medium text-ink-primary transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          <div className="mt-10 border-t border-[var(--glass-border)] pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              Core Technologies
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Core technologies">
              {coreSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-[var(--glass-border)] bg-[var(--glass-surface)] px-3 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-[var(--accent)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right layered editorial portrait column */}
        <aside className="lg:col-span-5" aria-label="Portrait">
          <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
            {/* Soft copper backdrop glow */}
            <div className="hero-portrait-glow" aria-hidden="true" />

            {/* Subtle rotated copper hairline frame behind */}
            <div
              className="absolute -inset-2.5 rounded-[1.75rem] border border-[var(--accent)]/35 bg-gradient-to-br from-[var(--accent)]/12 via-transparent to-transparent"
              aria-hidden="true"
            />

            {/* Main frosted frame */}
            <div className="hero-portrait-frame relative overflow-hidden rounded-[1.5rem] p-2.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-drawer)]">
                {isPlaceholder(profile.portraitUrl) ? (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="font-mono text-xs text-ink-soft">
                      {profile.portraitUrl}
                    </span>
                    <p className="mt-2 text-sm text-ink-muted">{profile.fullName}</p>
                  </div>
                ) : (
                  <img
                    src={profile.portraitUrl}
                    alt={profile.portraitAlt}
                    width={960}
                    height={1200}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                )}

                {/* Subtle bottom dark vignette so overlay badge reads sharply */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1b1d22]/90 via-[#1b1d22]/35 to-transparent"
                  aria-hidden="true"
                />

                {/* Clean editorial identity strip inside portrait */}
                <div className="glass-surface absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5">
                  <div>
                    <p className="font-heading text-sm font-semibold text-ink-primary">
                      {profile.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-ink-soft">
                      Full-Stack · Dhaka, GMT+6
                    </p>
                  </div>
                  <span className="rounded-lg border border-[var(--accent)]/50 bg-[var(--accent)]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-ink-primary">
                    {liveProjectCount} Live
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
