import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useInView, animate } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { technologies } from '../data/technologies'

const STATUS_CLASS = {
  'Em desenvolvimento': 'status-developing',
  'Em teste': 'status-testing',
  Estável: 'status-stable',
}

const SIMULATION_LINES = [
  '> Initializing simulation environment...',
  '> Loading quantum parameters... OK',
  '> Calibrating sensor array... 512/512 channels',
  '> Running diagnostic cycle... PASS',
  '> Establishing encrypted tunnel... DONE',
  '> Simulation environment READY',
  '> SYSTEM ONLINE — All parameters nominal',
  '> ANALYZING DATA...',
]

// Panel that animates in when it enters the viewport
function InViewPanel({ children, delay = 0, xFrom = 0, className, style }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, x: xFrom, y: xFrom === 0 ? 18 : 0 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Count-up that starts when in view
function ProgressCounter({ target, color }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(0, target, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => ctrl.stop()
  }, [inView, target])

  return (
    <span ref={ref} className="progress-value" style={{ color, fontSize: '1.15rem' }}>
      {val}%
    </span>
  )
}

export default function TechnologyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const tech = technologies.find((t) => t.id === id)

  const [simulating, setSimulating] = useState(false)
  const [simLines, setSimLines] = useState([])
  const [btnPressed, setBtnPressed] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!tech) {
    return (
      <main className="page-content">
        <div className="details-page">
          <p style={{ color: 'var(--neon-blue)', fontFamily: 'var(--font-mono)', marginBottom: '1rem' }}>
            ERROR_404: Technology not found. ID: {id}
          </p>
          <button className="back-button" onClick={() => navigate('/')}>
            ← Return to Lab
          </button>
        </div>
      </main>
    )
  }

  const handleSimulate = () => {
    if (simulating) {
      setSimulating(false)
      setSimLines([])
      return
    }
    setSimulating(true)
    setSimLines([])
    let i = 0
    const interval = setInterval(() => {
      if (i < SIMULATION_LINES.length) {
        setSimLines((prev) => [...prev, SIMULATION_LINES[i]])
        i++
      } else {
        clearInterval(interval)
      }
    }, 310)
  }

  const staggerList = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.55 } },
  }
  const listItem = {
    hidden: { opacity: 0, x: -14 },
    show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  }
  const specItem = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  }

  return (
    <main className="page-content">
      <div className="details-page">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.button
            className="back-button"
            onClick={() => navigate('/')}
            whileHover={{ x: -4, color: 'var(--neon-blue)' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            ← RETORNAR AO LABORATÓRIO
          </motion.button>
        </motion.div>

        {/* Hero */}
        <div className="details-hero">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="details-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <motion.span
                className={`card-status-badge ${STATUS_CLASS[tech.status]}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
              >
                ● {tech.status}
              </motion.span>
              <motion.span
                className="details-category-tag"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.38, type: 'spring', stiffness: 300 }}
              >
                {tech.category}
              </motion.span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--text-muted)', letterSpacing: '0.15em' }}>
                ID: {tech.id.toUpperCase().replace(/-/g, '_')}
              </span>
            </motion.div>

            <motion.h1
              className="details-title"
              style={{ color: tech.color, textShadow: `0 0 30px ${tech.color}55, 0 0 60px ${tech.color}25` }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {tech.name}
            </motion.h1>

            <motion.p
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42 }}
            >
              {tech.shortDescription}
            </motion.p>
          </motion.div>

          <motion.div
            className="details-icon-box"
            style={{ borderColor: `${tech.color}35` }}
            initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 220, damping: 18 }}
            whileHover={{ scale: 1.08, rotate: 5, transition: { duration: 0.25 } }}
            animate_box={{
              boxShadow: [
                `0 0 20px ${tech.color}18`,
                `0 0 55px ${tech.color}35`,
                `0 0 20px ${tech.color}18`,
              ],
            }}
          >
            <motion.span
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ display: 'inline-block' }}
            >
              {tech.icon}
            </motion.span>
          </motion.div>
        </div>

        {/* Progress panel */}
        <InViewPanel className="glass-panel progress-large" style={{ marginBottom: '1.25rem' }} delay={0.1}>
          <div className="panel-title">Progresso do Projeto</div>
          <div className="progress-header">
            <span className="progress-label">Desenvolvimento atual</span>
            <ProgressCounter target={tech.progress} color={tech.color} />
          </div>
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              style={{ background: `linear-gradient(90deg, ${tech.color}, ${tech.color}77)`, borderRadius: '4px' }}
              initial={{ width: 0 }}
              animate={{ width: `${tech.progress}%` }}
              transition={{ duration: 1.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </InViewPanel>

        {/* Content grid */}
        <div className="details-content-grid">
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Description */}
            <InViewPanel className="glass-panel" xFrom={-20} delay={0}>
              <div className="panel-title">Descrição Técnica</div>
              <p className="details-description">{tech.description}</p>
            </InViewPanel>

            {/* Applications */}
            <InViewPanel className="glass-panel" xFrom={-20} delay={0.08}>
              <div className="panel-title">Aplicações Previstas</div>
              <motion.div className="applications-list" variants={staggerList} initial="hidden" whileInView="show" viewport={{ once: true }}>
                {tech.applications.map((app, i) => (
                  <motion.div
                    key={i}
                    className="app-item"
                    variants={listItem}
                    whileHover={{ x: 5, backgroundColor: `${tech.color}08`, transition: { duration: 0.15 } }}
                  >
                    <motion.div
                      className="app-item-dot"
                      style={{ background: tech.color }}
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    />
                    {app}
                  </motion.div>
                ))}
              </motion.div>
            </InViewPanel>

            {/* Risks */}
            <InViewPanel className="glass-panel" xFrom={-20} delay={0.14} style={{ borderColor: 'rgba(255, 0, 64, 0.15)' }}>
              <div className="panel-title" style={{ color: 'var(--neon-red)' }}>
                Riscos Identificados
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {tech.risks.map((risk, i) => (
                  <motion.div
                    key={i}
                    style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.35 }}
                  >
                    <motion.span
                      style={{ color: 'var(--neon-red)', fontSize: '0.65rem', marginTop: '3px', flexShrink: 0 }}
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.4 }}
                    >
                      ⚠
                    </motion.span>
                    {risk}
                  </motion.div>
                ))}
              </div>
            </InViewPanel>
          </div>

          {/* Sidebar */}
          <InViewPanel className="details-sidebar" xFrom={20} delay={0.05}>
            {/* Specs */}
            <div className="glass-panel">
              <div className="panel-title">Especificações</div>
              <motion.div className="spec-list" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }} initial="hidden" whileInView="show" viewport={{ once: true }}>
                {Object.entries(tech.specs).map(([key, value]) => (
                  <motion.div key={key} className="spec-item" variants={specItem} whileHover={{ x: 4, transition: { duration: 0.15 } }}>
                    <span className="spec-key">{key}</span>
                    <span className="spec-value" style={{ color: tech.color }}>{value}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Simulation */}
            <div className="glass-panel">
              <div className="panel-title">Módulo de Simulação</div>

              <motion.button
                className={`simulate-btn ${simulating ? 'active' : ''}`}
                onClick={() => { setBtnPressed(true); setTimeout(() => setBtnPressed(false), 300); handleSimulate() }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                animate={btnPressed ? { boxShadow: [`0 0 0px ${tech.color}00`, `0 0 30px ${tech.color}55`, `0 0 0px ${tech.color}00`] } : {}}
                transition={{ duration: 0.28 }}
              >
                <motion.span
                  key={simulating ? 'stop' : 'start'}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                >
                  {simulating ? '■ ENCERRAR SIMULAÇÃO' : '▶ INICIAR SIMULAÇÃO'}
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {simLines.length > 0 && (
                  <motion.div
                    className="simulation-output"
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: '0.75rem' }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  >
                    {simLines.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.18 }}
                      >
                        {line}
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </InViewPanel>
        </div>
      </div>
    </main>
  )
}
