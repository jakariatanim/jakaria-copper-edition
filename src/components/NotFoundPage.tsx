interface NotFoundPageProps {
  onNavigate: (path: string) => void
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <main id="main-content" className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-16 sm:px-6">
      <div className="glass-surface w-full rounded-2xl p-8 text-center sm:p-12">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-ink-primary sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
          The page you are looking for does not exist or may have been moved.
        </p>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('/')
          }}
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-accent-ink hover:opacity-90"
        >
          Back to Home
        </a>
      </div>
    </main>
  )
}
