export interface LenisController {
  raf: (time: number) => void
  destroy: () => void
  stop: () => void
  start: () => void
  scrollTo: (
    target: HTMLElement | number,
    options?: {
      offset?: number
      duration?: number
      easing?: (t: number) => number
      force?: boolean
      immediate?: boolean
      onComplete?: () => void
    },
  ) => void
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

let lenisInstance: LenisController | null = null
let navLockedUntil = 0
let navClearTimer: number | null = null

export function setLenisInstance(instance: LenisController | null) {
  lenisInstance = instance
}

export function getLenisInstance() {
  return lenisInstance
}

export function pauseLenis() {
  lenisInstance?.stop()
}

export function resumeLenis() {
  lenisInstance?.start()
}

export function beginProgrammaticNavigation(durationMs = 1200) {
  navLockedUntil = performance.now() + durationMs
  if (navClearTimer !== null) window.clearTimeout(navClearTimer)
  navClearTimer = window.setTimeout(() => {
    navLockedUntil = 0
    navClearTimer = null
  }, durationMs)
}

export function endProgrammaticNavigation() {
  navLockedUntil = 0
  if (navClearTimer !== null) {
    window.clearTimeout(navClearTimer)
    navClearTimer = null
  }
  window.dispatchEvent(new CustomEvent('portfolio:scroll-settled'))
}

export function isProgrammaticNavigation() {
  return performance.now() < navLockedUntil
}

export function instantScrollTo(
  target: HTMLElement | number,
  options?: {
    offset?: number
    onComplete?: () => void
  },
) {
  const offset = options?.offset ?? 0
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset,
      immediate: true,
      force: true,
    })
  } else {
    const top =
      typeof target === 'number'
        ? Math.max(0, target + offset)
        : Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset)
    window.scrollTo({ top, behavior: 'auto' })
  }
  options?.onComplete?.()
}

export function smoothScrollTo(
  target: HTMLElement | number,
  options?: {
    offset?: number
    duration?: number
    reducedMotion?: boolean
    isNavigation?: boolean
    onComplete?: () => void
  },
) {
  const reduced =
    options?.reducedMotion ??
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const durationSec = options?.duration ?? 0.55
  const offset = options?.offset ?? 0
  const isNav = options?.isNavigation ?? false

  const finish = () => {
    if (isNav) endProgrammaticNavigation()
    options?.onComplete?.()
  }

  if (isNav) {
    beginProgrammaticNavigation(reduced ? 120 : Math.ceil(durationSec * 1000) + 180)
  }

  if (lenisInstance && !reduced) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: durationSec,
      easing: easeOutQuart,
      force: true,
      onComplete: finish,
    })
    return
  }

  const top =
    typeof target === 'number'
      ? Math.max(0, target + offset)
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset)

  window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  window.setTimeout(finish, reduced ? 0 : Math.min(480, Math.ceil(durationSec * 500)))
}
