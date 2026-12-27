import { useState } from 'react'
import { profile } from '../content'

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

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
  const emailReady = !isPlaceholder(profile.email)
  const mailtoHref = emailReady ? `mailto:${profile.email}` : undefined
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
      // Honeypot triggered: silently ignore without calling the API
      setStatus('success')
      setFeedback('Message received.')
      return
    }

    if (!web3FormsKey) {
      setStatus('error')
      setFeedback(
        'Form submission is not configured yet (VITE_WEB3FORMS_KEY is missing). Your message has been kept below—please use the email fallback.',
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
        message?: string
      } | null

      if (!response.ok || !data?.success) {
        setStatus('error')
        setFeedback(
          'Could not send your message right now. Your text has been preserved—please try again or use the email link.',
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
        'Network error while sending. Your text has been preserved—please retry or use the email fallback.',
      )
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
        08 · Contact
      </p>
      <h2
        id="contact-heading"
        className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
      >
        Get in Touch
      </h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Direct links */}
        <div className="glass-surface flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
          <div>
            <h3 className="font-heading text-lg font-semibold text-ink-primary">
              Direct Channels
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Reach out for full-stack roles, web applications, automation, or tracking work.
            </p>

            <div className="mt-5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-surface)] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                Email
              </p>
              <p className="mt-1 break-all text-sm font-medium text-ink-primary">
                {profile.email}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={!emailReady}
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 text-xs font-medium text-ink-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {emailCopied ? 'Copied!' : 'Copy Email'}
                </button>
                {gmailComposeHref ? (
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 text-xs font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
                  >
                    Open in Gmail
                  </a>
                ) : null}
                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-11 items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs font-medium text-ink-muted hover:bg-[var(--glass-surface-hover)] hover:text-ink-primary"
                  >
                    Email App
                  </a>
                ) : (
                  <span className="inline-flex min-h-11 items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs text-ink-soft">
                    mailto: (TBD)
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: 'GitHub', url: profile.links.github },
                { label: 'LinkedIn', url: profile.links.linkedin },
                { label: 'WhatsApp', url: profile.links.whatsapp },
              ].map((item) =>
                isPlaceholder(item.url) ? (
                  <span
                    key={item.label}
                    className="inline-flex min-h-11 items-center rounded-lg border border-[var(--glass-border)] px-3 text-xs text-ink-soft"
                  >
                    {item.label} (TBD)
                  </span>
                ) : (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-3 text-xs font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
                  >
                    {item.label}
                  </a>
                ),
              )}
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-ink-soft">
            Submissions are processed via Web3Forms. Read the{' '}
            <a
              href="/privacy"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('/privacy')
              }}
              className="underline decoration-[var(--accent)] underline-offset-4 text-ink-primary"
            >
              Privacy Policy
            </a>{' '}
            for details on stored data, retention, and deletion requests.
          </p>
        </div>

        {/* Web3Forms Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-surface rounded-2xl p-6 lg:col-span-7"
        >
          {/* Honeypot field for spam protection */}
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
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-ink-primary"
              >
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
                className="mt-1.5 min-h-11 w-full rounded-lg border border-[var(--control-border)] bg-[var(--glass-surface)] px-3 text-sm text-ink-primary placeholder:text-ink-soft"
                placeholder="Your name"
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-ink-primary">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-ink-primary"
              >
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
                className="mt-1.5 min-h-11 w-full rounded-lg border border-[var(--control-border)] bg-[var(--glass-surface)] px-3 text-sm text-ink-primary placeholder:text-ink-soft"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-ink-primary">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-inquiry"
              className="block text-sm font-medium text-ink-primary"
            >
              Inquiry Type
            </label>
            <select
              id="contact-inquiry"
              name="inquiry_type"
              value={inquiryType}
              onChange={(event) => setInquiryType(event.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-[var(--control-border)] bg-[var(--surface-select)] px-3 text-sm text-ink-primary"
            >
              {INQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-ink-primary"
            >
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
              className="mt-1.5 w-full rounded-lg border border-[var(--control-border)] bg-[var(--glass-surface)] p-3 text-sm text-ink-primary placeholder:text-ink-soft"
              placeholder="Tell me about the role or project..."
            />
            <div className="mt-1 flex items-center justify-between gap-2">
              {errors.message ? (
                <p id="contact-message-error" role="alert" className="text-xs text-ink-primary">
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

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {gmailComposeHref && (
              <a
                href={gmailComposeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-xs text-ink-muted underline decoration-[var(--accent)] underline-offset-4 hover:text-ink-primary"
              >
                Or email via Gmail
              </a>
            )}
            {mailtoHref && (
              <a
                href={mailtoHref}
                className="inline-flex min-h-11 items-center text-xs text-ink-soft underline decoration-[var(--glass-border)] underline-offset-4 hover:text-ink-primary"
              >
                Email App
              </a>
            )}
          </div>

          {feedback && (
            <p
              role={status === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              className={`mt-4 rounded-lg border p-3 text-sm ${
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
    </section>
  )
}
