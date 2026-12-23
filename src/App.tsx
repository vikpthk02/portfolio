import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './hooks/useMediaQuery'
import { setLenis } from './lib/scroll'
import Background from './components/layout/Background'
import Preloader from './components/layout/Preloader'
import Navbar from './components/layout/Navbar'
import CursorGlow from './components/layout/CursorGlow'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Impact from './components/sections/Impact'
import Projects from './components/sections/Projects'
import Achievements from './components/sections/Achievements'
import Education from './components/sections/Education'
import Contact from './components/sections/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const reducedMotion = useReducedMotion()
  const [booting, setBooting] = useState(true)
  const finishBoot = useCallback(() => setBooting(false), [])

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const update = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
      setLenis(null)
    }
  }, [reducedMotion])

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] rounded-full bg-neon px-4 py-2 font-semibold text-void focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>

      <Background />
      <AnimatePresence>
        {booting && !reducedMotion && <Preloader key="preloader" onDone={finishBoot} />}
      </AnimatePresence>
      <CursorGlow />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Impact />
        <Projects />
        <Skills />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
