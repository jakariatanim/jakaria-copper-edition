import { profile } from '../content'

interface PrivacyPageProps {
  onNavigate: (path: string) => void
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
      <a
        href="/"
        onClick={(event) => {
          event.preventDefault()
          onNavigate('/')
        }}
        className="inline-flex min-h-11 items-center rounded-lg border border-[var(--control-border)] px-4 text-sm font-medium text-ink-primary hover:bg-[var(--glass-surface-hover)]"
      >
        ← Back to Home
      </a>

      <article className="glass-surface mt-6 rounded-2xl p-6 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
          Privacy Policy
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-ink-primary sm:text-4xl">
          How Contact Data Is Handled
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          This portfolio is a static website. It does not run user accounts, cookies, or
          third-party advertising trackers. Data is only sent when you submit the contact form.
        </p>

        <div className="mt-8 space-y-6">
          <section>
            <h2 className="font-heading text-xl font-semibold text-ink-primary">
              1. Form Processor
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Contact form submissions are processed by{' '}
              <a
                href="https://web3forms.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--accent)] underline-offset-4 text-ink-primary"
              >
                Web3Forms
              </a>{' '}
              via <code className="font-mono text-xs">https://api.web3forms.com/submit</code> and
              forwarded to the portfolio owner&apos;s email inbox.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-ink-primary">
              2. Data Stored
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              When you submit the form, the following fields are transmitted: your name, email
              address, inquiry type, and message. Because notification emails include the sender&apos;s
              IP address, your{' '}
              <span className="font-medium text-ink-primary">visitor IP address</span> is included
              in the notification email sent to the portfolio owner. As a form processor, Web3Forms
              may also log technical metadata such as browser user agent, submission timestamp, and
              referrer URL. Copies of received messages are also kept in the owner&apos;s email
              inbox.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-ink-primary">
              3. Retention Period
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Submission retention in Web3Forms is configured to match this policy:{' '}
              <span className="font-medium text-ink-primary">
                {profile.privacyRetentionPeriod}
              </span>
              . Email inbox copies are kept only as long as needed to respond and follow up on your
              inquiry.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-ink-primary">
              4. Deletion Requests
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              To request access to or deletion of a message you sent, please email{' '}
              <span className="font-medium text-ink-primary">{profile.email}</span> with the email
              address and approximate date of your submission.
            </p>
          </section>
        </div>
      </article>
    </main>
  )
}
