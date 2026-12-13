import { motion } from 'framer-motion'
export default function SkillCard({ title, items }) {
  return (
    <div className="glass p-6 h-full">
      <h3 className="mb-4 text-lg font-bold grad-text">{title}</h3>
      <div className="space-y-3">
        {items.map(([name, lvl]) => (
          <div key={name}>
            <div className="mb-1 flex justify-between text-sm"><span>{name}</span><span className="opacity-60">{lvl}%</span></div>
            <div className="h-2 rounded-full bg-slate-300/50 dark:bg-white/10">
              <motion.div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" initial={{ width: 0 }} whileInView={{ width: `${lvl}%` }} viewport={{ once: true }} transition={{ duration: 1 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
