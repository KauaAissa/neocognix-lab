import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -999, y: -999 })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMouseMove)

    const PARTICLE_COUNT = 80
    const MAX_DISTANCE = 145
    const REPEL_RADIUS = 110
    const REPEL_STRENGTH = 1.8
    const GRID_SIZE = 70

    const COLORS = ['0, 245, 255', '191, 0, 255', '0, 255, 136']

    class Particle {
      constructor() {
        this.reset(true)
      }

      reset(random = false) {
        this.x = Math.random() * canvas.width
        this.y = random
          ? Math.random() * canvas.height
          : Math.random() < 0.5 ? -5 : canvas.height + 5
        this.baseVx = (Math.random() - 0.5) * 0.42
        this.baseVy = (Math.random() - 0.5) * 0.42
        this.vx = this.baseVx
        this.vy = this.baseVy
        this.radius = Math.random() * 1.8 + 0.4
        this.opacity = Math.random() * 0.45 + 0.1
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)]
      }

      update() {
        // Mouse repulsion
        const mx = mouseRef.current.x
        const my = mouseRef.current.y
        const dx = this.x - mx
        const dy = this.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < REPEL_RADIUS && dist > 0) {
          const force = (REPEL_RADIUS - dist) / REPEL_RADIUS
          this.x += (dx / dist) * force * REPEL_STRENGTH
          this.y += (dy / dist) * force * REPEL_STRENGTH
        }

        this.x += this.vx
        this.y += this.vy

        if (this.x < -10 || this.x > canvas.width + 10) this.vx *= -1
        if (this.y < -10 || this.y > canvas.height + 10) this.vy *= -1
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`
        ctx.fill()
      }
    }

    const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle())

    function drawGrid() {
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.028)'
      ctx.lineWidth = 0.5
      for (let x = 0; x < canvas.width; x += GRID_SIZE) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += GRID_SIZE) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }
    }

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < MAX_DISTANCE) {
            const alpha = (1 - dist / MAX_DISTANCE) * 0.14
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0, 245, 255, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawGrid()
      particles.forEach((p) => {
        p.update()
        p.draw()
      })
      drawConnections()
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-canvas" />
}
