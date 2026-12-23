import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { heroStats, profile } from '../../data/profile'
import { assetUrl } from '../../lib/assets'
import { scrollToSection } from '../../lib/scroll'
import ScrambleText from '../ui/ScrambleText'
import Typewriter from '../ui/Typewriter'
import CountUp from '../ui/CountUp'
import Magnetic from '../ui/Magnetic'

const HeroScene = lazy(() => import('../three/HeroScene'))

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="relative flex min-h-svh items-center overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/10 via-void/30 to-void" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgb(5_6_15/0.9),rgb(5_6_15/0.55)_55%,transparent_80%)] md:hidden"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-sm text-neon glow-text"
        >
          Hi, I&apos;m
        </motion.p>

        <h1 className="mt-2 font-display text-5xl leading-tight font-bold text-gradient sm:text-7xl">
          <ScrambleText text={profile.name} />
        </h1>

        <p className="mt-4 min-h-[2.25rem] font-display text-2xl text-ink sm:text-3xl">
          <Typewriter words={profile.roles} />
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{profile.summary}</p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="glass mt-6 inline-flex max-w-full items-center gap-3 rounded-full px-4 py-2 text-sm"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-ink">{profile.currently}</span>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon to-violet px-6 py-3 font-semibold text-void shadow-[0_0_30px_rgb(34_211_238/0.35)] transition hover:shadow-[0_0_44px_rgb(139_92_246/0.55)]"
            >
              View my work
              <ArrowRight size={18} aria-hidden="true" className="transition group-hover:translate-x-1" />
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href={assetUrl(profile.resume)}
              download
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-ink transition hover:text-neon"
            >
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>
          </Magnetic>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {heroStats.map((stat) => (
            <div key={stat.label} className="glass gradient-border rounded-2xl p-4">
              <dt className="text-xs text-muted">{stat.label}</dt>
              <dd className="mt-1 font-display text-3xl font-bold text-neon glow-text">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce rounded-full p-2 text-muted hover:text-neon"
      >
        <ArrowDown size={22} aria-hidden="true" />
      </button>
    </section>
  )
}
