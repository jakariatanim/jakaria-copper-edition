import { useState } from 'react'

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

function NodeButton({
  node,
  selected,
  onSelect,
}: {
  node: PipelineNode
  selected: boolean
  onSelect: (id: string) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(node.id)}
      aria-pressed={selected}
      className={`glass-surface min-h-[76px] w-full rounded-xl p-4 text-left transition-colors ${
        selected
          ? 'border-[var(--accent)] bg-[var(--glass-surface-hover)]'
          : 'border-[var(--control-border)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
          {node.tag}
        </span>
        {selected && (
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
  const activeNode = nodes[selectedId]

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
            02 · System Architecture (Static Preview)
          </p>
          <h2
            id="architecture-heading"
            className="mt-2 font-heading text-2xl font-bold text-ink-primary sm:text-4xl"
          >
            Branched Event Pipeline
          </h2>
        </div>
        <span className="inline-flex w-fit items-center rounded-md border border-[var(--glass-border)] bg-[var(--glass-surface)] px-3 py-1.5 font-mono text-xs text-ink-soft">
          Shared key: event_id
        </span>
      </div>

      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
        The backend fans out independently so business automation and conversion tracking never
        block or depend on each other. Select any node to inspect its role. Interactive simulation
        will be added in Phase 4.
      </p>

      {/* Desktop branched layout / Mobile vertical layout */}
      <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:items-center">
        {/* Column 1: Browser */}
        <div className="lg:col-span-3">
          <NodeButton
            node={nodes.browser}
            selected={selectedId === 'browser'}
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
            onSelect={setSelectedId}
          />
          <NodeButton
            node={nodes.capi}
            selected={selectedId === 'capi'}
            onSelect={setSelectedId}
          />
          <div className="flex items-center gap-2 pl-3 font-mono text-xs text-ink-soft">
            <span aria-hidden="true">↓</span>
            <span>Deduplicated by event_id + event name</span>
          </div>
          <NodeButton
            node={nodes.meta}
            selected={selectedId === 'meta'}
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
        <p className="mt-3 font-mono text-xs text-ink-soft">
          Note: Tracking respects user consent. Access tokens remain strictly on the server.
          Static diagram only — zero network requests.
        </p>
      </div>
    </section>
  )
}
