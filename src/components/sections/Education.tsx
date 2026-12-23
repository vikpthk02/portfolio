import { useEffect, useState, type PointerEvent } from 'react'
import { motion, useSpring } from 'motion/react'
import { ExternalLink, GraduationCap, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { assetUrl } from '../../lib/assets'
import { formatMonth } from '../../lib/format'
import { useInView } from '../../hooks/useInView'
import { useFinePointer, useReducedMotion } from '../../hooks/useMediaQuery'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'

const { education } = profile
const CAMPUS_ALT = 'JECRC University campus, Jaipur'
const SCAN_MS = 1800

function parseGrade(grade: string): { value: number; max: number } | null {
  const match = grade.match(/([\d.]+)\s*\/\s*([\d.]+)/)
  if (!match) return null
  const value = Number(match[1])
  const max = Number(match[2])
  return Number.isFinite(value) && Number.isFinite(max) && max > 0 ? { value, max } : null
}

function degreeParts(degree: string): { qualification: string; code: string | null } {
  const [qualification, field] = degree.split(' in ')
  const code = field
    ? field
        .split(' ')
        .filter((word) => !['and', 'of', 'in'].includes(word.toLowerCase()))
        .map((word) => word[0].toUpperCase())
        .join('')
    : ''
  return { qualification, code: code || null }
}

function PhotoPanel({ active }: { active: boolean }) {
  const reduced = useReducedMotion()
  const finePointer = useFinePointer()
  const [scanDone, setScanDone] = useState(false)
  const imgX = useSpring(0, { stiffness: 180, damping: 22 })
  const imgY = useSpring(0, { stiffness: 180, damping: 22 })

  useEffect(() => {
    if (!active || reduced) return
    const id = window.setTimeout(() => setScanDone(true), SCAN_MS)
    return () => window.clearTimeout(id)
  }, [active, reduced])

  const swept = active || reduced
  const sweeping = active && !reduced && !scanDone

  const onPointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || !finePointer || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    imgX.set(-((e.clientX - rect.left) / rect.width - 0.5) * 16)
    imgY.set(-((e.clientY - rect.top) / rect.height - 0.5) * 16)
  }

  const onPointerLeave = () => {
    imgX.set(0)
    imgY.set(0)
  }

  return (
    <TiltCard className="relative mx-auto w-full max-w-xl" maxTilt={6}>
      <div className="gradient-border glass rounded-3xl p-2 shadow-[0_0_50px_rgb(34_211_238/0.18)]">
        <a
          href={education.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${CAMPUS_ALT}. Visit the ${education.shortName} website (opens in a new tab)`}
          className="group relative block aspect-[812/596] overflow-hidden rounded-2xl bg-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: imgX, y: imgY, scale: 1.06 }}>
            <img
              src={assetUrl(education.image)}
              alt=""
              width={812}
              height={596}
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ filter: 'grayscale(1) contrast(1.15) brightness(0.8)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-neon to-violet" style={{ mixBlendMode: 'color' }} />
          </motion.div>

          <div
            className="absolute inset-0"
            style={{
              clipPath: `inset(0 ${swept ? 0 : 100}% 0 0)`,
              transition: reduced ? 'none' : `clip-path ${SCAN_MS}ms ease-in-out`,
            }}
          >
            <motion.div className="absolute inset-0" style={{ x: imgX, y: imgY, scale: 1.06 }}>
              <img
                src={assetUrl(education.image)}
                alt={CAMPUS_ALT}
                width={812}
                height={596}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-y-0 z-[6] w-[2px] bg-neon"
            style={{
              left: `${swept ? 100 : 0}%`,
              opacity: sweeping ? 1 : 0,
              boxShadow: '0 0 24px 8px rgb(34 211 238 / 0.55)',
              transition: `left ${SCAN_MS}ms ease-in-out, opacity 0.4s`,
            }}
          />

          <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 z-[5] opacity-60" />

          <span aria-hidden="true" className="absolute top-3 left-3 z-10 h-6 w-6 border-t-2 border-l-2 border-neon" />
          <span aria-hidden="true" className="absolute top-3 right-3 z-10 h-6 w-6 border-t-2 border-r-2 border-neon" />
          <span aria-hidden="true" className="absolute bottom-3 left-3 z-10 h-6 w-6 border-b-2 border-l-2 border-neon" />
          <span aria-hidden="true" className="absolute right-3 bottom-3 z-10 h-6 w-6 border-r-2 border-b-2 border-neon" />

          <p className="absolute top-4 left-6 z-10 rounded bg-void/75 px-2 py-1 font-mono text-[11px] text-neon">
            CAMPUS.SCAN // JAIPUR
          </p>
          <p className="absolute top-4 right-6 z-10 flex items-center gap-1.5 rounded bg-void/75 px-2 py-1 font-mono text-[11px] text-neon">
            <span aria-hidden="true" className="text-emerald-400 motion-safe:animate-pulse">
              ●
            </span>
            LIVE
          </p>

          <span
            aria-hidden="true"
            className="absolute right-6 bottom-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-void/80 px-3 py-1.5 font-mono text-[11px] text-neon opacity-0 shadow-[0_0_18px_rgb(34_211_238/0.35)] transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            Visit website
            <ExternalLink size={12} />
          </span>
        </a>
      </div>

      <div className="glass absolute bottom-3 left-3 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_0_30px_rgb(34_211_238/0.25)] lg:-bottom-6 lg:-left-6">
        <GraduationCap size={20} className="text-neon" aria-hidden="true" />
        <div>
          <p className="font-display text-sm font-bold text-ink">{education.shortName}</p>
          <p className="flex items-center gap-1 text-xs text-muted">
            <MapPin size={12} aria-hidden="true" />
            {education.location}
          </p>
        </div>
      </div>
    </TiltCard>
  )
}

function YearTrack({ active }: { active: boolean }) {
  const reduced = useReducedMotion()
  const startYear = Number(education.start.slice(0, 4))
  const endYear = Number(education.end.slice(0, 4))
  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i)
  const shown = active || reduced

  return (
    <div className="mt-8">
      <div className="relative flex justify-between">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-[5px] h-px bg-white/10" />
        <div
          aria-hidden="true"
          className="absolute bottom-[5px] left-0 h-[2px] rounded-full bg-gradient-to-r from-neon to-violet"
          style={{ width: shown ? '100%' : '0%', transition: reduced ? 'none' : 'width 1.2s ease-out' }}
        />
        {years.map((year, i) => (
          <div key={year} className="relative z-10 flex flex-col items-center gap-2">
            <span className="font-mono text-[11px] text-muted">{year}</span>
            <span
              className="h-3 w-3 rounded-full border-2 border-neon bg-void"
              style={{
                backgroundColor: shown ? '#22d3ee' : undefined,
                boxShadow: shown ? '0 0 14px #22d3ee' : undefined,
                transition: reduced ? 'none' : 'background-color 0.3s, box-shadow 0.3s',
                transitionDelay: reduced ? '0s' : `${0.2 + i * 0.25}s`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between font-mono text-xs text-muted">
        <span>{formatMonth(education.start)}</span>
        <span>{formatMonth(education.end)}</span>
      </div>
    </div>
  )
}

function CgpaGauge({ value, max, active }: { value: number; max: number; active: boolean }) {
  const reduced = useReducedMotion()
  const radius = 50
  const circumference = 2 * Math.PI * radius
  const fraction = Math.min(1, value / max)
  const shown = active || reduced
  const offset = shown ? circumference * (1 - fraction) : circumference

  return (
    <div className="flex items-center gap-5">
      <div className="relative h-[132px] w-[132px] shrink-0">
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <circle cx={60} cy={60} r={radius} fill="none" stroke="rgb(148 163 184 / 0.12)" strokeWidth={10} />
          <circle
            cx={60}
            cy={60}
            r={radius}
            fill="none"
            stroke="#4ade80"
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 60 60)"
            style={{
              transition: reduced ? 'none' : 'stroke-dashoffset 1.6s ease-out',
              filter: 'drop-shadow(0 0 8px #4ade80)',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-bold text-green-400 [text-shadow:0_0_14px_rgb(74_222_128/0.7)]">{value}</span>
          <span className="font-mono text-[11px] text-muted">/{max}</span>
        </div>
      </div>
      <p className="font-mono text-xs tracking-wider text-green-400 uppercase">CGPA</p>
    </div>
  )
}

export default function Education() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 })
  const grade = parseGrade(education.grade)
  const { qualification, code } = degreeParts(education.degree)
  const startYear = Number(education.start.slice(0, 4))
  const endYear = Number(education.end.slice(0, 4))

  return (
    <section id="education" aria-labelledby="education-title" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <SectionHeading id="education-title" index="07" label="education" title="Where it started" />

      <div ref={ref} className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <PhotoPanel active={inView} />

        <div>
          <h3 className="font-display text-3xl font-bold leading-tight text-ink">{education.degree}</h3>
          <p className="mt-3 text-lg text-red-400">{education.school}</p>

          <YearTrack active={inView} />

          <div className="mt-10 flex flex-wrap items-center gap-6">
            {grade && <CgpaGauge value={grade.value} max={grade.max} active={inView} />}
            <div className="flex flex-wrap gap-3">
              <span className="glass rounded-full px-4 py-2 text-sm text-ink">{endYear - startYear} years</span>
              <span className="glass rounded-full px-4 py-2 text-sm text-ink">
                {code ? `${qualification} · ${code}` : qualification}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
