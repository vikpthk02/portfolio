import { motion } from 'motion/react'
import { MapPin, Briefcase, GraduationCap, Sparkles } from 'lucide-react'
import { profile } from '../../data/profile'
import { assetUrl } from '../../lib/assets'
import { formatRange } from '../../lib/format'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'

const { education } = profile

export default function About() {
  const facts = [
    { icon: MapPin, label: 'Location', value: profile.location },
    { icon: Briefcase, label: 'Experience', value: `${profile.experienceYears} years` },
    { icon: Sparkles, label: 'Current role', value: profile.currently },
    {
      icon: GraduationCap,
      label: 'Education',
      value: `${education.degree}, ${education.school}`,
      meta: `${formatRange(education.start, education.end)} · ${education.grade}`,
    },
  ]

  return (
    <section id="about" aria-labelledby="about-title" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <SectionHeading id="about-title" index="01" label="about" title="About me" />

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <TiltCard className="mx-auto w-full max-w-sm">
          <div className="relative rounded-3xl bg-gradient-to-br from-neon to-violet p-[2px] shadow-[0_0_50px_rgb(139_92_246/0.35)]">
            <div className="relative overflow-hidden rounded-[22px] bg-panel">
              <img
                src={assetUrl('profile.jpg')}
                alt={`Portrait of ${profile.name}`}
                width={800}
                height={1000}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 h-24 animate-pulse bg-gradient-to-b from-neon/20 to-transparent" />
            </div>
          </div>
        </TiltCard>

        <div className="space-y-6">
          {profile.about.map((paragraph, i) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="text-lg leading-relaxed text-muted"
            >
              {paragraph}
            </motion.p>
          ))}

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {facts.map((fact, i) => (
              <motion.li
                key={fact.label}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass gradient-border rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 text-xs tracking-wider text-neon uppercase">
                  <fact.icon size={14} aria-hidden="true" />
                  {fact.label}
                </div>
                <p className="mt-2 text-sm font-medium text-ink">{fact.value}</p>
                {fact.meta && <p className="mt-1 text-xs text-muted">{fact.meta}</p>}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
