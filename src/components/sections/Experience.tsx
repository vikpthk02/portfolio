import { lazy, Suspense, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin } from 'lucide-react'
import { experiences } from '../../data/profile'
import { formatRange } from '../../lib/format'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import SectionHeading from '../ui/SectionHeading'
import { LinkedinIcon } from '../ui/Icons'

const ExperienceTimeline = lazy(() => import('../d3/ExperienceTimeline'))

gsap.registerPlugin(ScrollTrigger)

function VerticalTimeline() {
  const reduced = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = listRef.current
    const line = lineRef.current
    if (reduced || !list || !line) return
    const tween = gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: list,
          start: 'top 70%',
          end: 'bottom 60%',
          scrub: true,
        },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reduced])

  return (
    <ol ref={listRef} className="relative space-y-12 md:space-y-16">
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-4 w-px origin-top bg-gradient-to-b from-neon to-violet shadow-[0_0_12px_#8b5cf6] md:left-1/2 md:-translate-x-1/2"
      />
      {experiences.map((exp, i) => {
        const onRight = i % 2 === 0
        return (
          <li key={exp.id} className="relative pl-12 md:pl-0">
            <span
              aria-hidden="true"
              className={`absolute top-6 left-[9px] z-10 h-3.5 w-3.5 rounded-full border-2 border-neon bg-void shadow-[0_0_14px_#22d3ee] md:top-8 md:left-1/2 md:-translate-x-1/2 ${
                exp.end === null ? 'animate-pulse' : ''
              }`}
            />
            <motion.article
              initial={{ opacity: 0, x: reduced ? 0 : onRight ? -50 : 50, y: reduced ? 16 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className={`glass gradient-border rounded-2xl p-6 sm:p-8 md:w-[calc(50%-2.5rem)] ${
                onRight ? 'md:mr-auto' : 'md:ml-auto'
              }`}
            >
              <p className="font-mono text-xs text-neon">
                {formatRange(exp.start, exp.end)}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">{exp.role}</h3>
              <p className="mt-1 text-sm text-violet-300">
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline-offset-4 transition hover:text-neon hover:underline"
                >
                  {exp.company}
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span className="sr-only">(LinkedIn, opens in a new tab)</span>
                </a>
                {exp.client && <span className="text-muted"> · Client: {exp.client}</span>}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                <MapPin size={12} aria-hidden="true" />
                {exp.location}
              </p>

              {exp.summary && <p className="mt-4 text-sm leading-relaxed text-muted">{exp.summary}</p>}

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                {exp.highlights.map((h, j) => (
                  <li key={j} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                    <span>
                      {h.title && <strong className="font-semibold text-ink">{h.title}: </strong>}
                      {h.text}
                    </span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-ink">
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.article>
          </li>
        )
      })}
    </ol>
  )
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative mx-auto max-w-6xl overflow-x-clip scroll-mt-20 px-5 py-14 md:py-20">
      <SectionHeading id="experience-title" index="02" label="experience" title="Career timeline" />

      <div className="glass gradient-border mt-12 rounded-3xl p-4 sm:p-6">
        <Suspense fallback={<div className="h-[280px]" aria-hidden="true" />}>
          <ExperienceTimeline />
        </Suspense>
      </div>

      <div className="mt-12">
        <VerticalTimeline />
      </div>
    </section>
  )
}
