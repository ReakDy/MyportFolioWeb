import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaCode, FaGlobe, FaGraduationCap, FaLaptopCode } from 'react-icons/fa'
import useTyping from '../hooks/useTyping'
import Button from '../components/Button'
import AutoScrollMarquee from '../components/AutoScrollMarquee'
import WalkingRobot from '../components/WalkingRobot'
import { socials } from '../data/socialLinks'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import heroPortrait from '../assets/hero-portrait.png'
import heroCatGlasses from '../assets/hero-cat-glasses.png'
import heroCatPink from '../assets/hero-cat-pink.png'
import heroCatCoder from '../assets/hero-cat-coder.png'
import heroCat from '../assets/hero-cat.png'
import heroGroupBackground from '../assets/hero-group-background.png'
import heroGroupBackgroundTwo from '../assets/hero-group-background-2.png'
import heroGroupBackgroundThree from '../assets/hero-group-background-3.png'

const fallback = `data:image/svg+xml;utf8,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0ea5e9'/><stop offset='1' stop-color='#7c3aed'/></linearGradient></defs><rect width='400' height='400' fill='url(#g)'/><text x='50%' y='56%' fill='white' font-size='120' font-family='sans-serif' font-weight='800' text-anchor='middle'>SRD</text></svg>")}`

const marqueeItems = [
  ...skills.Tools.map(([name]) => name),
  ...projects.map(({ title }) => title),
  ...Object.entries(skills)
    .filter(([category]) => category !== 'Tools')
    .flatMap(([, items]) => items.map(([name]) => name)),
]

const backgroundSlides = [...projects.map(({ image }) => image), heroGroupBackground, heroGroupBackgroundTwo, heroGroupBackgroundThree]

const catPhotos = [
  { src: heroCatGlasses, alt: 'Cat wearing glasses and a pink bow' },
  { src: heroCatPink, alt: 'White cat with pink decorations' },
  { src: heroCatCoder, alt: 'Cat sitting beside a computer monitor' },
  { src: heroCat, alt: 'White cat with pink decorations' },
]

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
        className="hero-profile-frame group relative mx-auto h-72 w-72 cursor-pointer sm:h-80 sm:w-80">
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
  const text = useTyping(['Full-Stack Developer', 'Web Developer', 'UI/UX Enthusiast', 'CS Student'])
  const [backgroundSlide, setBackgroundSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBackgroundSlide(index => (index + 1) % backgroundSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="home" className="bg-orbs relative flex min-h-screen flex-col overflow-hidden pt-[57px] md:pt-[65px]">
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img key={backgroundSlide} src={backgroundSlides[backgroundSlide]} alt=""
            initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }} className="absolute inset-0 h-full w-full scale-105 object-cover blur-sm" />
        </AnimatePresence>
        <div className="absolute inset-0 bg-white/75 dark:bg-[#070b18]/70" />
      </div>
      <div className="relative z-10 w-full">
        <AutoScrollMarquee items={marqueeItems} label="Skills, tools, and projects" />
      </div>
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-x-12 gap-y-8 px-5 py-8 md:grid-cols-2">
        <div className="text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="hero-heading mb-6 font-extrabold leading-tight"
          >
            <span className="block">Hi, I'm <span className="grad-text">Siv ReakDy.</span></span>
            <span className="block">I'm a <span className="cursor grad-text">{text}</span></span>
          </motion.h1>
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">Welcome to my portfolio</p>
            <p className="max-w-lg opacity-80">I build modern, responsive, and user-friendly digital experiences through clean code, creative design, and innovative technology.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 md:justify-start">
              <Button href="#projects">View My Projects</Button>
              <Button href="/cv.pdf" download variant="ghost">Download CV</Button>
            </div>
            <div className="mt-6 flex justify-center gap-5 text-2xl md:justify-start">
              {socials.map(({ name, url, icon: I }) => <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="transition hover:-translate-y-1 hover:text-cyan-400"><I /></a>)}
            </div>
          </motion.div>
        </div>
        <div className="relative">
          <div className="glass absolute -left-4 top-1/4 z-20 hidden -translate-y-1/2 items-center gap-3 px-4 py-3 shadow-xl xl:flex">
            <FaCode className="text-xl text-cyan-400" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider opacity-60">Tech stack</p>
              <p className="text-sm font-bold">React · PHP · Laravel</p>
            </div>
          </div>
          <div className="glass absolute -right-4 top-1/4 z-20 hidden -translate-y-1/2 items-center gap-3 px-4 py-3 shadow-xl xl:flex">
            <FaLaptopCode className="text-xl text-cyan-400" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider opacity-60">Projects built</p>
              <p className="text-sm font-bold">3+ projects</p>
            </div>
          </div>
          <div className="glass absolute -left-4 bottom-1/4 z-20 hidden translate-y-1/2 items-center gap-3 px-4 py-3 shadow-xl xl:flex">
            <FaGlobe className="text-xl text-cyan-400" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider opacity-60">Languages</p>
              <p className="text-sm font-bold">5+ languages</p>
            </div>
          </div>
          <div className="glass absolute -right-4 bottom-1/4 z-20 hidden translate-y-1/2 items-center gap-3 px-4 py-3 shadow-xl xl:flex">
            <FaGraduationCap className="text-xl text-cyan-400" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider opacity-60">Education</p>
              <p className="text-sm font-bold">Computer Science</p>
            </div>
          </div>
          <ProfilePicture />
          <div className="hero-cat-gallery" role="group" aria-label="Cat photos">
            {catPhotos.map(({ src, alt }) => <img key={src} src={src} alt={alt} className="hero-cat-photo" />)}
          </div>
        </div>
      </div>
      <div className="relative z-10 w-full">
        <AutoScrollMarquee items={marqueeItems} decorative />
      </div>
      <WalkingRobot />
    </section>
  )
}
