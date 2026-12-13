import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import useTyping from '../hooks/useTyping'
import Button from '../components/Button'
import { socials } from '../data/socialLinks'
import { projects } from '../data/projects'
import heroPortrait from '../assets/hero-portrait.png'

const fallback = `data:image/svg+xml;utf8,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0ea5e9'/><stop offset='1' stop-color='#7c3aed'/></linearGradient></defs><rect width='400' height='400' fill='url(#g)'/><text x='50%' y='56%' fill='white' font-size='120' font-family='sans-serif' font-weight='800' text-anchor='middle'>SRD</text></svg>")}`

function ProfilePicture() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [src, setSrc] = useState(heroPortrait)

  const move = e => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -18, y: ((e.clientX - r.left) / r.width - 0.5) * 18 })
  }
  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} style={{ perspective: 900 }}>
      <div onMouseMove={move} onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transition: 'transform .15s ease-out' }}
        className="group relative mx-auto h-72 w-72 cursor-pointer sm:h-80 sm:w-80">
        <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 opacity-60 blur-xl transition duration-500 group-hover:opacity-100 group-hover:blur-2xl" />
        <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/20">
          <img src={src} onError={() => setSrc(fallback)} alt="Siv ReakDy profile"
            className="h-full w-full object-cover grayscale-[60%] transition duration-700 group-hover:scale-110 group-hover:grayscale-0" />
          <div className="absolute inset-0 flex translate-y-full flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 text-white transition duration-500 group-hover:translate-y-0">
            <p className="text-lg font-bold">Siv ReakDy</p>
            <p className="text-sm text-cyan-300">Full-Stack Developer</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const text = useTyping(['Full-Stack Developer','Web Developer','UI/UX Enthusiast','CS Student'])
  const [backgroundSlide, setBackgroundSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBackgroundSlide(index => (index + 1) % projects.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="home" className="bg-orbs relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img key={backgroundSlide} src={projects[backgroundSlide].image} alt=""
            initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }} className="absolute inset-0 h-full w-full scale-105 object-cover blur-sm" />
        </AnimatePresence>
        <div className="absolute inset-0 bg-white/75 dark:bg-[#070b18]/70" />
      </div>
      <div className="section relative z-10 grid items-center gap-12 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">Welcome to my portfolio</p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">Hi, I'm <span className="grad-text">Siv ReakDy.</span><br />I'm a <span className="cursor grad-text">{text}</span></h1>
          <p className="mt-6 max-w-lg opacity-80">I build modern, responsive, and user-friendly digital experiences through clean code, creative design, and innovative technology.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects">View My Projects</Button>
            <Button href="/cv.pdf" download variant="ghost">Download CV</Button>
          </div>
          <div className="mt-8 flex gap-5 text-2xl">
            {socials.map(({ name, url, icon: I }) => <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="transition hover:-translate-y-1 hover:text-cyan-400"><I /></a>)}
          </div>
        </motion.div>
        <ProfilePicture />
      </div>
    </section>
  )
}
