import type { ReactNode } from 'react'
import { motion, useSpring } from 'motion/react'
import { useReducedMotion } from '../../hooks/useMediaQuery'

interface MagneticProps {
  children: ReactNode
  strength?: number
}

export default function Magnetic({ children, strength = 0.3 }: MagneticProps) {
  const reduced = useReducedMotion()
  const x = useSpring(0, { stiffness: 250, damping: 18, mass: 0.4 })
  const y = useSpring(0, { stiffness: 250, damping: 18, mass: 0.4 })

  if (reduced) return <>{children}</>

  return (
    <motion.div
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - rect.left - rect.width / 2) * strength)
        y.set((e.clientY - rect.top - rect.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
