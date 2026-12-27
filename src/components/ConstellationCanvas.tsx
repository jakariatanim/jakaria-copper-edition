import { useEffect, useRef } from 'react'

interface ConstellationCanvasProps {
  paused: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  isHub: boolean
}

export function ConstellationCanvas({ paused }: ConstellationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isSmallScreen = window.innerWidth < 768

    let width = 0
    let height = 0
    let rafId = 0
    let particles: Particle[] = []
    const pointer = { x: -1000, y: -1000, active: false }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = isSmallScreen ? 18 : 34
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: idx % 7 === 0 ? 2.4 : 1.4,
        isHub: idx % 7 === 0,
      }))
    }

    const drawFrame = (advance: boolean) => {
      ctx.clearRect(0, 0, width, height)
      const maxDist = isSmallScreen ? 110 : 145

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (advance) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14
            ctx.strokeStyle =
              p.isHub || q.isHub
                ? `rgba(240, 168, 75, ${alpha.toFixed(3)})`
                : `rgba(247, 246, 242, ${(alpha * 0.7).toFixed(3)})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }

        if (pointer.active && !isSmallScreen) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist < 170) {
            const alpha = (1 - dist / 170) * 0.28
            ctx.strokeStyle = `rgba(240, 168, 75, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
          }
        }

        ctx.fillStyle = p.isHub ? 'rgba(240, 168, 75, 0.55)' : 'rgba(247, 246, 242, 0.3)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    resize()
    drawFrame(false)

    if (paused || prefersReduced || isSmallScreen) {
      return
    }

    const handleMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
    }

    const handleLeave = () => {
      pointer.active = false
    }

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId)
      } else {
        loop()
      }
    }

    const loop = () => {
      drawFrame(true)
      rafId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerleave', handleLeave)
    document.addEventListener('visibilitychange', handleVisibility)
    loop()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerleave', handleLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [paused])

  return (
    <canvas
      ref={canvasRef}
      className="bg-layer pointer-events-none"
      aria-hidden="true"
    />
  )
}
