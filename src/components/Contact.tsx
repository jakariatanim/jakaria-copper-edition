import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { faqs, profile } from '../content'
import { MagneticButton } from './MagneticButton'

const isPlaceholder = (value: string) => !value.trim()

const INQUIRY_TYPES = [
  'Job Opportunity',
  'Full-Stack Web',
  'Automation',
  'Meta Tracking',
  'Other',
] as const

interface ContactProps {
  onNavigate: (path: string) => void
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function Contact({ onNavigate }: ContactProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0])
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [emailCopied, setEmailCopied] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const shouldReduceMotion = useReducedMotion()

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
  const emailReady = !isPlaceholder(profile.email)
  const gmailComposeHref = emailReady
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
    : undefined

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
    try {
      await navigator.clipboard.writeText(profile.email)
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2000)
    } catch {
      setEmailCopied(false)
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
        'Form submission is not configured yet (VITE_WEB3FORMS_KEY is missing). Your message has been kept below—please use the Email Directly button.',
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
          inquiry_type: inquiryType,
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
          'Could not send your message right now. Your text has been preserved—please try again or use Email Directly.',
        )
        return
      }

      setStatus('success')
      setFeedback('Thank you! Your message has been sent.')
      setName('')
      setEmail('')
      setInquiryType(INQUIRY_TYPES[0])
      setMessage('')
      setErrors({})
    } catch {
      setStatus('error')
      setFeedback(
        'Network error while sending. Your text has been preserved—please retry or use Email Directly.',
      )
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative pt-6"
    >
      <div className="horizon-arc" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-2 sm:px-6 lg:px-10 lg:pb-24">
        {/* Giant editorial closing header + circular magnetic CTA */}
        <div className="flex flex-col gap-8 border-b border-[var(--glass-border)] pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              Open for Collaboration
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-heading text-5xl font-extrabold leading-[0.98] tracking-tight text-ink-primary sm:text-7xl"
            >
              Let&apos;s work
              <br />
              <span className="hero-copper-shimmer">together.</span>
            </h2>
          </div>

          <MagneticButton>
            <a
              href="#contact-form"
              className="btn-copper inline-flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full bg-accent text-center text-xs font-bold uppercase tracking-wider text-accent-ink sm:h-32 sm:w-32"
            >
              <span>Get in</span>
              <span>Touch ↗</span>
            </a>
          </MagneticButton>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Direct channels */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">
                  Direct Email
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-2 inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--control-border)] px-5 text-sm font-medium text-ink-primary transition-colors hover:border-[var(--accent)]"
                >
                  <span className="break-all">{profile.email}</span>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--accent)]">
                    {emailCopied ? 'Copied!' : 'Copy'}
                  </span>
                </button>

                <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">
                  Channels
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    { label: 'GitHub', url: profile.links.github },
                    { label: 'LinkedIn', url: profile.links.linkedin },
                    { label: 'WhatsApp', url: profile.links.whatsapp },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full border border-[var(--glass-border)] px-4 text-sm text-ink-primary transition-colors hover:border-[var(--accent)]"
                    >
                      {item.label} ↗
                    </a>
                  ))}
                </div>
              </div>

              {/* Clean 1-column FAQ accordion (no stretched empty grid boxes) */}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">
                  Common Questions
                </p>
                <div className="mt-3 divide-y divide-[var(--glass-border)] border-y border-[var(--glass-border)]">
                  {faqs.map((faq, index) => {
                    const isOpen = openFaqIndex === index
                    const panelId = `faq-panel-${index}`
                    const buttonId = `faq-button-${index}`
                    return (
                      <div key={faq.question}>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                          className="flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left font-heading text-sm font-semibold text-ink-primary transition-colors hover:text-[var(--accent)]"
                        >
                          <span>{faq.question}</span>
                          <span
                            className={`font-mono text-base transition-transform duration-200 ${
                              isOpen ? 'rotate-45 text-[var(--accent)]' : 'text-ink-soft'
                            }`}
                            aria-hidden="true"
                          >
                            +
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              role="region"
                              aria-labelledby={buttonId}
                              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <p className="pb-4 text-xs leading-relaxed text-ink-muted sm:text-sm">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-ink-soft">
              Submissions are processed via Web3Forms. Read the{' '}
              <a
                href="/privacy"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate('/privacy')
                }}
                className="text-ink-primary underline decoration-[var(--accent)] underline-offset-4"
              >
                Privacy Policy
              </a>{' '}
              for details on stored data, 90-day retention, and deletion requests.
            </p>
          </div>

          {/* Web3Forms Contact Form */}
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            noValidate
            className="glass-surface rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-botcheck">Leave this field empty</label>
              <input
                id="contact-botcheck"
                name="botcheck"
                type="checkbox"
                tabIndex={-1}
                autoComplete="off"
                checked={botcheck}
                onChange={(event) => setBotcheck(event.target.checked)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-ink-primary">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--control-border)] bg-[var(--surface-select)] px-3.5 text-sm text-ink-primary placeholder:text-ink-soft"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[var(--accent)]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-ink-primary">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--control-border)] bg-[var(--surface-select)] px-3.5 text-sm text-ink-primary placeholder:text-ink-soft"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[var(--accent)]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-inquiry" className="block text-sm font-medium text-ink-primary">
                Inquiry Type
              </label>
              <select
                id="contact-inquiry"
                name="inquiry_type"
                value={inquiryType}
                onChange={(event) => setInquiryType(event.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--control-border)] bg-[var(--surface-select)] px-3.5 text-sm text-ink-primary"
              >
                {INQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-sm font-medium text-ink-primary">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                maxLength={2000}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="mt-1.5 w-full rounded-xl border border-[var(--control-border)] bg-[var(--surface-select)] p-3.5 text-sm text-ink-primary placeholder:text-ink-soft"
                placeholder="Tell me about the role or project..."
              />
              <div className="mt-1 flex items-center justify-between gap-2">
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className="text-xs text-[var(--accent)]">
                    {errors.message}
                  </p>
                ) : (
                  <span />
                )}
                <span className="font-mono text-[11px] text-ink-soft">
                  {message.length}/2000
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-copper inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-7 text-sm font-semibold text-accent-ink disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {gmailComposeHref && (
                <a
                  href={gmailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center rounded-full border border-[var(--control-border)] px-5 text-sm font-medium text-ink-primary transition-colors hover:border-[var(--accent)]"
                >
                  Email Directly
                </a>
              )}
            </div>

            {feedback && (
              <p
                role={status === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={`mt-4 rounded-xl border p-3.5 text-sm ${
                  status === 'success'
                    ? 'border-[var(--status-live)] bg-[var(--glass-surface)] text-ink-primary'
                    : 'border-[var(--accent)] bg-[var(--glass-surface)] text-ink-primary'
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
