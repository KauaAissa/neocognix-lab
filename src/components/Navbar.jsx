import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const ROTATING_STATUSES = [
  { text: 'SYSTEM ONLINE', color: '#00ff88' },
  { text: 'ANALYZING DATA', color: '#00f5ff' },
  { text: 'QUANTUM SYNC: OK', color: '#00f5ff' },
  { text: 'NEURAL LINK STABLE', color: '#00ff88' },
  { text: 'AI ENGINE: NOMINAL', color: '#ffd700' },
  { text: 'BIOSCAN: ACTIVE', color: '#00f5ff' },
]

export default function Navbar() {
  const location = useLocation()
  const [time, setTime] = useState(new Date())
  const [statusIdx, setStatusIdx] = useState(0)
  const [cpuVal, setCpuVal] = useState(47)

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setStatusIdx((i) => (i + 1) % ROTATING_STATUSES.length)
    }, 3500)
    return () => clearInterval(id)
  }, [])

  // Fake CPU fluctuation
  useEffect(() => {
    const id = setInterval(() => {
      setCpuVal(Math.floor(Math.random() * 30) + 38)
    }, 2200)
    return () => clearInterval(id)
  }, [])

  const timeStr = time.toTimeString().slice(0, 8)
  const current = ROTATING_STATUSES[statusIdx]

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <Link to="/" className="navbar-logo">
        <div className="logo-icon">⬡</div>
        <div>
          <div className="logo-text">NEOCOGNIX</div>
          <div className="logo-subtitle">Research Laboratory v4.2</div>
        </div>
      </Link>

      <div className="navbar-nav">
        <Link
          to="/"
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          [ Laboratório ]
        </Link>
      </div>

      <div className="navbar-status">
        {/* Resource indicators */}
        <div className="navbar-res-row">
          <span className="navbar-res-item">
            QCU <span className="navbar-res-val">{cpuVal}%</span>
          </span>
          <span className="navbar-res-item">
            MEM <span className="navbar-res-val">2.1TB</span>
          </span>
        </div>

        {/* Rotating status */}
        <div className="navbar-rotating-status">
          <div className="status-dot" style={{ background: current.color, boxShadow: `0 0 8px ${current.color}` }} />
          <AnimatePresence mode="wait">
            <motion.span
              key={statusIdx}
              className="navbar-rotating-text"
              style={{ color: current.color }}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.22 }}
            >
              {current.text}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Clock */}
        <div className="status-indicator" style={{ color: '#334e6a' }}>
          {timeStr} UTC
        </div>
      </div>
    </motion.nav>
  )
}
