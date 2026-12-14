import Reveal from '../components/Reveal'
import AutoScrollMarquee from '../components/AutoScrollMarquee'
const items = [
  ['Present', 'B.Sc. in Computer Science', 'National University of Chea Sim Kamchaymear'],
  ['Ongoing', 'Self-taught Web Development', 'HTML, CSS, JavaScript, React, PHP, Laravel and more'],
  ['Ongoing', 'Personal Projects', 'Trust Repair, E-Commerce Project and Student Management System'],
]
export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal><h2 className="mb-10 text-3xl font-extrabold sm:text-4xl">Education & <span className="grad-text">Experience</span></h2></Reveal>
      <AutoScrollMarquee items={items.map(([, title]) => title)} label="Education and experience" className="mb-8" />
      <div className="relative space-y-8 border-l-2 border-cyan-500/40 pl-8">
        {items.map(([d, t, s], i) => <Reveal key={t} delay={i * 0.1}><div className="relative glass p-5"><span className="absolute -left-[41px] top-6 h-4 w-4 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20" /><p className="text-xs text-cyan-400">{d}</p><h3 className="font-bold">{t}</h3><p className="text-sm opacity-70">{s}</p></div></Reveal>)}
      </div>
    </section>
  )
}
