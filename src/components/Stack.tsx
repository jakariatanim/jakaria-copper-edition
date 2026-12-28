import { useState } from 'react'
import { skillCategories } from '../content'

export function Stack() {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string
    level: string
    proofNote: string
  } | null>(null)

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
            05 · Tech Stack
          </p>
          <h2
            id="stack-heading"
            className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
          >
            Core &amp; Working With
          </h2>
        </div>
        <p className="font-mono text-xs text-ink-soft">
          Click any skill to inspect project proof
        </p>
      </div>

      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
        A skill is marked Core only when backed by a linked repository, live demo, or explainable
        project work. Everything else stays clearly labeled as Working With.
      </p>

      {selectedSkill && (
        <div
          role="status"
          aria-live="polite"
          className="glass-surface mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border-[var(--accent)]/60 px-4 py-3"
        >
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-mono font-semibold text-[var(--accent)]">
              {selectedSkill.name}
            </span>
            <span className="rounded border border-[var(--glass-border)] px-2 py-0.5 font-mono text-[11px] text-ink-soft">
              {selectedSkill.level}
            </span>
            <span className="text-ink-muted">— {selectedSkill.proofNote}</span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedSkill(null)}
            className="font-mono text-xs text-ink-soft hover:text-ink-primary"
          >
            Clear
          </button>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {skillCategories.map((group) => {
          const core = group.items.filter((i) => i.level === 'Core')
          const working = group.items.filter((i) => i.level === 'Working With')

          return (
            <div
              key={group.category}
              className="glass-surface rounded-2xl p-6 transition-colors hover:border-[var(--accent)]/50"
            >
              <h3 className="font-heading text-lg font-semibold text-ink-primary">
                {group.category}
              </h3>

              <div className="mt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Core
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {core.map((item) => {
                    const active = selectedSkill?.name === item.name
                    return (
                      <li key={item.name}>
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(item)}
                          className={`min-h-9 rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                            active
                              ? 'border-[var(--accent)] bg-accent font-semibold text-accent-ink'
                              : 'border-[var(--control-border)] bg-[var(--glass-surface-hover)] text-ink-primary hover:border-[var(--accent)]'
                          }`}
                        >
                          {item.name}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>

              {working.length > 0 && (
                <div className="mt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                    Working With
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {working.map((item) => {
                      const active = selectedSkill?.name === item.name
                      return (
                        <li key={item.name}>
                          <button
                            type="button"
                            onClick={() => setSelectedSkill(item)}
                            className={`min-h-9 rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                              active
                                ? 'border-[var(--accent)] bg-accent font-semibold text-accent-ink'
                                : 'border-[var(--glass-border)] text-ink-muted hover:border-[var(--accent)] hover:text-ink-primary'
                            }`}
                          >
                            {item.name}
                          </button>
                        </li>
                      )
                    })}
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
