import Reveal from '../components/Reveal'
import SkillCard from '../components/SkillCard'
import AutoScrollMarquee from '../components/AutoScrollMarquee'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal><h2 className="mb-10 text-3xl font-extrabold sm:text-4xl">My <span className="grad-text">Skills</span></h2></Reveal>
      <AutoScrollMarquee items={Object.values(skills).flat().map(([name]) => name)} label="Skills" className="mb-8" />
      <div className="grid gap-6 sm:grid-cols-2">
        {Object.entries(skills).map(([k, v], i) => <Reveal key={k} delay={i * 0.1}><SkillCard title={k} items={v} /></Reveal>)}
      </div>
    </section>
  )
}
