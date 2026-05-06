import { motion, animate } from 'framer-motion'
import { technologies } from '../data/technologies'
import TechnologyCard from '../components/TechnologyCard'
import MiniGraph from '../components/MiniGraph'
import { useEffect, useState } from 'react'

// Animated integer counter
function StatCounter({ target, color, delay = 0, suffix = '' }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => {
      const ctrl = animate(0, target, {
        duration: 1.2,
        ease: 'easeOut',
        onUpdate: (v) => setVal(Math.round(v)),
      })
      return () => ctrl.stop()
    }, delay * 1000)
    return () => clearTimeout(t)
  }, [target, delay])

  return (
    <div className="stat-value" style={{ color }}>
      {val}
      {suffix}
    </div>
  )
}

const gridContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.35,
    },
  },
}

export default function LabDashboard() {
  const totalProgress = Math.round(
    technologies.reduce((acc, t) => acc + t.progress, 0) / technologies.length
  )
  const stableCount = technologies.filter((t) => t.status === 'Estável').length

  return (
    <main className="page-content">
      <div className="dashboard-page">
        {/* Header */}
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="dashboard-header-top">
            <div>
              <motion.p
                className="dashboard-subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                // RESEARCH LAB // SECTOR A-7 // ACCESS LEVEL: ALPHA
              </motion.p>
              <h1 className="dashboard-title">
                <motion.span
                  className="glow-text-blue"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.28, duration: 0.5 }}
                >
                  TECNOLOGIAS
                </motion.span>
                <br />
                <motion.span
                  style={{ color: '#e0f4ff' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.38, duration: 0.5 }}
                >
                  EM DESENVOLVIMENTO
                </motion.span>
              </h1>
            </div>

            <div className="dashboard-stats">
              <motion.div
                className="stat-card"
                initial={{ opacity: 0, y: 16, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 22 }}
                whileHover={{ scale: 1.07, transition: { duration: 0.18 } }}
              >
                <StatCounter target={technologies.length} color="var(--neon-blue)" delay={0.3} />
                <div className="stat-label">Projetos</div>
                <div className="mini-graph-wrap"><MiniGraph color="#00f5ff" height={28} /></div>
              </motion.div>

              <motion.div
                className="stat-card"
                initial={{ opacity: 0, y: 16, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.38, type: 'spring', stiffness: 260, damping: 22 }}
                whileHover={{ scale: 1.07, transition: { duration: 0.18 } }}
              >
                <StatCounter target={stableCount} color="var(--neon-green)" delay={0.45} />
                <div className="stat-label">Estáveis</div>
                <div className="mini-graph-wrap"><MiniGraph color="#00ff88" height={28} /></div>
              </motion.div>

              <motion.div
                className="stat-card"
                initial={{ opacity: 0, y: 16, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.51, type: 'spring', stiffness: 260, damping: 22 }}
                whileHover={{ scale: 1.07, transition: { duration: 0.18 } }}
              >
                <StatCounter target={totalProgress} color="var(--neon-purple)" delay={0.6} suffix="%" />
                <div className="stat-label">Progresso Médio</div>
                <div className="mini-graph-wrap"><MiniGraph color="#bf00ff" height={28} /></div>
              </motion.div>
            </div>
          </div>

          <motion.div
            className="divider-line"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
          />
        </motion.div>

        {/* Section label */}
        <motion.div
          className="section-label"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55, duration: 0.4 }}
        >
          ACTIVE RESEARCH PROJECTS — {technologies.length} ENTRIES FOUND
        </motion.div>

        {/* Cards grid with stagger */}
        <motion.div
          className="tech-grid"
          variants={gridContainer}
          initial="hidden"
          animate="show"
        >
          {technologies.map((tech, index) => (
            <TechnologyCard key={tech.id} tech={tech} index={index} />
          ))}
        </motion.div>
      </div>
    </main>
  )
}
