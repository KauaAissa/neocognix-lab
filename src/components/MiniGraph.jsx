import { useEffect, useRef } from 'react'

export default function MiniGraph({ color = '#00f5ff', height = 38 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let t = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight

      if (w === 0 || h === 0) {
        animId = requestAnimationFrame(draw)
        return
      }

      ctx.clearRect(0, 0, w, h)

      // Faint horizontal grid lines
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.05)'
      ctx.lineWidth = 0.5
      for (let gy = h * 0.25; gy < h; gy += h * 0.25) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(w, gy)
        ctx.stroke()
      }

      // Gradient fill below waveform
      const grad = ctx.createLinearGradient(0, 0, 0, h)
      grad.addColorStop(0, color + '28')
      grad.addColorStop(1, color + '00')

      // Build waveform points
      const pts = []
      for (let x = 0; x <= w; x++) {
        const nx = x / w
        const y =
          h / 2 +
          Math.sin(nx * 6.5 + t) * (h * 0.27) +
          Math.sin(nx * 14 + t * 1.8) * (h * 0.1) +
          Math.sin(nx * 3 + t * 0.6) * (h * 0.07)
        pts.push([x, y])
      }

      // Fill area
      ctx.beginPath()
      pts.forEach(([x, y], i) => {
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.lineTo(w, h)
      ctx.lineTo(0, h)
      ctx.closePath()
      ctx.fillStyle = grad
      ctx.fill()

      // Primary wave line
      ctx.beginPath()
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5
      ctx.shadowBlur = 8
      ctx.shadowColor = color
      pts.forEach(([x, y], i) => {
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.stroke()
      ctx.shadowBlur = 0

      t += 0.022
      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => cancelAnimationFrame(animId)
  }, [color])

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: `${height}px`,
        display: 'block',
      }}
    />
  )
}
