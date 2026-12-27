import { processSteps } from '../content'

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
        06 · How I Work
      </p>
      <h2
        id="process-heading"
        className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
      >
        Process
      </h2>

      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((item) => (
          <li key={item.step} className="glass-surface rounded-2xl p-6">
            <span className="font-mono text-xs font-medium text-ink-soft">
              {item.step}
            </span>
            <h3 className="mt-2 font-heading text-lg font-semibold text-ink-primary">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
