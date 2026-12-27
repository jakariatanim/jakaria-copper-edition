import { skillCategories } from '../content'

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
        05 · Tech Stack
      </p>
      <h2
        id="stack-heading"
        className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
      >
        Core & Working With
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
        A skill is marked Core only when backed by a linked repository, live demo, or explainable
        project work. Everything else stays clearly labeled as Working With.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {skillCategories.map((group) => {
          const core = group.items.filter((i) => i.level === 'Core')
          const working = group.items.filter((i) => i.level === 'Working With')

          return (
            <div key={group.category} className="glass-surface rounded-2xl p-6">
              <h3 className="font-heading text-lg font-semibold text-ink-primary">
                {group.category}
              </h3>

              <div className="mt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Core
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {core.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-md border border-[var(--control-border)] bg-[var(--glass-surface-hover)] px-3 py-1 font-mono text-xs text-ink-primary"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>

              {working.length > 0 && (
                <div className="mt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                    Working With
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {working.map((item) => (
                      <li
                        key={item.name}
                        className="rounded-md border border-[var(--glass-border)] px-3 py-1 font-mono text-xs text-ink-muted"
                      >
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
