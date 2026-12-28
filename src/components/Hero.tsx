import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { profile } from '../content'
import { MagneticButton } from './MagneticButton'

const isPlaceholder = (value: string) => !value.trim()

function getDhakaTimeParts() {
  const now = new Date()
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now)

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  }).formatToParts(now)

  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 12
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  const s = Number(parts.find((p) => p.type === 'second')?.value ?? 0)

  return {
    formatted,
    hourAngle: h * 30 + m * 0.5,
    minuteAngle: m * 6 + s * 0.1,
    secondAngle: s * 6,
  }
}

function AvailabilityClockStamp({
  hourAngle,
  minuteAngle,
  secondAngle,
}: {
  hourAngle: number
  minuteAngle: number
  secondAngle: number
}) {
  const shouldReduceMotion = useReducedMotion()
  return (
    <div
      className="relative hidden h-28 w-28 items-center justify-center sm:flex"
      aria-hidden="true"
    >
      {/* Rotating outer text ring */}
      <svg
        viewBox="0 0 100 100"
        className={`h-full w-full ${shouldReduceMotion ? '' : 'stamp-spin'}`}
      >
        <defs>
          <path
            id="stampCircle"
            d="M 50, 50 m -39, 0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0"
          />
        </defs>
        <text
          fill="rgba(245, 244, 239, 0.72)"
          fontSize="8.3"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.65"
        >
          <textPath href="#stampCircle">
            DESIGN · CODE · AUTOMATE · DELIVER ·
          </textPath>
        </text>
      </svg>

      {/* Live Asia/Dhaka Analog Wall Clock in the center */}
      <svg
        viewBox="0 0 48 48"
        className="absolute h-12 w-12 rounded-full border border-[var(--accent)]/60 bg-[var(--surface-drawer)]/95 shadow-[0_0_20px_rgba(240,168,75,0.2)]"
      >
        {/* 12 subtle hour ticks */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="24"
            y1="4"
            x2="24"
            y2={i % 3 === 0 ? '7.5' : '6'}
            stroke={i % 3 === 0 ? '#f0a84b' : 'rgba(245,244,239,0.4)'}
            strokeWidth={i % 3 === 0 ? '1.3' : '0.9'}
            strokeLinecap="round"
            transform={`rotate(${i * 30} 24 24)`}
          />
        ))}
        {/* Hour hand */}
        <line
          x1="24"
          y1="24"
          x2="24"
          y2="13.5"
          stroke="#f5f4ef"
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${hourAngle} 24 24)`}
        />
        {/* Minute hand */}
        <line
          x1="24"
          y1="24"
          x2="24"
          y2="9.5"
          stroke="#f5f4ef"
          strokeWidth="1.4"
          strokeLinecap="round"
          transform={`rotate(${minuteAngle} 24 24)`}
        />
        {/* Second hand (copper) */}
        <line
          x1="24"
          y1="27"
          x2="24"
          y2="8"
          stroke="#f0a84b"
          strokeWidth="1"
          strokeLinecap="round"
          transform={`rotate(${secondAngle} 24 24)`}
        />
        <circle cx="24" cy="24" r="1.8" fill="#f0a84b" />
      </svg>
    </div>
  )
}

export function Hero() {
  const [time, setTime] = useState(() => getDhakaTimeParts())
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getDhakaTimeParts())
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
      className="relative mx-auto flex min-h-[calc(100svh-4.75rem)] max-w-6xl flex-col justify-between overflow-x-clip px-4 pb-6 pt-8 sm:px-6 sm:pt-12 lg:pt-14"
    >
      <div className="my-auto grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial typography column */}
        <div className="relative z-10 lg:col-span-7">
          <motion.h1
            {...fadeUp(0.04)}
            id="hero-heading"
            className="font-heading text-4xl font-extrabold leading-[1.02] tracking-tight text-ink-primary sm:text-6xl lg:text-[4.25rem]"
          >
            Full-Stack Developer Building{' '}
            <span className="hero-copper-shimmer">Modern Web Applications</span>{' '}
            &amp; Business Solutions.
          </motion.h1>

          <motion.div {...fadeUp(0.14)} className="mt-10 flex items-center gap-6">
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

        {/* Right frameless obsidian-matched portrait with live analog clock stamp */}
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
                  width={800}
                  height={1000}
                  fetchPriority="high"
                  decoding="async"
                  className="hero-portrait-blend h-full w-full object-cover object-top"
                />
              )}
            </div>

            <div className="absolute -bottom-2 -left-2 z-20 sm:-bottom-3 sm:-left-6">
              <AvailabilityClockStamp
                hourAngle={time.hourAngle}
                minuteAngle={time.minuteAngle}
                secondAngle={time.secondAngle}
              />
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Editorial 1px-ruled bottom metadata bar (Dhaka appears once) */}
      <motion.div
        {...fadeUp(0.2)}
        className="mt-8 grid gap-3 border-y border-[var(--glass-border)] py-4 font-mono text-xs text-ink-soft sm:grid-cols-3 sm:items-center"
      >
        <p className="text-ink-muted">Web Apps · APIs · Business Automation</p>
        <p className="sm:text-center">
          DHAKA{' '}
          <time dateTime={time.formatted} className="tabular-nums text-[var(--accent)]">
            {time.formatted}
          </time>
        </p>
        <p className="text-ink-muted sm:text-right">
          Open for Full-Stack roles &amp; projects
        </p>
      </motion.div>
    </section>
  )
}
