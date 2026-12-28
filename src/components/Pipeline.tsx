import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface PipelineStage {
  id: 'frontend' | 'backend' | 'database'
  step: string
  tag: string
  title: string
  subtitle: string
  detail: string
  checks: string[]
}

type ScenarioKey = 'Auth & Session' | 'Create Record' | 'Search & Filter'

interface ScenarioConfig {
  endpoint: string
  method: 'POST' | 'GET'
  latencyMs: number
  summary: string
  checks: {
    validation: string
    auth: string
    database: string
  }
}

const SCENARIOS: Record<ScenarioKey, ScenarioConfig> = {
  'Auth & Session': {
    endpoint: '/api/auth/session',
    method: 'POST',
    latencyMs: 34,
    summary: 'Credentials verified, HTTP-only session issued, user role loaded.',
    checks: {
      validation: 'Schema Valid',
      auth: 'Session Verified',
      database: 'User Role Loaded (34ms)',
    },
  },
  'Create Record': {
    endpoint: '/api/records',
    method: 'POST',
    latencyMs: 42,
    summary: 'Payload sanitized, RBAC permission checked, record persisted safely.',
    checks: {
      validation: 'Input Sanitized',
      auth: 'RBAC Allowed',
      database: 'Row Committed (42ms)',
    },
  },
  'Search & Filter': {
    endpoint: '/api/records?q=active',
    method: 'GET',
    latencyMs: 26,
    summary: 'Query parameters validated, indexed lookup executed, JSON cached.',
    checks: {
      validation: 'Query Clean',
      auth: 'Scope Checked',
      database: 'Indexed Hit (26ms)',
    },
  },
}

const STAGES: PipelineStage[] = [
  {
    id: 'frontend',
    step: '01',
    tag: 'Client',
    title: 'Frontend UI',
    subtitle: 'Input validation & JSON request',
    detail:
      'Validates user inputs in the browser, prevents malformed submissions, and dispatches a clean typed request to the API.',
    checks: ['Form schema check', 'Loading & error states', 'Typed JSON payload'],
  },
  {
    id: 'backend',
    step: '02',
    tag: 'Server',
    title: 'Backend API',
    subtitle: 'Auth, RBAC & sanitization',
    detail:
      'Verifies the user session, enforces role-based access control (RBAC), sanitizes every field, and runs core business logic.',
    checks: ['Session / token verify', 'Role permission guard', 'Input sanitization'],
  },
  {
    id: 'database',
    step: '03',
    tag: 'Storage',
    title: 'Database & Response',
    subtitle: 'Safe query & 200 OK JSON',
    detail:
      'Executes parameterized database queries so data stays protected, then returns a fast, predictable 200 OK JSON response.',
    checks: ['Parameterized SQL', 'Audit event_id log', '200 OK JSON reply'],
  },
]

function StageIcon({ id, active }: { id: PipelineStage['id']; active: boolean }) {
  const stroke = active ? 'var(--accent)' : 'currentColor'
  if (id === 'frontend') {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18M8 14l2 2-2 2M13 18h3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (id === 'backend') {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3 4 7v5c0 5 3.5 8.5 8 9.5 4.5-1 8-4.5 8-9.5V7l-8-4Z" strokeLinejoin="round" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
      <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  )
}

function TelemetryConduit({
  active,
  label,
  reducedMotion,
}: {
  active: boolean
  label: string
  reducedMotion: boolean | null
}) {
  return (
    <div className="flex flex-col items-center justify-center py-1 lg:py-0" aria-hidden="true">
      {/* Mobile vertical connector */}
      <div className="flex flex-col items-center lg:hidden">
        <div className="relative h-7 w-[2px] overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full w-full transition-opacity duration-300 ${
              active ? 'bg-[var(--accent)] opacity-100' : 'opacity-0'
            }`}
          />
        </div>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-soft">
          {label}
        </span>
      </div>

      {/* Desktop horizontal telemetry rail */}
      <div className="hidden w-full flex-col items-center gap-1.5 lg:flex">
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
          {label}
        </span>
        <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full w-full transition-all duration-300 ${
              active ? 'bg-[var(--accent)]/70' : 'bg-transparent'
            }`}
          />
          {active && !reducedMotion && (
            <motion.span
              initial={{ x: '-20%' }}
              animate={{ x: '120%' }}
              transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 h-2 w-6 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_rgba(240,168,75,0.9)]"
            />
          )}
        </div>
      </div>
    </div>
  )
}

export function Pipeline() {
  const [scenario, setScenario] = useState<ScenarioKey>('Auth & Session')
  const [selectedId, setSelectedId] = useState<PipelineStage['id']>('backend')
  const [activeStep, setActiveStep] = useState<number>(-1)
  const [isSimulating, setIsSimulating] = useState(false)
  const [lastEventId, setLastEventId] = useState('evt_demo_94f2a1')
  const timersRef = useRef<number[]>([])
  const shouldReduceMotion = useReducedMotion()

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
  }

  useEffect(() => clearTimers, [])

  const runSimulation = (targetScenario: ScenarioKey) => {
    clearTimers()
    setScenario(targetScenario)
    const generatedId = `evt_${Date.now().toString(36).slice(-6)}`
    setLastEventId(generatedId)

    if (shouldReduceMotion) {
      setActiveStep(2)
      setSelectedId('database')
      setIsSimulating(false)
      return
    }

    setIsSimulating(true)
    setActiveStep(0)
    setSelectedId('frontend')

    const stepIds: PipelineStage['id'][] = ['frontend', 'backend', 'database']
    stepIds.forEach((stageId, index) => {
      if (index === 0) return
      const t = window.setTimeout(() => {
        setActiveStep(index)
        setSelectedId(stageId)
      }, index * 520)
      timersRef.current.push(t)
    })

    const endTimer = window.setTimeout(() => {
      setIsSimulating(false)
    }, stepIds.length * 520 + 180)
    timersRef.current.push(endTimer)
  }

  const selectedStage = STAGES.find((s) => s.id === selectedId) ?? STAGES[1]
  const currentConfig = SCENARIOS[scenario]

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
            System Architecture · Interactive Demo
          </p>
          <h2
            id="architecture-heading"
            className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
          >
            Full-Stack Request Lifecycle
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Every request follows a clean, predictable path from browser validation to protected
            database queries. Pick a scenario and click{' '}
            <span className="font-medium text-ink-primary">Simulate Request</span> to inspect each
            stage (zero network requests).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Simulation scenario"
            className="glass-surface inline-flex flex-wrap rounded-full p-1"
          >
            {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => {
              const active = scenario === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => runSimulation(key)}
                  className={`min-h-9 rounded-full px-3.5 font-mono text-xs transition-all ${
                    active
                      ? 'bg-[var(--glass-surface-hover)] font-semibold text-[var(--accent)] shadow-sm'
                      : 'text-ink-soft hover:text-ink-primary'
                  }`}
                >
                  {key}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => runSimulation(scenario)}
            disabled={isSimulating}
            className="btn-copper btn-sheen group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink disabled:cursor-not-allowed disabled:opacity-75"
          >
            <span>{isSimulating ? 'Simulating...' : 'Simulate Request'}</span>
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* 3-Stage Telemetry Flow */}
      <div className="mt-10 grid items-stretch gap-3 lg:grid-cols-11 lg:gap-2">
        {STAGES.map((stage, index) => {
          const isSelected = selectedId === stage.id
          const isActive = activeStep === index
          const isPassed = activeStep > index

          return (
            <div key={stage.id} className="contents">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                onClick={() => setSelectedId(stage.id)}
                aria-pressed={isSelected}
                className={`glass-surface group relative flex min-w-0 flex-col justify-between rounded-2xl p-5 text-left transition-all lg:col-span-3 ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--glass-surface-hover)] shadow-[0_0_30px_rgba(240,168,75,0.22)] ring-1 ring-[var(--accent)]'
                    : isSelected
                      ? 'border-[var(--accent)]/70 bg-[var(--glass-surface-hover)]'
                      : 'hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isActive || isSelected
                          ? 'border-[var(--accent)]/50 bg-[var(--accent)]/10 text-[var(--accent)]'
                          : 'border-white/10 bg-white/[0.03] text-ink-muted'
                      }`}
                    >
                      <StageIcon id={stage.id} active={isActive || isSelected} />
                    </div>

                    <div className="flex items-center gap-2">
                      {(isActive || isPassed) && (
                        <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                      )}
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                        {stage.tag}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold text-ink-primary">
                    {stage.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-soft">{stage.subtitle}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                  {stage.checks.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.button>

              {index < STAGES.length - 1 && (
                <div className="flex items-center justify-center lg:col-span-1">
                  <TelemetryConduit
                    active={activeStep >= index + 1 || isSimulating}
                    label={index === 0 ? 'JSON' : 'SQL'}
                    reducedMotion={shouldReduceMotion}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Compact 2-Column Inspector & Live Verification Bar */}
      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        <div className="glass-surface relative min-w-0 overflow-hidden rounded-2xl p-5 lg:col-span-7">
          <div
            className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <div className="pl-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                Selected Stage · {selectedStage.tag}
              </span>
              <span className="font-mono text-xs text-ink-soft">
                {currentConfig.method} {currentConfig.endpoint}
              </span>
            </div>
            <h3 className="mt-1.5 font-heading text-lg font-semibold text-ink-primary">
              {selectedStage.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{selectedStage.detail}</p>
          </div>
        </div>

        <div className="glass-surface flex min-w-0 flex-col justify-between rounded-2xl p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-soft">
              Demo Telemetry
            </span>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
              200 OK · {currentConfig.latencyMs}ms
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-ink-primary">
              ✓ {currentConfig.checks.validation}
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-ink-primary">
              ✓ {currentConfig.checks.auth}
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-[var(--accent)]">
              ✓ {currentConfig.checks.database}
            </span>
          </div>

          <p className="mt-3 break-words font-mono text-[11px] leading-relaxed text-ink-soft">
            event_id: <span className="text-ink-muted">{lastEventId}</span> · {currentConfig.summary}
          </p>
        </div>
      </div>
    </section>
  )
}
