import { profile, skillCategories } from '../content'
import { MagneticButton } from './MagneticButton'
import { ScrambleText } from './ScrambleText'

const isPlaceholder = (value: string) => !value.trim()

export function Hero() {
  const coreSkills = skillCategories.flatMap((category) =>
    category.items.filter((item) => item.level === 'Core').map((item) => item.name),
  )

  const secondaryLinks = [
    { label: 'Download CV', value: profile.cvUrl, isExternal: false },
    { label: 'GitHub', value: profile.links.github, isExternal: true },
    { label: 'LinkedIn', value: profile.links.linkedin, isExternal: true },
    { label: 'Email', value: isPlaceholder(profile.email) ? profile.email : `mailto:${profile.email}`, isExternal: false },
  ]

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <div className="inline-flex min-h-9 items-center gap-2.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-surface)] px-4 py-1.5 text-xs font-medium text-ink-soft sm:text-sm">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-status-live" aria-hidden="true" />
            <ScrambleText text={profile.availabilityLabel} />
          </div>

          <h1
            id="hero-heading"
            className="mt-6 font-heading text-3xl font-bold leading-[1.12] text-ink-primary sm:text-5xl lg:text-[3.5rem]"
          >
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {profile.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href="#work"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                View Case Studies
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
                    className="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-lg border border-[var(--control-border)] px-4 text-sm font-medium text-ink-soft opacity-80"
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
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--control-border)] px-4 text-sm font-medium text-ink-primary transition-colors hover:bg-[var(--glass-surface-hover)]"
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          <div className="mt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
              Core Technologies
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Core technologies">
              {coreSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[var(--glass-border)] bg-[var(--glass-surface)] px-3 py-1.5 font-mono text-xs text-ink-muted"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-4" aria-label="Portrait">
          <div className="glass-surface overflow-hidden rounded-2xl p-3">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--glass-border)] bg-[var(--glass-surface)]">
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
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
