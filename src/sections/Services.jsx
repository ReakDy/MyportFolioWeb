import { FaCode, FaLaptopCode, FaMobileAlt, FaPaintBrush, FaTools } from 'react-icons/fa'
import Reveal from '../components/Reveal'
import AutoScrollMarquee from '../components/AutoScrollMarquee'
const items = [
  [FaCode, 'Website Development', 'Complete websites from idea to deployment.'],
  [FaLaptopCode, 'Frontend Development', 'Fast, interactive interfaces with React.'],
  [FaMobileAlt, 'Responsive Web Design', 'Layouts that look great on every screen.'],
  [FaPaintBrush, 'UI/UX Design', 'Clean, user-focused designs in Figma.'],
  [FaTools, 'Website Maintenance', 'Updates, fixes and performance care.'],
]
export default function Services() {
  return (
    <section id="services" className="section">
      <Reveal><h2 className="mb-10 text-3xl font-extrabold sm:text-4xl">My <span className="grad-text">Services</span></h2></Reveal>
      <AutoScrollMarquee items={items.map(([, title]) => title)} label="Services" className="mb-8" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([I, t, d], i) => <Reveal key={t} delay={i * 0.08}><div className="glass h-full p-6 transition hover:-translate-y-2 hover:border-cyan-400/50"><I className="mb-4 text-3xl text-cyan-400" /><h3 className="font-bold">{t}</h3><p className="mt-2 text-sm opacity-70">{d}</p></div></Reveal>)}
      </div>
    </section>
  )
}
