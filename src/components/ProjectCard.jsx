import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import Button from './Button'
export default function ProjectCard({ p }) {
  return (
    <motion.article layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} whileHover={{ y: -8 }} className="glass group overflow-hidden">
      <div className="overflow-hidden"><img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-110" /></div>
      <div className="p-6">
        <h3 className="text-xl font-bold">{p.title}</h3>
        <p className="mt-2 text-sm opacity-75">{p.desc}</p>
        <div className="mt-4 flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-600 dark:text-cyan-300">{t}</span>)}</div>
        <div className="mt-5 flex gap-3">
          <Button href={p.live} target="_blank" rel="noreferrer" className="!px-4 !py-2"><FaExternalLinkAlt /> Live Demo</Button>
          <Button href={p.github} target="_blank" rel="noreferrer" variant="ghost" className="!px-4 !py-2"><FaGithub /> GitHub</Button>
        </div>
      </div>
    </motion.article>
  )
}
