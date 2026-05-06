import { motion, useMotionValue, useTransform, useSpring, animate } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useRef, useState, useEffect } from 'react'

const STATUS_CLASS = {
  'Em desenvolvimento': 'status-developing',
  'Em teste': 'status-testing',
  Estável: 'status-stable',
}

const STATUS_SYMBOL = {
  'Em desenvolvimento': '●',
  'Em teste': '◆',
  Estável: '■',
}

// Animated count-up number
function CountUp({ target, delay = 0, suffix = '%' }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      const controls = animate(0, target, {
        duration: 1.4,
        ease: 'easeOut',
        onUpdate: (v) => setDisplay(Math.round(v)),
      })
      return () => controls.stop()
    }, delay * 1000)
    return () => clearTimeout(timer)
  }, [target, delay])

  return (
    <span>
      {display}
      {suffix}
    </span>
  )
}

export default function TechnologyCard({ tech, index }) {
  const navigate = useNavigate()
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  // 3D tilt via motion values
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  })
  const glowOpacity = useSpring(0, { stiffness: 200, damping: 25 })

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    x.set(nx)
    y.set(ny)

    const px = ((e.clientX - rect.left) / rect.width) * 100
    const py = ((e.clientY - rect.top) / rect.height) * 100
    cardRef.current.style.setProperty('--mouse-x', `${px}%`)
    cardRef.current.style.setProperty('--mouse-y', `${py}%`)
  }

  const handleMouseEnter = () => {
    setHovered(true)
    glowOpacity.set(1)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    x.set(0)
    y.set(0)
    glowOpacity.set(0)
  }

  const progressGradient = `linear-gradient(90deg, ${tech.color}, ${tech.color}88)`

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 36, scale: 0.96 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 800,
      }}
      whileTap={{ scale: 0.97, transition: { duration: 0.12 } }}
    >
      <div
        ref={cardRef}
        className="tech-card"
        onClick={() => navigate(`/tech/${tech.id}`)}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Animated scan line */}
        <div className="card-scan-line" />

        {/* Corner brackets */}
        <div className="card-corner card-corner-tl" />
        <div className="card-corner card-corner-tr" />
        <div className="card-corner card-corner-bl" />
        <div className="card-corner card-corner-br" />

        {/* Header */}
        <div className="card-header">
          <motion.div
            className="card-icon"
            style={{
              background: `${tech.color}14`,
              borderColor: `${tech.color}35`,
              boxShadow: `0 0 18px ${tech.color}18`,
            }}
            animate={hovered ? { scale: 1.15, rotate: [0, -8, 8, 0] } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            {tech.icon}
          </motion.div>

          <div className="card-title-group">
            <div className="card-name">{tech.name}</div>
            <div className="card-category">{tech.category}</div>
          </div>

          <motion.div
            className={`card-status-badge ${STATUS_CLASS[tech.status]}`}
            animate={hovered ? { scale: 1.06 } : { scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {STATUS_SYMBOL[tech.status]} {tech.status}
          </motion.div>
        </div>

        {/* Short description */}
        <p className="card-description">{tech.shortDescription}</p>

        {/* Progress bar */}
        <div className="card-progress-section">
          <div className="progress-header">
            <span className="progress-label">Progresso</span>
            <span className="progress-value" style={{ color: tech.color }}>
              <CountUp target={tech.progress} delay={index * 0.1 + 0.35} />
            </span>
          </div>
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              style={{ background: progressGradient }}
              initial={{ width: 0 }}
              animate={{ width: `${tech.progress}%` }}
              transition={{
                duration: 1.4,
                delay: index * 0.1 + 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="card-footer">
          <span className="card-id">
            ID: {tech.id.toUpperCase().replace(/-/g, '_')}
          </span>
          <motion.span
            className="card-arrow"
            animate={hovered ? { x: 4, opacity: 1 } : { x: -4, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            ACESSAR →
          </motion.span>
        </div>
      </div>
    </motion.div>
  )
}
