import { motion } from 'motion/react'
import { Trophy } from 'lucide-react'
import { achievements } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <SectionHeading id="achievements-title" index="06" label="achievements" title="Milestones" />

      <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.12, duration: 0.6, ease: 'easeOut' }}
            whileHover={{ y: -4 }}
            className="group glass relative overflow-hidden rounded-3xl p-6 transition-shadow duration-500 hover:shadow-[0_0_40px_rgb(251_191_36/0.18)]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold shadow-[0_0_22px_rgb(251_191_36/0.35)]">
                <Trophy size={22} aria-hidden="true" />
              </span>
              <p className="font-mono text-xs text-neon">{item.date}</p>
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
