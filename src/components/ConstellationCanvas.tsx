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

      const count = isSmallScreen ? 18 : 44
      particles = Array.from({ length: count }, (_, idx) => {
        const isHub = idx % 7 === 0
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isHub ? 0.24 : 0.34),
          vy: (Math.random() - 0.5) * (isHub ? 0.24 : 0.34),
          radius: isHub ? 1.8 : 1.1,
          isHub,
          pulsePhase: Math.random() * Math.PI * 2,
        }
      })
      pulses = []
    }

    const spawnPulse = (from: number, to: number) => {
      if (pulses.length > 10) return
      pulses.push({
        from,
        to,
        progress: 0,
        speed: 0.014 + Math.random() * 0.014,
      })
    }

    const drawFrame = (advance: boolean) => {
      frame += 1
      ctx.clearRect(0, 0, width, height)

      // Smooth cursor / touch spotlight aura on obsidian canvas
      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.12
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.12

        const aura = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          280,
        )
        aura.addColorStop(0, 'rgba(59, 130, 246, 0.065)')
        aura.addColorStop(0.5, 'rgba(6, 182, 212, 0.02)')
        aura.addColorStop(1, 'rgba(59, 130, 246, 0)')
        ctx.fillStyle = aura
        ctx.fillRect(0, 0, width, height)
      }

      const maxDist = isSmallScreen ? 115 : 160
      const pointerDist = 210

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
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < maxDist) {
            const strength = 1 - dist / maxDist
            const hubEdge = p.isHub || q.isHub
            const alpha = hubEdge ? strength * 0.18 : strength * 0.085
            ctx.strokeStyle = hubEdge
              ? `rgba(77, 211, 232, ${alpha.toFixed(3)})`
              : `rgba(226, 232, 240, ${alpha.toFixed(3)})`
            ctx.lineWidth = hubEdge ? 0.8 : 0.55
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()

            if (advance && hubEdge && frame % 44 === 0 && Math.random() < 0.08) {
              spawnPulse(i, j)
            }
          }
        }

        if (pointer.active) {
          const dist = Math.hypot(p.x - pointer.smoothX, p.y - pointer.smoothY)
          if (dist < pointerDist) {
            const strength = 1 - dist / pointerDist
            ctx.strokeStyle = `rgba(96, 165, 250, ${(strength * 0.34).toFixed(3)})`
            ctx.lineWidth = 0.85 + strength * 0.4
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pointer.smoothX, pointer.smoothY)
            ctx.stroke()
          }
        }
      }

      if (advance) {
        pulses = pulses.filter((pulse) => {
          pulse.progress += pulse.speed
          if (pulse.progress >= 1) return false
          const a = particles[pulse.from]
          const b = particles[pulse.to]
          if (!a || !b) return false
          const x = a.x + (b.x - a.x) * pulse.progress
          const y = a.y + (b.y - a.y) * pulse.progress
          const glow = ctx.createRadialGradient(x, y, 0, x, y, 4.5)
          glow.addColorStop(0, 'rgba(224, 242, 254, 0.9)')
          glow.addColorStop(0.5, 'rgba(6, 182, 212, 0.35)')
          glow.addColorStop(1, 'rgba(6, 182, 212, 0)')
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(x, y, 4.5, 0, Math.PI * 2)
          ctx.fill()
          return true
        })
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (p.isHub) {
          const ring = 0.5 + 0.5 * Math.sin(frame * 0.025 + p.pulsePhase)
          const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 5 + ring * 2.5)
          halo.addColorStop(0, 'rgba(96, 165, 250, 0.22)')
          halo.addColorStop(1, 'rgba(96, 165, 250, 0)')
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(p.x, p.y, 5 + ring * 2.5, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = 'rgba(186, 218, 255, 0.65)'
        } else {
          ctx.fillStyle = 'rgba(226, 234, 244, 0.24)'
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    resize()
    drawFrame(false)

    if (paused || prefersReduced) {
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
    window.addEventListener('pointerdown', handleMove, { passive: true })
    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerleave', handleLeave)
    document.addEventListener('visibilitychange', handleVisibility)
    loop()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', handleMove)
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
