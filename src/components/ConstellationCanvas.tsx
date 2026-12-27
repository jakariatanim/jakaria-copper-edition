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
  pulsePhase: number
}

interface SignalPulse {
  from: number
  to: number
  progress: number
  speed: number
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
    let frame = 0
    let particles: Particle[] = []
    let pulses: SignalPulse[] = []
    const pointer = {
      x: -1000,
      y: -1000,
      smoothX: -1000,
      smoothY: -1000,
      active: false,
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = isSmallScreen ? 24 : 58
      particles = Array.from({ length: count }, (_, idx) => {
        const isHub = idx % 5 === 0
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isHub ? 0.34 : 0.48),
          vy: (Math.random() - 0.5) * (isHub ? 0.34 : 0.48),
          radius: isHub ? 3.2 : 1.7 + Math.random() * 0.8,
          isHub,
          pulsePhase: Math.random() * Math.PI * 2,
        }
      })
      pulses = []
    }

    const spawnPulse = (from: number, to: number) => {
      if (pulses.length > 14) return
      pulses.push({
        from,
        to,
        progress: 0,
        speed: 0.012 + Math.random() * 0.016,
      })
    }

    const drawFrame = (advance: boolean) => {
      frame += 1
      ctx.clearRect(0, 0, width, height)

      // Smooth cursor spotlight glow
      if (pointer.active && !isSmallScreen) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.12
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.12

        const aura = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          360,
        )
        aura.addColorStop(0, 'rgba(240, 168, 75, 0.22)')
        aura.addColorStop(0.42, 'rgba(240, 168, 75, 0.08)')
        aura.addColorStop(1, 'rgba(240, 168, 75, 0)')
        ctx.fillStyle = aura
        ctx.fillRect(0, 0, width, height)
      }

      const maxDist = isSmallScreen ? 120 : 175
      const pointerDist = 230

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (advance) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        }

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist < maxDist) {
            const strength = 1 - dist / maxDist
            const hubEdge = p.isHub || q.isHub
            const alpha = hubEdge ? strength * 0.42 : strength * 0.22
            ctx.strokeStyle = hubEdge
              ? `rgba(240, 168, 75, ${alpha.toFixed(3)})`
              : `rgba(247, 246, 242, ${alpha.toFixed(3)})`
            ctx.lineWidth = hubEdge ? 1.15 : 0.75
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()

            if (advance && hubEdge && frame % 38 === 0 && Math.random() < 0.08) {
              spawnPulse(i, j)
            }
          }
        }

        // Connect node to mouse pointer with crisp copper beams
        if (pointer.active && !isSmallScreen) {
          const dx = p.x - pointer.smoothX
          const dy = p.y - pointer.smoothY
          const dist = Math.hypot(dx, dy)
          if (dist < pointerDist) {
            const strength = 1 - dist / pointerDist
            ctx.strokeStyle = `rgba(240, 168, 75, ${(strength * 0.68).toFixed(3)})`
            ctx.lineWidth = 1.2 + strength * 0.8
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pointer.smoothX, pointer.smoothY)
            ctx.stroke()
          }
        }
      }

      // Draw traveling copper data pulses
      if (advance) {
        pulses = pulses.filter((pulse) => {
          pulse.progress += pulse.speed
          if (pulse.progress >= 1) return false
          const a = particles[pulse.from]
          const b = particles[pulse.to]
          if (!a || !b) return false
          const x = a.x + (b.x - a.x) * pulse.progress
          const y = a.y + (b.y - a.y) * pulse.progress
          const glow = ctx.createRadialGradient(x, y, 0, x, y, 10)
          glow.addColorStop(0, 'rgba(255, 214, 150, 0.95)')
          glow.addColorStop(0.4, 'rgba(240, 168, 75, 0.55)')
          glow.addColorStop(1, 'rgba(240, 168, 75, 0)')
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(x, y, 10, 0, Math.PI * 2)
          ctx.fill()
          return true
        })
      }

      // Draw nodes on top with soft hub halos
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (p.isHub) {
          const ring = 0.5 + 0.5 * Math.sin(frame * 0.03 + p.pulsePhase)
          const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 12 + ring * 6)
          halo.addColorStop(0, 'rgba(240, 168, 75, 0.55)')
          halo.addColorStop(1, 'rgba(240, 168, 75, 0)')
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(p.x, p.y, 12 + ring * 6, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = 'rgba(255, 216, 156, 0.92)'
        } else {
          ctx.fillStyle = 'rgba(247, 246, 242, 0.58)'
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // Subtle center cursor node
      if (pointer.active && !isSmallScreen) {
        ctx.fillStyle = 'rgba(255, 216, 156, 0.9)'
        ctx.beginPath()
        ctx.arc(pointer.smoothX, pointer.smoothY, 3, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    resize()
    drawFrame(false)

    if (paused || prefersReduced || isSmallScreen) {
      return
    }

    const handleMove = (event: PointerEvent) => {
      if (!pointer.active) {
        pointer.smoothX = event.clientX
        pointer.smoothY = event.clientY
      }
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
