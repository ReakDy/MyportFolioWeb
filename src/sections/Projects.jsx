import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import AutoScrollMarquee from '../components/AutoScrollMarquee'
import { projects as fallbackProjects } from '../data/projects'
import trustRepairImage from '../assets/trust-repair-team.jpg'
import codeLearningImage from '../assets/code-learning-project.png'
import pg7Image from '../assets/pg7-mini-market.png'
import studentManagementImage from '../assets/student-management-system.png'
import trustRepairUxUiImage from '../assets/trust-repair-ux-ui.png'
import srdStoreImage from '../assets/srd-store-ecommerce.png'

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '')
const API_URL = `${API_BASE_URL}/api/projects`

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [f, setF] = useState('All')

  useEffect(() => {
    fetch(API_URL)
      .then(r => {
        if (!r.ok) throw new Error('Bad response')
        return r.json()
      })
      .then(data => setProjects(data.length
        ? data.map(project => {
          const title = typeof project.title === 'string' ? project.title.trim().toLowerCase() : ''
          if (title === 'trust repair') return { ...project, image: trustRepairImage }
          if (title === 'srd store' || title === 'e-commerce project' || title === 'e-commers') {
            return { ...project, title: 'E-Commerce Project', image: srdStoreImage }
          }
          if (title === 'code lernning project') return { ...project, image: codeLearningImage }
          if (title === 'pg7 mini market') return { ...project, image: pg7Image }
          if (title === 'student management system') return { ...project, image: studentManagementImage }
          if (title === 'trust repair ux/ui') return { ...project, image: trustRepairUxUiImage }
          return project
        })
        : fallbackProjects))
      .catch(() => setProjects(fallbackProjects)) // backend off -> use static data
      .finally(() => setLoading(false))
  }, [])

  const cats = ['All', ...new Set(projects.map(p => p.category))]
  const list = projects.filter(p => f === 'All' || p.category === f)

  return (
    <section id="projects" className="section">
      <Reveal><h2 className="mb-6 text-3xl font-extrabold sm:text-4xl">Featured <span className="grad-text">Projects</span></h2></Reveal>
      <AutoScrollMarquee items={(projects.length ? projects : fallbackProjects).map(({ title }) => title)} label="Project names" className="mb-8" />
      <div className="mb-8 flex gap-3">
        {cats.map(c => <button key={c} onClick={() => setF(c)} className={`rounded-full px-4 py-1.5 text-sm transition ${f === c ? 'bg-cyan-500 text-white' : 'glass'}`}>{c}</button>)}
      </div>
      {loading ? (
        <p className="opacity-70">Loading projects...</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{list.map(p => <ProjectCard key={p.id ?? p.title} p={p} />)}</AnimatePresence>
        </div>
      )}
    </section>
  )
}