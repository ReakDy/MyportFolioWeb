import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { FaArrowUp } from 'react-icons/fa'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Education from './sections/Education'
import Contact from './sections/Contact'
import AdminDashboard from './sections/AdminDashboard'

export default function App() {
  return window.location.pathname.startsWith('/admin')
    ? <AdminDashboard />
    : <Portfolio />
}

function Portfolio() {
  const [loading, setLoading] = useState(true)
  const [dark, setDark] = useState(true)
  const [showTop, setShowTop] = useState(false)
  const { scrollYProgress } = useScroll()
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])
  useEffect(() => { const f = () => setShowTop(window.scrollY > 500); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070b18]">
            <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ repeat: Infinity, duration: 1.2 }} className="text-5xl font-extrabold grad-text">SRD</motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-[57px] z-[60] h-1 bg-slate-900/20 md:top-[65px]">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-emerald-400 via-cyan-400 to-cyan-500"
          style={{ scaleX: scrollProgress }}
        />
      </div>
      <Navbar dark={dark} toggle={() => setDark(!dark)} />
      <main><Hero /><About /><Skills /><Projects /><Services /><Education /><Contact /></main>
      <Footer />
      {showTop && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed bottom-6 right-6 z-40 rounded-full bg-cyan-500 p-3 text-white shadow-lg hover:bg-cyan-400"><FaArrowUp /></button>}
    </>
  )
}
