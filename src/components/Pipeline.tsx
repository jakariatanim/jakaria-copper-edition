import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface PipelineNode {
  id: string
  title: string
  subtitle: string
  detail: string
  tag: string
}

type ScenarioKey = 'Purchase' | 'Lead' | 'Webhook Sync'

const SCENARIOS: Record<ScenarioKey, { eventName: string; target: string; amount?: number }> = {
  Purchase: { eventName: 'Purchase', target: 'Order DB · WhatsApp Receipt · CAPI', amount: 1450 },
  Lead: { eventName: 'Lead', target: 'CRM · Google Sheets · WhatsApp Alert' },
  'Webhook Sync': { eventName: 'InventorySync', target: 'n8n Worker · Stock Cache · Audit Log' },
}

const nodes: Record<string, PipelineNode> = {
  browser: {
    id: 'browser',
    title: 'Browser (form / checkout)',
    subtitle: 'User action + consent check',
    detail:
      'Captures the user action with validation, generates a shared event_id, and sends the request to the backend while triggering the browser Meta Pixel only when consent allows.',
    tag: 'Client',
  },
  backend: {
    id: 'backend',
    title: 'Backend API (validate, save)',
    subtitle: 'Source of truth & fan-out',
    detail:
      'Validates input on the server, persists the record, and fans out independently to the automation webhook and Meta Conversions API. Automation and tracking do not depend on each other.',
    tag: 'Server',
  },
  n8n: {
    id: 'n8n',
    title: 'n8n webhook',
    subtitle: 'CRM · Sheets · WhatsApp',
    detail:
      'Receives the server-verified event payload and triggers decoupled business workflows such as CRM updates, spreadsheet logging, and messaging alerts.',
    tag: 'Automation',
  },
  capi: {
    id: 'capi',
    title: 'Meta Conversions API',
    subtitle: 'Server-side (same event_id)',
    detail:
      'Sends the matching conversion event server-side using the exact same event_id and event name so Meta deduplicates it with the browser Pixel. Access tokens stay strictly on the server.',
    tag: 'Tracking',
  },
  pixel: {
    id: 'pixel',
    title: 'Meta Pixel',
    subtitle: 'Browser-side (event_id)',
    detail:
      'Fires in the browser with the shared event_id when user consent is granted, pairing directly with the server-side Conversions API event.',
    tag: 'Tracking',
  },
  meta: {
    id: 'meta',
    title: 'Meta Events Manager',
    subtitle: 'Deduplicated conversion event',
    detail:
      'Receives both browser Pixel and server CAPI events with the same event_id and merges them into one accurate conversion event.',
    tag: 'Destination',
  },
}

const SIMULATION_SEQUENCE = ['browser', 'pixel', 'backend', 'n8n', 'capi', 'meta'] as const

function buildDemoPayload(scenario: ScenarioKey, eventId: string, timestamp: string) {
  const cfg = SCENARIOS[scenario]
  return JSON.stringify(
    {
      simulation: true,
      scenario,
      event_name: cfg.eventName,
      event_id: eventId,
      event_time: timestamp,
      ...(cfg.amount ? { currency: 'BDT', value: cfg.amount } : {}),
      consent_granted: true,
      source: {
        browser_pixel: { sent: true, event_id: eventId },
        backend_fanout: {
          n8n_webhook: { status: 'queued (demo)', target: cfg.target },
          meta_capi: { sent: true, event_id: eventId, token_location: 'server_only' },
        },
      },
      deduplication_result: `Merged into 1 unique ${cfg.eventName} event`,
    },
    null,
    2,
  )
}

function NodeButton({
  node,
  selected,
  pulsing,
  onSelect,
}: {
  node: PipelineNode
  selected: boolean
  pulsing: boolean
  onSelect: (id: string) => void
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(node.id)}
      aria-pressed={selected}
      className={`glass-surface min-h-[82px] w-full rounded-xl p-4 text-left transition-all ${
        pulsing
          ? 'border-[var(--accent)] bg-[var(--glass-surface-hover)] shadow-[0_0_26px_rgba(240,168,75,0.28)] ring-2 ring-[var(--accent)]'
          : selected
            ? 'border-[var(--accent)] bg-[var(--glass-surface-hover)]'
            : 'border-[var(--control-border)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
          {node.tag}
        </span>
        {(selected || pulsing) && (
          <span
            className={`h-2.5 w-2.5 rounded-full bg-accent ${pulsing ? 'animate-ping' : ''}`}
            aria-hidden="true"
          />
        )}
      </div>
      <p className="mt-1 font-heading text-sm font-semibold text-ink-primary sm:text-base">
        {node.title}
      </p>
      <p className="mt-0.5 text-xs text-ink-muted">{node.subtitle}</p>
    </motion.button>
  )
}

function AnimatedConnector({ active, variant }: { active: boolean; variant: 'single' | 'fanout' }) {
  const strokeColor = active ? '#f0a84b' : 'rgba(247, 246, 242, 0.32)'
  if (variant === 'single') {
    return (
      <svg className="hidden h-12 w-full lg:block" viewBox="0 0 80 48" fill="none" aria-hidden="true">
        <path
          d="M4 24 H70"
          stroke={strokeColor}
          strokeWidth={active ? 2.4 : 1.5}
          className={active ? 'pipeline-flow-line' : undefined}
        />
        <path d="M64 17 L74 24 L64 31" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg className="hidden h-44 w-full lg:block" viewBox="0 0 80 176" fill="none" aria-hidden="true">
      <path
        d="M4 88 C34 88, 36 32, 72 32"
        stroke={strokeColor}
        strokeWidth={active ? 2.4 : 1.5}
        className={active ? 'pipeline-flow-line' : undefined}
      />
      <path
        d="M4 88 C34 88, 36 144, 72 144"
        stroke={strokeColor}
        strokeWidth={active ? 2.4 : 1.5}
        className={active ? 'pipeline-flow-line' : undefined}
      />
      <path d="M65 26 L74 32 L65 38" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M65 138 L74 144 L65 150" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Pipeline() {
  const [selectedId, setSelectedId] = useState<string>('backend')
  const [scenario, setScenario] = useState<ScenarioKey>('Purchase')
  const [activeStep, setActiveStep] = useState<number>(-1)
  const [isSimulating, setIsSimulating] = useState(false)
  const [demoPayload, setDemoPayload] = useState<string>('')
  const timersRef = useRef<number[]>([])
  const shouldReduceMotion = useReducedMotion()

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  const runSimulation = (nextScenario: ScenarioKey = scenario) => {
    clearTimers()
    const randomSuffix = Math.random().toString(36).slice(2, 8)
    const eventId = `demo_evt_${randomSuffix}`
    const timestamp = new Date().toISOString()

    setDemoPayload(buildDemoPayload(nextScenario, eventId, timestamp))

    if (shouldReduceMotion) {
      setSelectedId('meta')
      setActiveStep(SIMULATION_SEQUENCE.length - 1)
      setIsSimulating(false)
      return
    }

    setIsSimulating(true)
    setActiveStep(0)
    setSelectedId(SIMULATION_SEQUENCE[0])

    SIMULATION_SEQUENCE.forEach((nodeId, index) => {
      if (index === 0) return
      const timerId = window.setTimeout(() => {
        setActiveStep(index)
        setSelectedId(nodeId)
        if (index === SIMULATION_SEQUENCE.length - 1) {
          setIsSimulating(false)
        }
      }, index * 380)
      timersRef.current.push(timerId)
    })
  }

  const activeNode = nodes[selectedId]
  const pulsingId = activeStep >= 0 ? SIMULATION_SEQUENCE[activeStep] : ''

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
            02 · System Architecture (Interactive Demo)
          </p>
          <h2
            id="architecture-heading"
            className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
          >
            Branched Event Pipeline
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Simulation scenario"
            className="glass-surface inline-flex rounded-xl p-1"
          >
            {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => {
              const active = scenario === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setScenario(key)
                    if (demoPayload) runSimulation(key)
                  }}
                  className={`min-h-9 rounded-lg px-3 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-[var(--glass-surface-hover)] font-semibold text-[var(--accent)]'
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
            className="btn-copper inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-ink disabled:cursor-not-allowed disabled:opacity-75"
          >
            <span>{isSimulating ? 'Simulating Flow...' : 'Simulate Demo Event'}</span>
          </button>
        </div>
      </div>

      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
        The backend fans out independently so business automation and conversion tracking never
        block or depend on each other. Pick a scenario and click{' '}
        <span className="font-medium text-ink-primary">Simulate Demo Event</span> to watch the
        deduplicated <code className="text-[var(--accent)]">event_id</code> flow (zero network
        requests).
      </p>

      {/* Desktop branched layout / Mobile vertical layout */}
      <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:items-center">
        {/* Column 1: Browser */}
        <div className="lg:col-span-3">
          <NodeButton
            node={nodes.browser}
            selected={selectedId === 'browser'}
            pulsing={pulsingId === 'browser'}
            onSelect={setSelectedId}
          />
          <div className="mt-3 flex items-center gap-2 pl-3 font-mono text-xs text-ink-soft lg:pl-0">
            <span aria-hidden="true">↓</span>
            <span>Meta Pixel (event_id)</span>
          </div>
          <div className="mt-2">
            <NodeButton
              node={nodes.pixel}
              selected={selectedId === 'pixel'}
              pulsing={pulsingId === 'pixel'}
              onSelect={setSelectedId}
            />
          </div>
        </div>

        {/* Arrow indicator 1 */}
        <div className="flex justify-center font-mono text-sm text-ink-soft lg:col-span-1">
          <AnimatedConnector active={isSimulating || activeStep >= 2} variant="single" />
          <span className="lg:hidden" aria-hidden="true">↓</span>
        </div>

        {/* Column 2: Backend API */}
        <div className="lg:col-span-3">
          <NodeButton
            node={nodes.backend}
            selected={selectedId === 'backend'}
            pulsing={pulsingId === 'backend'}
            onSelect={setSelectedId}
          />
        </div>

        {/* Fan-out arrows */}
        <div className="flex justify-center font-mono text-sm text-ink-soft lg:col-span-1">
          <AnimatedConnector active={isSimulating || activeStep >= 3} variant="fanout" />
          <span className="lg:hidden" aria-hidden="true">↓</span>
        </div>

        {/* Column 3: Independent fan-out branches */}
        <div className="grid gap-3 lg:col-span-4">
          <NodeButton
            node={nodes.n8n}
            selected={selectedId === 'n8n'}
            pulsing={pulsingId === 'n8n'}
            onSelect={setSelectedId}
          />
          <NodeButton
            node={nodes.capi}
            selected={selectedId === 'capi'}
            pulsing={pulsingId === 'capi'}
            onSelect={setSelectedId}
          />
          <div className="flex items-center gap-2 pl-3 font-mono text-xs text-ink-soft">
            <span aria-hidden="true">↓</span>
            <span>Deduplicated by event_id + event name</span>
          </div>
          <NodeButton
            node={nodes.meta}
            selected={selectedId === 'meta'}
            pulsing={pulsingId === 'meta'}
            onSelect={setSelectedId}
          />
        </div>
      </div>

      {/* Selected node details panel */}
      <div
        role="region"
        aria-live="polite"
        aria-label="Selected pipeline node details"
        className="glass-surface mt-6 rounded-2xl p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-ink-primary">
            {activeNode.title}
          </h3>
          <span className="rounded border border-[var(--glass-border)] px-2.5 py-1 font-mono text-xs text-[var(--accent)]">
            {activeNode.tag}
          </span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
          {activeNode.detail}
        </p>

        {demoPayload && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <p className="font-mono text-xs text-ink-soft">
              Simulated Event Payload (fake data · frontend only · no network calls)
            </p>
            <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--glass-border)] bg-[var(--surface-drawer)] p-4 font-mono text-xs leading-relaxed text-ink-primary">
              {demoPayload}
            </pre>
          </motion.div>
        )}

        <p className="mt-3 font-mono text-xs text-ink-soft">
          Note: Tracking respects user consent. Access tokens remain strictly on the server.
          Frontend demo simulation only — zero network requests.
        </p>
      </div>
    </section>
  )
}
