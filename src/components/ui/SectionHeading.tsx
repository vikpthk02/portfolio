import { motion } from 'motion/react'

interface SectionHeadingProps {
  id: string
  index: string
  label: string
  title: string
}

export default function SectionHeading({ id, index, label, title }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <p className="font-mono text-sm text-neon glow-text">
        {index} <span className="text-muted">//</span> {label}
      </p>
      <h2 id={id} className="mt-3 font-display text-4xl font-bold text-gradient sm:text-5xl">
        {title}
      </h2>
    </motion.div>
  )
}
