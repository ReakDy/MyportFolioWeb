import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import { projects as fallbackProjects } from '../data/projects'
import trustRepairImage from '../assets/trust-repair-team.jpg'

const API_URL = 'http://localhost:5000/api/projects'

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
        ? data.map(project => (
          typeof project.title === 'string' && project.title.trim().toLowerCase() === 'trust repair'
            ? { ...project, image: trustRepairImage }
            : project
        ))
        : fallbackProjects))
      .catch(() => setProjects(fallbackProjects)) // backend off -> use static data
      .finally(() => setLoading(false))
  }, [])

  const cats = ['All', ...new Set(projects.map(p => p.category))]
  const list = projects.filter(p => f === 'All' || p.category === f)

  return (
    <section id="projects" className="section">
      <Reveal><h2 className="mb-6 text-3xl font-extrabold sm:text-4xl">Featured <span className="grad-text">Projects</span></h2></Reveal>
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