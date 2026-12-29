import { useEffect, useRef, type RefObject } from 'react'
import { isProgrammaticNavigation } from '../lib/scroll'

interface UseStickyStepWheelOptions {
  trackRef: RefObject<HTMLDivElement | null>
  totalSteps: number
  currentStep: number
  onStepChange: (nextStep: number) => void
  disabled?: boolean
  cooldownMs?: number
}

/**
 * Intercepts mouse-wheel / trackpad bursts while a sticky scroll track is pinned
 * so fast flicks advance strictly one step at a time without hijacking navbar
 * jumps, pre-pin normal scrolling, or trackpad micro-movements.
 */
export function useStickyStepWheel({
  trackRef,
  totalSteps,
  currentStep,
  onStepChange,
  disabled = false,
  cooldownMs = 540,
}: UseStickyStepWheelOptions) {
  const currentStepRef = useRef(currentStep)
  const lockUntilRef = useRef(0)
  const accumDeltaRef = useRef(0)
  const lastWheelAtRef = useRef(0)

  currentStepRef.current = currentStep

  useEffect(() => {
    if (disabled) return

    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth < 1024) return
      // Never intercept during a navbar / CTA programmatic jump (e.g., Hero -> Contact)
      if (isProgrammaticNavigation()) {
        accumDeltaRef.current = 0
        return
      }

      const el = trackRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const isPinned = rect.top <= 2 && rect.bottom >= window.innerHeight - 2
      if (!isPinned) {
        accumDeltaRef.current = 0
        return
      }

      const now = performance.now()
      // Reset trackpad accumulator after a pause
      if (now - lastWheelAtRef.current > 180) {
        accumDeltaRef.current = 0
      }
      lastWheelAtRef.current = now

      const delta = event.deltaY
      if (Math.abs(delta) < 1) return

      const dir = delta > 0 ? 1 : -1
      const step = currentStepRef.current
      const next = step + dir

      // Release scroll cleanly to adjacent sections at the boundaries
      if (next < 0 || next >= totalSteps) {
        accumDeltaRef.current = 0
        return
      }

      // Stop Lenis / browser momentum from skipping intermediate steps
      event.preventDefault()
      event.stopPropagation()

      if (now < lockUntilRef.current) {
        accumDeltaRef.current = 0
        return
      }

      accumDeltaRef.current += delta
      // Ignore tiny accidental trackpad tremors while snapping real wheel ticks immediately
      if (Math.abs(accumDeltaRef.current) < 20) return

      accumDeltaRef.current = 0
      lockUntilRef.current = now + cooldownMs
      currentStepRef.current = next
      onStepChange(next)
    }

    // Capture phase runs before Lenis so wheel events cannot fling past steps
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true })
    return () => {
      window.removeEventListener('wheel', handleWheel, { capture: true })
    }
  }, [trackRef, totalSteps, onStepChange, disabled, cooldownMs])
}
