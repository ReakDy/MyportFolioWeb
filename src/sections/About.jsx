import Reveal from '../components/Reveal'
import AutoScrollMarquee from '../components/AutoScrollMarquee'
const stats = [['3+','Projects built'],['5+','Languages'],['2+','Years learning'],['100%','Dedication']]
export default function About() {
  return (
    <section id="about" className="section">
      <Reveal><h2 className="mb-10 text-3xl font-extrabold sm:text-4xl">About <span className="grad-text">Me</span></h2></Reveal>
      <AutoScrollMarquee items={['Computer Science', 'Web Development', 'UI/UX Design', 'Programming', 'Software Development', 'Technology', ...stats.map(([value, label]) => `${value} ${label}`)]} label="About highlights" className="mb-8" />
      <div className="grid gap-8 md:grid-cols-2">
        <Reveal><div className="glass h-full p-7 space-y-4">
          <p>I'm a Computer Science student at the <b>National University of Chea Sim Kamchaymear</b> in Cambodia, passionate about technology and software development.</p>
          <p><b>Career goal:</b> grow into a skilled full-stack engineer who ships polished, reliable products.</p>
          <p><b>Interests:</b> Web Development, UI/UX Design, Programming, Software Development and Technology.</p>
        </div></Reveal>
        <Reveal delay={0.15}><div className="grid grid-cols-2 gap-4">
          {stats.map(([n, l]) => <div key={l} className="glass p-6 text-center"><div className="text-3xl font-extrabold grad-text">{n}</div><div className="mt-1 text-sm opacity-70">{l}</div></div>)}
        </div></Reveal>
      </div>
    </section>
  )
}
