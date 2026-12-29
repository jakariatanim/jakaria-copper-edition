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
 * jumps, pre-pin normal scrolling, or bouncing between boundary steps.
 */
export function useStickyStepWheel({
  trackRef,
  totalSteps,
  currentStep,
  onStepChange,
  disabled = false,
  cooldownMs = 620,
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
      // Never intercept while a modal/drawer/dialog or inner scroll container is active
      if (
        document.body.style.overflow === 'hidden' ||
        (event.target instanceof Element &&
          (event.target.closest('[role="dialog"]') || event.target.closest('[data-lenis-prevent]')))
      ) {
        accumDeltaRef.current = 0
        return
      }
      // Never intercept during a navbar / CTA programmatic jump (e.g., Hero -> Contact)
      if (isProgrammaticNavigation()) {
        accumDeltaRef.current = 0
        return
      }

      const el = trackRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const isPinned = rect.top <= 4 && rect.bottom >= window.innerHeight - 4
      if (!isPinned) {
        accumDeltaRef.current = 0
        return
      }

      const now = performance.now()
      // Reset trackpad accumulator after a pause
      if (now - lastWheelAtRef.current > 200) {
        accumDeltaRef.current = 0
      }
      lastWheelAtRef.current = now

      const delta = event.deltaY
      if (Math.abs(delta) < 1) return

      // Keep absorbing leftover momentum while a step transition is still settling
      // (prevents 3 -> 4 flicks from bleeding into the next section or bouncing back to 3).
      if (now < lockUntilRef.current) {
        event.preventDefault()
        event.stopPropagation()
        accumDeltaRef.current = 0
        return
      }

      const dir = delta > 0 ? 1 : -1
      const step = currentStepRef.current
      const next = step + dir

      // Release scroll cleanly to adjacent sections at the boundaries once settled
      if (next < 0 || next >= totalSteps) {
        accumDeltaRef.current = 0
        return
      }

      // Stop Lenis / browser momentum from skipping intermediate steps
      event.preventDefault()
      event.stopPropagation()

      accumDeltaRef.current += delta
      // Ignore tiny accidental trackpad tremors while snapping real wheel ticks immediately
      if (Math.abs(accumDeltaRef.current) < 22) return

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
