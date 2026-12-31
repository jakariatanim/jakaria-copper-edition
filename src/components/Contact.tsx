import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { profile } from '../content'
import { MagneticButton } from './MagneticButton'

const isPlaceholder = (value: string) => !value.trim()

// 4 sharp engineered signal hues (Cyan, Cobalt, Emerald, Coral-Crimson)
const SHARED_COLORS = [
  { color: '#06b6d4', ink: '#4dd3e8', glow: 'rgba(6, 182, 212, 0.16)' },
  { color: '#3b82f6', ink: '#73aafb', glow: 'rgba(59, 130, 246, 0.16)' },
  { color: '#10b981', ink: '#4ad4a2', glow: 'rgba(16, 185, 129, 0.16)' },
  { color: '#e06c75', ink: '#ec8f97', glow: 'rgba(224, 108, 117, 0.16)' },
] as const

const INQUIRY_LABELS = ['Job Opportunity', 'Full-Stack Web', 'Automation', 'Other'] as const

function ChannelIcon({
  id,
  active,
  hovered,
  color,
}: {
  id: string
  active: boolean
  hovered: boolean
  color: string
}) {
  const stroke = active ? color : 'rgba(241, 244, 248, 0.56)'
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: `h-[18px] w-[18px] shrink-0 transition-[stroke,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
      hovered ? '-rotate-6 scale-125' : active ? 'scale-110' : ''
    }`,
    'aria-hidden': true as const,
  }

  if (id === 'github') {
    return (
      <svg {...props}>
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    )
  }
  if (id === 'linkedin') {
    return (
      <svg {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  }
  if (id === 'whatsapp') {
    return (
      <svg {...props}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    )
  }
  return (
    <svg {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2.5" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  )
}

interface ChannelRow {
  id: string
  name: string
  detail: string
  href?: string
  color: string
  ink: string
  isEmail?: boolean
}

interface ContactProps {
  onNavigate?: (path: string) => void
  motionPaused?: boolean
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function Contact({ motionPaused = false }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const copyTimerRef = useRef<number | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [inquiryIndex, setInquiryIndex] = useState(0)
  const [mobileInquiryOpen, setMobileInquiryOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [emailCopied, setEmailCopied] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [hoveredChannel, setHoveredChannel] = useState<number | null>(null)
  const [autoChannel, setAutoChannel] = useState(0)

  const prefersReduced = Boolean(useReducedMotion())
  const staticMotion = prefersReduced || motionPaused

  const activeInquiryTheme = SHARED_COLORS[inquiryIndex] ?? SHARED_COLORS[0]
  const activeInquiryLabel = INQUIRY_LABELS[inquiryIndex] ?? INQUIRY_LABELS[0]
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
  const emailReady = !isPlaceholder(profile.email)
  const gmailComposeHref = emailReady
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
    : undefined

  const channels: ChannelRow[] = [
    {
      id: 'github',
      name: 'GitHub',
      detail: 'github.com/jakariatanim',
      href: profile.links.github,
      ...SHARED_COLORS[0],
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      detail: 'in/jakaria-tanim',
      href: profile.links.linkedin,
      ...SHARED_COLORS[1],
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      detail: '+880 1640-026177',
      href: profile.links.whatsapp,
      ...SHARED_COLORS[2],
    },
    {
      id: 'email',
      name: 'Email',
      detail: emailCopied ? 'Copied' : profile.email,
      ...SHARED_COLORS[3],
      isEmail: true,
    },
  ]

  // Scroll-drawn chromatic header hairline + vertical center spine
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 32%'],
  })
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  // Stronger continuous sequential spotlight across channels (pauses on hover or motionPaused)
  useEffect(() => {
    if (staticMotion || hoveredChannel !== null) return
    const timer = window.setInterval(() => {
      setAutoChannel((prev) => (prev + 1) % channels.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [staticMotion, hoveredChannel, channels.length])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const activeChannelIndex = hoveredChannel ?? autoChannel

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (trimmedName.length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.'
    }
    if (trimmedMessage.length < 10) {
      next.message = 'Please write a short message (at least 10 characters).'
    }
    return next
  }

  const handleCopyEmail = async () => {
    if (!emailReady) return
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setEmailCopied(true)
      setCopyStatus('Email address copied to clipboard.')
      copyTimerRef.current = window.setTimeout(() => {
        setEmailCopied(false)
        setCopyStatus('')
      }, 2200)
    } catch {
      setEmailCopied(false)
      setCopyStatus('Could not copy automatically. Please copy the email address manually.')
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback('')

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFeedback('Please fix the highlighted fields before sending.')
      return
    }

    if (botcheck) {
      setStatus('success')
      setFeedback('Message received.')
      return
    }

    if (!web3FormsKey) {
      setStatus('error')
      setFeedback(
        'Form submission is not configured yet (VITE_WEB3FORMS_KEY is missing). Your message has been kept below—please use Email directly.',
      )
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: name.trim(),
          email: email.trim(),
          inquiry_type: activeInquiryLabel,
          message: message.trim(),
          botcheck: false,
        }),
      })

      const data = (await response.json().catch(() => null)) as {
        success?: boolean
      } | null

      if (!response.ok || !data?.success) {
        setStatus('error')
        setFeedback(
          'Could not send your message right now. Your text has been preserved—please try again or use Email directly.',
        )
        return
      }

      setStatus('success')
      setFeedback('Thank you! Your message has been sent.')
      setName('')
      setEmail('')
      setInquiryIndex(0)
      setMessage('')
      setErrors({})
    } catch {
      setStatus('error')
      setFeedback(
        'Network error while sending. Your text has been preserved—please retry or use Email directly.',
      )
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-28"
    >
      {/* Unified single-line 44px heading */}
      <h2
        id="contact-heading"
        className="text-center font-heading text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem]"
      >
        Get in Touch
      </h2>

      {/* Scroll-drawn chromatic hairline with continuous shimmer beam (exact 4 shared hues) */}
      <div className="relative mt-4 h-px w-full overflow-hidden bg-white/10" aria-hidden="true">
        <motion.div
          style={{
            scaleX: staticMotion ? 1 : lineScale,
            transformOrigin: '0% 50%',
            background:
              'linear-gradient(90deg, #06b6d4 0%, #3b82f6 34%, #10b981 67%, #e06c75 100%)',
          }}
          className="absolute inset-0 h-full"
        />
        {!staticMotion && (
          <div
            className="about-header-beam absolute inset-y-0 left-0 w-1/4"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.92) 50%, transparent 100%)',
            }}
          />
        )}
      </div>

      {/* Chromatic Rail Desk: Left icon channels | Center dual-spark spine | Right boxless underline form */}
      <div className="relative mt-9 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-10">
        {/* Left column: lead sentence + icon channel rows (zero bullet dots) */}
        <motion.div
          initial={staticMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-5 lg:space-y-9"
        >
          <p className="mx-auto max-w-md text-center font-heading text-lg font-normal leading-relaxed text-ink-muted sm:text-[1.35rem] lg:mx-0 lg:text-left">
            Open for full-stack roles, web builds, and practical business automation projects.
          </p>

          <ul
            className="space-y-1.5"
            onMouseLeave={() => setHoveredChannel(null)}
          >
            {channels.map((ch, idx) => {
              const isActive = idx === activeChannelIndex
              const isHovered = idx === hoveredChannel
              const content = (
                <>
                  {/* Soft tinted glow backdrop behind hovered / active row */}
                  <span
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(ellipse at 24% 50%, ${ch.color}${isHovered ? '29' : '16'} 0%, transparent 78%)`,
                      opacity: isActive ? 1 : 0,
                    }}
                    className="pointer-events-none absolute -inset-x-3 inset-y-0.5 rounded-xl transition-opacity duration-300"
                  />

                  {/* Vertical accent marker bar that glides in on active row */}
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: ch.color,
                      transform: `scaleY(${isActive ? 1 : 0})`,
                    }}
                    className="pointer-events-none absolute -left-4 top-3.5 bottom-3.5 hidden w-[2.5px] rounded-full transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:block"
                  />

                  <div className="relative z-10 flex items-center gap-3.5">
                    <ChannelIcon
                      id={ch.id}
                      active={isActive}
                      hovered={isHovered && !staticMotion}
                      color={ch.color}
                    />
                    <span
                      style={{ color: isActive ? ch.ink : 'var(--ink-primary)' }}
                      className={`font-heading text-lg font-semibold tracking-tight transition-[color,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:text-xl ${
                        isHovered && !staticMotion
                          ? 'translate-x-1.5'
                          : isActive && !staticMotion
                            ? 'translate-x-1'
                            : ''
                      }`}
                    >
                      {ch.name}
                    </span>
                  </div>

                  <span
                    style={{ color: ch.isEmail && emailCopied ? '#10b981' : undefined }}
                    className={`relative z-10 truncate font-mono text-xs transition-colors duration-250 ${
                      isActive ? 'text-ink-primary' : 'text-ink-soft'
                    }`}
                  >
                    {ch.detail}
                  </span>

                  {/* Base hairline + animated colored wave beam along active row */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/15"
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      background: `linear-gradient(90deg, ${ch.color}, ${ch.ink})`,
                      transform: `scaleX(${isActive ? 1 : 0})`,
                      transformOrigin: '0% 50%',
                    }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </>
              )

              const rowClasses = `group relative flex min-h-14 w-full origin-left items-center justify-between gap-4 rounded-xl py-4 text-left transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                staticMotion ? '' : 'hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.99]'
              }`

              return (
                <li
                  key={ch.id}
                  onMouseEnter={() => setHoveredChannel(idx)}
                >
                  {ch.isEmail ? (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      disabled={!emailReady}
                      aria-label={`Copy email address ${profile.email}`}
                      className={rowClasses}
                    >
                      {content}
                    </button>
                  ) : (
                    <a
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={rowClasses}
                    >
                      {content}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Screen-reader announcement for clipboard copy */}
          <p className="sr-only" aria-live="polite" role="status">
            {copyStatus}
          </p>
        </motion.div>

        {/* Center vertical chromatic spine with dual living light sparks */}
        <div
          className="hidden self-stretch py-1 lg:col-span-1 lg:flex lg:justify-center"
          aria-hidden="true"
        >
          <div className="relative h-full min-h-[340px] w-[2px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              style={{
                scaleY: staticMotion ? 1 : lineScale,
                transformOrigin: '50% 0%',
                background:
                  'linear-gradient(180deg, rgba(167,150,224,0.72) 0%, rgba(130,176,240,0.72) 34%, rgba(110,196,166,0.72) 67%, rgba(224,146,163,0.72) 100%)',
              }}
              className="absolute inset-0 h-full w-full"
            />
            {!staticMotion && (
              <>
                <div
                  className="contact-spine-spark absolute inset-x-0 top-0 h-28"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.95) 50%, transparent 100%)',
                  }}
                />
                <div
                  className="contact-spine-spark absolute inset-x-0 top-0 h-20"
                  style={{
                    animationDelay: '1.7s',
                    background: `linear-gradient(180deg, transparent 0%, ${activeInquiryTheme.color} 50%, transparent 100%)`,
                  }}
                />
              </>
            )}
          </div>
        </div>

        {/* Right column: boxless underline form synced to the exact same 4 distinct hues */}
        <div className="relative lg:col-span-6">
          {/* Smooth unclipped centered radial aura (zero hard rectangle edge) */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${activeInquiryTheme.glow} 0%, transparent 68%)`,
            }}
            className={`pointer-events-none absolute -inset-x-10 -inset-y-10 -z-0 transition-[background] duration-500 ${
              staticMotion ? 'opacity-60' : 'contact-aura-breathe'
            }`}
          />

          <form
            id="contact-form"
            onSubmit={handleSubmit}
            noValidate
            className="relative z-10 space-y-8"
          >
            {/* Honeypot anti-spam field */}
            <div className="sr-only">
              <label htmlFor="contact-botcheck">Leave this field empty</label>
              <input
                id="contact-botcheck"
                name="botcheck"
                type="checkbox"
                checked={botcheck}
                onChange={(event) => setBotcheck(event.target.checked)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-ink-soft"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField((curr) => (curr === 'name' ? null : curr))}
                  onChange={(event) => {
                    setName(event.target.value)
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  placeholder="Your name"
                  style={{
                    borderBottomColor: errors.name
                      ? '#e06c75'
                      : focusedField === 'name'
                        ? activeInquiryTheme.color
                        : 'var(--control-border)',
                  }}
                  className="mt-1 min-h-11 w-full rounded-none border-0 border-b-[1.5px] bg-transparent px-0 py-2.5 text-[15px] text-ink-primary placeholder:text-white/35 transition-colors duration-200 focus:outline-none"
                />
                {errors.name && (
                  <p id="error-name" className="mt-1.5 text-xs text-[#ec8f97]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-ink-soft"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField((curr) => (curr === 'email' ? null : curr))}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  placeholder="you@example.com"
                  style={{
                    borderBottomColor: errors.email
                      ? '#e06c75'
                      : focusedField === 'email'
                        ? activeInquiryTheme.color
                        : 'var(--control-border)',
                  }}
                  className="mt-1 min-h-11 w-full rounded-none border-0 border-b-[1.5px] bg-transparent px-0 py-2.5 text-[15px] text-ink-primary placeholder:text-white/35 transition-colors duration-200 focus:outline-none"
                />
                {errors.email && (
                  <p id="error-email" className="mt-1.5 text-xs text-[#ec8f97]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Inquiry Type: Clean dropdown toggle on mobile, underline tabs on sm+ */}
            <div>
              <span className="block text-xs font-medium text-ink-soft">
                Inquiry type
              </span>

              {/* Mobile dropdown toggle */}
              <div className="relative mt-2 sm:hidden">
                <button
                  type="button"
                  aria-expanded={mobileInquiryOpen}
                  aria-haspopup="listbox"
                  onClick={() => setMobileInquiryOpen((prev) => !prev)}
                  style={{ borderColor: activeInquiryTheme.color }}
                  className="flex min-h-12 w-full items-center justify-between rounded-xl border bg-white/[0.03] px-4 text-sm font-semibold transition-colors"
                >
                  <span style={{ color: activeInquiryTheme.ink }}>
                    {INQUIRY_LABELS[inquiryIndex]}
                  </span>
                  <svg
                    className={`h-4 w-4 text-ink-soft transition-transform duration-200 ${
                      mobileInquiryOpen ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                <AnimatePresence initial={false}>
                  {mobileInquiryOpen && (
                    <motion.ul
                      role="listbox"
                      aria-label="Inquiry type options"
                      initial={staticMotion ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={staticMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-white/15 bg-[#1f2939]/75 p-1.5 shadow-[0_14px_34px_rgba(10,14,22,0.45)] backdrop-blur-xl"
                    >
                      {INQUIRY_LABELS.map((label, idx) => {
                        const selected = idx === inquiryIndex
                        const optColor = SHARED_COLORS[idx]
                        return (
                          <li key={label} role="option" aria-selected={selected}>
                            <button
                              type="button"
                              onClick={() => {
                                setInquiryIndex(idx)
                                setMobileInquiryOpen(false)
                              }}
                              style={{ color: selected ? optColor.ink : undefined }}
                              className={`flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm transition-colors ${
                                selected
                                  ? 'bg-white/[0.08] font-semibold'
                                  : 'text-ink-muted hover:bg-white/[0.04]'
                              }`}
                            >
                              <span>{label}</span>
                            </button>
                          </li>
                        )
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* Tablet / Desktop underline tabs */}
              <div
                role="group"
                aria-label="Inquiry type"
                className="mt-3 hidden items-center gap-x-6 gap-y-2 border-b border-white/12 sm:flex sm:flex-wrap"
              >
                {INQUIRY_LABELS.map((label, idx) => {
                  const selected = idx === inquiryIndex
                  const optColor = SHARED_COLORS[idx]
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setInquiryIndex(idx)}
                      style={{ color: selected ? optColor.ink : undefined }}
                      className={`relative min-h-10 pb-2.5 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        selected ? 'font-semibold' : 'text-ink-soft hover:text-ink-primary'
                      }`}
                    >
                      <span>{label}</span>
                      {selected && (
                        <motion.span
                          layoutId="contact-inquiry-underline"
                          transition={{
                            duration: staticMotion ? 0 : 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ backgroundColor: optColor.color }}
                          className="absolute inset-x-0 -bottom-px h-[2px] rounded-full"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-ink-soft"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                maxLength={2000}
                value={message}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField((curr) => (curr === 'message' ? null : curr))}
                onChange={(event) => {
                  setMessage(event.target.value)
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                placeholder="Tell me about the role or project"
                style={{
                  borderBottomColor: errors.message
                    ? '#e06c75'
                    : focusedField === 'message'
                      ? activeInquiryTheme.color
                      : 'var(--control-border)',
                }}
                className="mt-1 w-full resize-none rounded-none border-0 border-b-[1.5px] bg-transparent px-0 py-2.5 text-[15px] leading-relaxed text-ink-primary placeholder:text-white/35 transition-colors duration-200 focus:outline-none"
              />
              <div className="mt-1.5 flex items-center justify-between text-xs">
                {errors.message ? (
                  <p id="error-message" className="text-[#ec8f97]">
                    {errors.message}
                  </p>
                ) : (
                  <span />
                )}
                <span className="font-mono tabular-nums text-white/40">
                  {message.length}/2000
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-1 lg:justify-start">
              <MagneticButton>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  style={{
                    ['--send-hover' as string]: activeInquiryTheme.color,
                  }}
                  className="btn-sheen inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-8 text-sm font-semibold text-[var(--accent-ink)] shadow-[0_8px_22px_rgba(6,9,14,0.28)] transition-[background-color,color,box-shadow,transform] duration-250 hover:-translate-y-0.5 hover:bg-[var(--send-hover)] hover:text-[#0f1520] hover:shadow-[0_12px_30px_rgba(130,176,240,0.28)] disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </button>
              </MagneticButton>

              {gmailComposeHref && (
                <div className="inline-flex min-h-11 items-center gap-3 text-sm">
                  <span className="text-ink-soft" aria-hidden="true">
                    or
                  </span>
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ '--email-accent': activeInquiryTheme.ink } as React.CSSProperties}
                    className="inline-flex min-h-11 items-center font-medium text-ink-muted transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-[var(--email-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    Email directly
                  </a>
                </div>
              )}
            </div>

            <AnimatePresence>
              {feedback && status === 'error' && (
                <motion.div
                  key="err"
                  role="alert"
                  initial={staticMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={staticMotion ? undefined : { opacity: 0 }}
                  className="border-l-2 border-[#e06c75] pl-4 text-sm text-[#ec8f97]"
                >
                  {feedback}
                </motion.div>
              )}
              {feedback && status === 'success' && (
                <motion.div
                  key="ok"
                  role="status"
                  aria-live="polite"
                  initial={staticMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={staticMotion ? undefined : { opacity: 0 }}
                  className="flex items-center gap-2.5 border-l-2 border-[#10b981] pl-4 text-sm text-[#4ad4a2]"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M4.5 10.5 8.2 14l7.3-8" />
                  </svg>
                  <span>{feedback}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  )
}
