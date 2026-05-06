import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useState, useRef } from 'react'

import Navbar from './components/Navbar'
import Loader from './components/Loader'
import ParticleBackground from './components/ParticleBackground'
import HudOverlay from './components/HudOverlay'
import LabDashboard from './pages/LabDashboard'
import TechnologyDetails from './pages/TechnologyDetails'

function AnimatedRoutes() {
  const location = useLocation()
  const prevPath = useRef('/')

  // direction: going deeper = slide left, going back = slide right
  const isGoingDeep = location.pathname.startsWith('/tech/')
  const xEnter = isGoingDeep ? 60 : -60
  const xExit = isGoingDeep ? -60 : 60

  const variants = {
    initial: { opacity: 0, x: xEnter, filter: 'blur(4px)' },
    animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, x: xExit, filter: 'blur(4px)' },
  }

  prevPath.current = location.pathname

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<LabDashboard />} />
          <Route path="/tech/:id" element={<TechnologyDetails />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <HashRouter>
      <div className="app-container">
        <ParticleBackground />
        {loading && <Loader onComplete={() => setLoading(false)} />}
        {!loading && (
          <>
            <HudOverlay />
            <Navbar />
            <AnimatedRoutes />
          </>
        )}
      </div>
    </HashRouter>
  )
}
