import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { profile } from '../content'
import { MagneticButton } from './MagneticButton'

const isPlaceholder = (value: string) => !value.trim()

const HEADLINE_SEGMENTS = [
  'Full-Stack Developer',
  'Building Modern',
  'Web Applications',
  '& Business Solutions',
] as const

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

function formatDhakaTime() {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date())
}

function MouseCompassStamp() {
  const shouldReduceMotion = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const arrowRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    if (shouldReduceMotion) return
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !svgRef.current || !arrowRef.current) return
      const rect = svgRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const angle = Math.atan2(event.clientY - cy, event.clientX - cx) * (180 / Math.PI) + 90
      arrowRef.current.setAttribute('transform', `rotate(${angle.toFixed(1)} 24 24)`)
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [shouldReduceMotion])

  return (
    <div
      className="relative hidden h-28 w-28 items-center justify-center sm:flex"
      aria-hidden="true"
    >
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
          fill="rgba(241, 244, 248, 0.72)"
          fontSize="8.3"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.65"
        >
          <textPath href="#stampCircle">
            DESIGN · CODE · AUTOMATE · DELIVER ·
          </textPath>
        </text>
      </svg>

      <svg
        ref={svgRef}
        viewBox="0 0 48 48"
        className="absolute h-12 w-12 rounded-full border border-[#82b0f0]/50 bg-[#141922]/95 shadow-[0_0_20px_rgba(130,176,240,0.2)]"
      >
        <path
          ref={arrowRef}
          d="M24 11 L30 31 L24 26 L18 31 Z"
          fill="#82b0f0"
          transform="rotate(35 24 24)"
        />
      </svg>
    </div>
  )
}

interface HeroProps {
  onNavigate?: (path: string) => void
}

export function Hero({ onNavigate }: HeroProps) {
  const [dhakaTime, setDhakaTime] = useState<string>(() => formatDhakaTime())
  const shouldReduceMotion = useReducedMotion()
  const [scrambled, setScrambled] = useState<string[]>([...HEADLINE_SEGMENTS])

  useEffect(() => {
    const id = window.setInterval(() => {
      setDhakaTime(formatDhakaTime())
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (shouldReduceMotion) {
      setScrambled([...HEADLINE_SEGMENTS])
      return
    }

    const total = HEADLINE_SEGMENTS.reduce((sum, seg) => sum + seg.length, 0)
    let progress = 0

    const timer = window.setInterval(() => {
      progress += 1.45
      let offset = 0
      const next = HEADLINE_SEGMENTS.map((seg) => {
        const out = seg
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' '
            if (offset + idx < progress) return ch
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          })
          .join('')
        offset += seg.length
        return out
      })
      setScrambled(next)
      if (progress >= total) {
        window.clearInterval(timer)
        setScrambled([...HEADLINE_SEGMENTS])
      }
    }, 24)

    return () => window.clearInterval(timer)
  }, [shouldReduceMotion])

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative mx-auto flex min-h-[calc(100svh-4.25rem)] max-w-[1440px] flex-col justify-between overflow-x-clip px-4 pb-4 pt-2 sm:min-h-[calc(100svh-4.75rem)] sm:px-6 sm:pb-6 sm:pt-8 lg:px-10"
    >
      {/* Subtle HUD corner brackets framing the Hero stage */}
      <div
        className="pointer-events-none absolute inset-x-4 bottom-3 top-3 hidden sm:inset-x-6 lg:inset-x-10 md:block"
        aria-hidden="true"
      >
        <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[var(--accent)]/45" />
        <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[var(--accent)]/45" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[var(--accent)]/45" />
        <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[var(--accent)]/45" />
      </div>

      <div className="my-auto grid items-center gap-4 py-2 sm:gap-8 sm:py-4 lg:grid-cols-12 lg:gap-6">
        {/* Left editorial typography column (below portrait on mobile, centered) */}
        <div className="relative z-10 order-last text-center lg:order-first lg:col-span-7 lg:text-left">
          <div className="relative">
            {/* Invisible layout lock prevents any vertical/horizontal shift during scramble */}
            <div
              aria-hidden="true"
              className="pointer-events-none invisible select-none font-heading text-[clamp(2.1rem,9vw,2.75rem)] font-extrabold leading-[1.08] tracking-tight sm:text-[clamp(2.25rem,4.2vw,4.75rem)] sm:leading-[1.05]"
            >
              <span>{HEADLINE_SEGMENTS[0]}</span>
              <br />
              <span>{HEADLINE_SEGMENTS[1]}</span>
              <br />
              <span>{HEADLINE_SEGMENTS[2]}</span>
              <br />
              <span>{HEADLINE_SEGMENTS[3]}</span>
            </div>

            <h1
              id="hero-heading"
              aria-label={HEADLINE_SEGMENTS.join(' ')}
              className="absolute inset-0 font-heading text-[clamp(2.1rem,9vw,2.75rem)] font-extrabold leading-[1.08] tracking-tight text-ink-primary sm:whitespace-nowrap sm:text-[clamp(2.25rem,4.2vw,4.75rem)] sm:leading-[1.05]"
            >
              <span aria-hidden="true">{scrambled[0]}</span>
              <br />
              <span aria-hidden="true">{scrambled[1]}</span>
              <br />
              <span aria-hidden="true" className="hero-copper-shimmer">
                {scrambled[2]}
              </span>
              <br />
              <span aria-hidden="true" className="hero-solution-shimmer">
                {scrambled[3]}
              </span>
            </h1>
          </div>

          <div className="mt-6 flex items-center justify-center gap-6 sm:mt-9 lg:justify-start">
            <MagneticButton>
              <a
                href="#work"
                onClick={(event) => {
                  if (onNavigate) {
                    event.preventDefault()
                    onNavigate('/#work')
                  }
                }}
                className="btn-copper btn-sheen group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-7 text-[15px] font-semibold text-accent-ink sm:min-h-13 sm:px-8 sm:text-base"
              >
                <span>View Case Studies</span>
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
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
          </div>
        </div>

        {/* Right larger frameless transparent portrait + mouse-tracking compass (on top on mobile) */}
        <aside className="relative order-first lg:order-last lg:col-span-5" aria-label="Portrait">
          <div className="relative mx-auto mt-1 max-w-[290px] sm:mt-0 sm:max-w-[360px] lg:-mt-4 lg:ml-auto lg:mr-0 lg:max-w-[420px] xl:max-w-[500px]">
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

            <div className="absolute -bottom-2 -left-2 z-20 sm:-bottom-2 sm:-left-4">
              <MouseCompassStamp />
            </div>
          </div>
        </aside>
      </div>

      {/* Editorial 1px-ruled bottom metadata bar (3 distinct hues, centered on mobile, larger clock) */}
      <div className="mt-4 flex flex-col items-center gap-2 border-y border-[var(--glass-border)] py-3.5 text-center font-mono text-xs sm:mt-6 sm:grid sm:grid-cols-3 sm:items-center sm:py-4">
        <p className="text-[#9ec4f5] sm:text-left">
          Web Apps · APIs · Business Automation
        </p>
        <p className="text-sm font-semibold tracking-wider text-[#6ec4a6] sm:text-center sm:text-base">
          DHAKA{' '}
          <time dateTime={dhakaTime} className="tabular-nums text-[#8ad4b9]">
            {dhakaTime}
          </time>
        </p>
        <p className="text-[#beb1ea] sm:text-right">
          Open for Full-Stack roles &amp; projects
        </p>
      </div>
    </section>
  )
}
