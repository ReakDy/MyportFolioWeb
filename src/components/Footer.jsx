import { socials } from '../data/socialLinks'
import { links } from './Navbar'
export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
        <div><div className="text-2xl font-extrabold grad-text">SRD</div><p className="max-w-xs text-sm opacity-70">Full-Stack Developer building clean, modern web experiences.</p></div>
        <ul className="flex flex-wrap justify-center gap-5 text-sm">{links.map(l => <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-cyan-400">{l}</a></li>)}</ul>
        <div className="flex gap-4 text-xl">{socials.map(({ name, url, icon: I }) => <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="hover:text-cyan-400"><I /></a>)}</div>
      </div>
      <p className="mt-8 text-center text-xs opacity-60">© {new Date().getFullYear()} Siv ReakDy. All rights reserved.</p>
    </footer>
  )
}
