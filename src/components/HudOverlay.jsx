import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const STATUS_CYCLE = [
  'SYSTEM ONLINE',
  'ANALYZING DATA',
  'QUANTUM SYNC: OK',
  'NEURAL LINK STABLE',
  'AI ENGINE: NOMINAL',
  'ENCRYPTING CHANNEL',
  'BIOSCAN: ACTIVE',
  'DATA STREAM: LIVE',
  'COMPILING RESULTS',
  'SECTOR A-7: SECURE',
]

function MiniBar({ value, color, animated = false }) {
  return (
    <div className="hud-minibar">
      <motion.div
        className="hud-minibar-fill"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={
          animated
            ? { width: ['55%', '93%', '67%', '84%', '72%', '91%'] }
            : { width: `${value}%` }
        }
        transition={
          animated
            ? { duration: 5, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 2, delay: 0.6, ease: 'easeOut' }
        }
      />
    </div>
  )
}

export default function HudOverlay() {
  const [msgIdx, setMsgIdx] = useState(0)
  const [scanning, setScanning] = useState(false)
  const [scanKey, setScanKey] = useState(0)

  // Cycle status messages
  useEffect(() => {
    const id = setInterval(() => {
      setMsgIdx((i) => (i + 1) % STATUS_CYCLE.length)
    }, 3200)
    return () => clearInterval(id)
  }, [])

  // Trigger a full-page scan sweep periodically
  useEffect(() => {
    const first = setTimeout(() => {
      setScanning(true)
      setScanKey((k) => k + 1)
    }, 2500)
    const id = setInterval(() => {
      setScanning(true)
      setScanKey((k) => k + 1)
    }, 11000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [])

  return (
    <div className="hud-overlay" aria-hidden="true">
      {/* Page corner brackets */}
      <div className="hud-corner hud-corner-tl" />
      <div className="hud-corner hud-corner-tr" />
      <div className="hud-corner hud-corner-bl" />
      <div className="hud-corner hud-corner-br" />

      {/* Full-page scan sweep */}
      {scanning && (
        <motion.div
          key={scanKey}
          className="hud-scan-sweep"
          initial={{ top: 0 }}
          animate={{ top: '100%' }}
          transition={{ duration: 2.2, ease: 'linear' }}
          onAnimationComplete={() => setScanning(false)}
        />
      )}

      {/* Top-right rotating status */}
      <div className="hud-status-ticker">
        <AnimatePresence mode="wait">
          <motion.span
            key={msgIdx}
            className="hud-status-text"
            initial={{ opacity: 0, y: -7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 7 }}
            transition={{ duration: 0.25 }}
          >
            ▶ {STATUS_CYCLE[msgIdx]}
          </motion.span>
        </AnimatePresence>
        <span className="hud-pulse-dot" />
      </div>

      {/* Bottom-left system resource indicators */}
      <div className="hud-sysinfo">
        <div className="hud-sysinfo-row">
          <span className="hud-label">QCU</span>
          <MiniBar value={47} color="#00f5ff" />
          <span className="hud-val">47%</span>
        </div>
        <div className="hud-sysinfo-row">
          <span className="hud-label">MEM</span>
          <MiniBar value={62} color="#bf00ff" />
          <span className="hud-val">62%</span>
        </div>
        <div className="hud-sysinfo-row">
          <span className="hud-label">NET</span>
          <MiniBar color="#00ff88" animated />
          <span className="hud-val" style={{ color: '#00ff88' }}>LIVE</span>
        </div>
      </div>

      {/* Bottom-right coordinates / node info */}
      <div className="hud-coords">
        <span>SEC-ZONE A7 // ALPHA</span>
        <span>NODE 192.168.∅.1</span>
        <span>UPTIME 0d 03:47:12</span>
      </div>
    </div>
  )
}
