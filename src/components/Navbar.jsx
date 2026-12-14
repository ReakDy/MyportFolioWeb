import { useEffect, useState } from 'react'
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa'
import Button from './Button'

export const links = ['Home', 'About', 'Skills', 'Projects', 'Services', 'Education', 'Contact']

export default function Navbar({ dark, toggle, onNavigate }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  // Highlight the link of the section on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    links.forEach(l => {
      const section = document.getElementById(l.toLowerCase())
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const handleNavigate = e => {
    onNavigate?.(e)
    setOpen(false)
  }

  const renderLink = label => {
    const id = label.toLowerCase()
    const isActive = active === id
    return (
      <a
        href={`#${id}`}
        onClick={handleNavigate}
        aria-current={isActive ? 'location' : undefined}
        className={`transition hover:text-cyan-500 ${isActive ? 'font-semibold text-cyan-500' : ''}`}
      >
        {label}
      </a>
    )
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-[#070b18]/70">
      <nav className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-3 md:px-8" aria-label="Main">
        <a href="#home" onClick={handleNavigate} className="grad-text text-xl font-extrabold">
          SRD
          <span className="ml-2 hidden text-sm font-medium text-current opacity-70 sm:inline">Siv ReakDy</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map(l => <li key={l}>{renderLink(l)}</li>)}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          {/* The wrapper hides the button on mobile without fighting Button's own classes */}
          <div className="hidden md:block">
            <Button href="/cv.pdf" download className="!py-2">Download CV</Button>
          </div>

          <button
            type="button"
            className="rounded-full p-2 md:hidden"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="flex flex-col gap-4 px-5 pb-5 md:hidden">
          {links.map(l => <div key={l}>{renderLink(l)}</div>)}
          <Button href="/cv.pdf" download>Download CV</Button>
        </div>
      )}
    </header>
  )
}