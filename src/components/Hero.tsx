import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { profile } from '../content'
import { MagneticButton } from './MagneticButton'

const isPlaceholder = (value: string) => !value.trim()

function formatDhakaTime() {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date())
}

function AvailabilityStamp() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <div
      className="relative hidden h-24 w-24 items-center justify-center sm:flex"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        className={`h-full w-full ${shouldReduceMotion ? '' : 'stamp-spin'}`}
      >
        <defs>
          <path
            id="stampCircle"
            d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text
          fill="rgba(245, 244, 239, 0.72)"
          fontSize="9.2"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.8"
        >
          <textPath href="#stampCircle">
            DHAKA · FULL-STACK · AVAILABLE ·
          </textPath>
        </text>
      </svg>
      <span className="absolute flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent)]/60 bg-[var(--surface-drawer)] text-sm text-[var(--accent)]">
        ↘
      </span>
    </div>
  )
}

export function Hero() {
  const [dhakaTime, setDhakaTime] = useState<string>(() => formatDhakaTime())
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const id = window.setInterval(() => {
      setDhakaTime(formatDhakaTime())
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0.92, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-6xl overflow-x-clip px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:pt-16"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial typography column */}
        <div className="relative z-10 lg:col-span-7">
          <motion.h1
            {...fadeUp(0.06)}
            id="hero-heading"
            className="font-heading text-4xl font-extrabold leading-[1.02] tracking-tight text-ink-primary sm:text-6xl lg:text-[4.25rem]"
          >
            Full-Stack Developer Building{' '}
            <span className="hero-copper-shimmer">Modern Web Applications</span>{' '}
            &amp; Business Solutions.
          </motion.h1>

          <motion.div {...fadeUp(0.18)} className="mt-10 flex items-center gap-6">
            <MagneticButton>
              <a
                href="#work"
                className="btn-copper group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-7 text-sm font-semibold text-accent-ink"
              >
                <span>View Case Studies</span>
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right frameless portrait with rotating stamp */}
        <motion.aside
          {...(shouldReduceMotion
            ? {}
            : {
                initial: { opacity: 0.95, scale: 0.98 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="relative lg:col-span-5"
          aria-label="Portrait"
        >
          <div className="relative mx-auto max-w-[360px] lg:ml-auto lg:mr-0">
            <div className="hero-portrait-glow" aria-hidden="true" />

            <div className="relative z-10 aspect-[4/5] w-full overflow-hidden">
              {isPlaceholder(profile.portraitUrl) ? (
                <div className="flex h-full w-full items-center justify-center p-6 text-center">
                  <span className="font-mono text-xs text-ink-soft">
                    {profile.portraitUrl}
                  </span>
                </div>
              ) : (
                <img
                  src={profile.portraitUrl}
                  alt={profile.portraitAlt}
                  width={960}
                  height={1200}
                  fetchPriority="high"
                  decoding="async"
                  className="hero-portrait-blend h-full w-full object-cover object-top"
                />
              )}
            </div>

            {/* Rotating availability stamp tucked at lower-left edge outside face */}
            <div className="absolute -bottom-2 -left-2 z-20 sm:-bottom-3 sm:-left-6">
              <AvailabilityStamp />
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Editorial 1px-ruled bottom metadata bar with live Dhaka time */}
      <motion.div
        {...fadeUp(0.28)}
        className="mt-14 grid gap-3 border-y border-[var(--glass-border)] py-4 font-mono text-xs text-ink-soft sm:grid-cols-3 sm:items-center"
      >
        <p className="text-ink-muted">Based in Dhaka, Bangladesh</p>
        <p className="sm:text-center">
          DHAKA{' '}
          <time dateTime={dhakaTime} className="tabular-nums text-[var(--accent)]">
            {dhakaTime}
          </time>
        </p>
        <p className="text-ink-muted sm:text-right">
          Open for Full-Stack roles &amp; projects
        </p>
      </motion.div>
    </section>
  )
}
