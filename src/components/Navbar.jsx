import { useState } from 'react'
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa'
import Button from './Button'
export const links = ['Home','About','Skills','Projects','Services','Contact']
export default function Navbar({ dark, toggle }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-white/70 backdrop-blur-xl dark:bg-[#070b18]/70">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <a href="#home" className="text-xl font-extrabold grad-text">SRD<span className="ml-2 hidden text-sm font-medium opacity-70 sm:inline text-current">Siv ReakDy</span></a>
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map(l => <li key={l}><a href={`#${l.toLowerCase()}`} className="transition hover:text-cyan-400">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <button onClick={toggle} aria-label="Toggle theme" className="rounded-full p-2 hover:bg-white/10">{dark ? <FaSun /> : <FaMoon />}</button>
          <Button href="/cv.pdf" download className="hidden !py-2 md:inline-flex">Download CV</Button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <FaTimes /> : <FaBars />}</button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col gap-4 px-5 pb-5 md:hidden">
          {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>)}
          <Button href="/cv.pdf" download>Download CV</Button>
        </div>
      )}
    </header>
  )
}
