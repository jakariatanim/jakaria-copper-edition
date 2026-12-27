export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="bg-layer bg-gradient-layer" aria-hidden="true" />
      <div className="bg-layer bg-dots-layer" aria-hidden="true" />
      <div className="bg-layer bg-noise-layer" aria-hidden="true" />

      <main className="relative z-10 mx-auto max-w-4xl px-6 py-16">
        <div className="glass-surface rounded-2xl p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
            [PLACEHOLDER: Graphite Copper Tokens · P0.2]
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-ink-primary sm:text-5xl">
            [PLACEHOLDER: Full Name]
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Self-hosted Space Grotesk, Inter, and JetBrains Mono loaded over the slate gradient,
            32px dot matrix, and tiled noise layers.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-accent-ink">
              Accent CTA Token
            </span>
            <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--control-border)] px-4 font-mono text-xs text-ink-soft">
              <span
                className="h-2 w-2 rounded-full bg-status-live"
                aria-hidden="true"
              />
              Status Token
            </span>
          </div>
        </div>
      </main>
    </div>
  )
}
