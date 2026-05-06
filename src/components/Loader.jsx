import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const LOG_MESSAGES = [
  { prefix: '[SYS]', text: 'Initializing NeoCognix OS v4.2.1...', type: 'sys' },
  { prefix: '[MEM]', text: 'Allocating quantum memory buffers... OK', type: 'ok' },
  { prefix: '[NET]', text: 'Establishing secure neural link... OK', type: 'ok' },
  { prefix: '[DB]', text: 'Loading research database... 4,847 entries found', type: 'ok' },
  { prefix: '[AI]', text: 'Booting predictive subsystems... NOMINAL', type: 'ai' },
  { prefix: '[SEC]', text: 'Biometric auth verification... BYPASSED (DEMO)', type: 'warn' },
  { prefix: '[SYS]', text: 'All systems ONLINE. Welcome, Researcher.', type: 'sys' },
]

const PREFIX_CLASS = {
  sys: 'log-prefix-sys',
  ok: 'log-prefix-ok',
  ai: 'log-prefix-ai',
  warn: 'log-prefix-warn',
}

export default function Loader({ onComplete }) {
  const [visibleLogs, setVisibleLogs] = useState([])
  const [done, setDone] = useState(false)
  const [percent, setPercent] = useState(0)

  // Progress percentage counter synced to log timing
  useEffect(() => {
    const total = LOG_MESSAGES.length * 290
    const steps = 80
    const stepMs = total / steps
    let step = 0
    const id = setInterval(() => {
      step++
      setPercent(Math.min(100, Math.round((step / steps) * 100)))
      if (step >= steps) clearInterval(id)
    }, stepMs)
    return () => clearInterval(id)
  }, [])

  // Log line sequencer
  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < LOG_MESSAGES.length) {
        const msg = LOG_MESSAGES[index]
        index++
        setVisibleLogs((prev) => [...prev, msg])
      } else {
        clearInterval(interval)
        setTimeout(() => {
          setDone(true)
          setTimeout(onComplete, 650)
        }, 280)
      }
    }, 290)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader-overlay"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <div className="loader-grid" />

          <div className="loader-content">
            <motion.div
              className="loader-logo"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              NEOCOGNIX
            </motion.div>

            <motion.div
              className="loader-ring-container"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, type: 'spring', stiffness: 220 }}
            >
              <div className="loader-ring loader-ring-1" />
              <div className="loader-ring loader-ring-2" />
              <div className="loader-ring loader-ring-3" />
              {/* Percentage inside ring */}
              <div className="loader-percent">{percent}</div>
            </motion.div>

            <motion.p
              className="loader-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              SECURE BOOT SEQUENCE ACTIVE
            </motion.p>

            <motion.div
              className="loader-progress-bar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              <div className="loader-progress-fill" />
            </motion.div>

            <motion.div
              className="loader-log"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              {visibleLogs.map((log, i) => (
                <motion.div
                  key={i}
                  className="loader-log-item"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className={PREFIX_CLASS[log.type]}>{log.prefix}</span>{' '}
                  {log.text}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
