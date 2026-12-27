import { useEffect, useRef, useState } from 'react'

interface PipelineNode {
  id: string
  title: string
  subtitle: string
  detail: string
  tag: string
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

function buildDemoPayload(eventId: string, timestamp: string) {
  return JSON.stringify(
    {
      simulation: true,
      event_name: 'Lead',
      event_id: eventId,
      event_time: timestamp,
      consent_granted: true,
      source: {
        browser_pixel: { sent: true, event_id: eventId },
        backend_fanout: {
          n8n_webhook: { status: 'queued (demo)', target: 'CRM / Sheets / WhatsApp' },
          meta_capi: { sent: true, event_id: eventId, token_location: 'server_only' },
        },
      },
      deduplication_result: 'Merged into 1 unique Lead event',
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
    <button
      type="button"
      onClick={() => onSelect(node.id)}
      aria-pressed={selected}
      className={`glass-surface min-h-[76px] w-full rounded-xl p-4 text-left transition-all ${
        pulsing
          ? 'border-[var(--accent)] bg-[var(--glass-surface-hover)] ring-2 ring-[var(--accent)]'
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
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        )}
      </div>
      <p className="mt-1 font-heading text-sm font-semibold text-ink-primary sm:text-base">
        {node.title}
      </p>
      <p className="mt-0.5 text-xs text-ink-muted">{node.subtitle}</p>
    </button>
  )
}

export function Pipeline() {
  const [selectedId, setSelectedId] = useState<string>('backend')
  const [activeStep, setActiveStep] = useState<number>(-1)
  const [isSimulating, setIsSimulating] = useState(false)
  const [demoPayload, setDemoPayload] = useState<string>('')
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  const runSimulation = () => {
    clearTimers()
    const randomSuffix = Math.random().toString(36).slice(2, 8)
    const eventId = `demo_evt_${randomSuffix}`
    const timestamp = new Date().toISOString()

    setDemoPayload(buildDemoPayload(eventId, timestamp))

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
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
      }, index * 420)
      timersRef.current.push(timerId)
    })
  }

  const activeNode = nodes[selectedId]
  const pulsingId = activeStep >= 0 ? SIMULATION_SEQUENCE[activeStep] : ''

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
            02 · System Architecture (Frontend Demo Simulation)
          </p>
          <h2
            id="architecture-heading"
            className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
          >
            Branched Event Pipeline
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex min-h-11 items-center rounded-md border border-[var(--glass-border)] bg-[var(--glass-surface)] px-3 font-mono text-xs text-ink-soft">
            Shared key: event_id
          </span>
          <button
            type="button"
            onClick={runSimulation}
            disabled={isSimulating}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-75"
          >
            {isSimulating ? 'Simulating...' : 'Simulate Demo Event'}
          </button>
        </div>
      </div>

      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
        The backend fans out independently so business automation and conversion tracking never
        block or depend on each other. Click any node to inspect its role or run the frontend-only
        demo simulation (fake data, zero network requests).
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

        {/* Arrow indicator */}
        <div className="flex justify-center font-mono text-sm text-ink-soft lg:col-span-1" aria-hidden="true">
          <span className="hidden lg:inline">──►</span>
          <span className="lg:hidden">↓</span>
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
        <div className="flex justify-center font-mono text-sm text-ink-soft lg:col-span-1" aria-hidden="true">
          <span className="hidden lg:inline">├─►</span>
          <span className="lg:hidden">↓</span>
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
          <span className="rounded border border-[var(--glass-border)] px-2.5 py-1 font-mono text-xs text-ink-soft">
            {activeNode.tag}
          </span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
          {activeNode.detail}
        </p>

        {demoPayload && (
          <div className="mt-4">
            <p className="font-mono text-xs text-ink-soft">
              Simulated Event Payload (fake data · frontend only · no network calls)
            </p>
            <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--glass-border)] bg-[var(--surface-drawer)] p-4 font-mono text-xs leading-relaxed text-ink-primary">
              {demoPayload}
            </pre>
          </div>
        )}

        <p className="mt-3 font-mono text-xs text-ink-soft">
          Note: Tracking respects user consent. Access tokens remain strictly on the server.
          Frontend demo simulation only — zero network requests.
        </p>
      </div>
    </section>
  )
}
