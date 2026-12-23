import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useFinePointer, useReducedMotion } from '../../hooks/useMediaQuery'

const INTERACTIVE = 'a, button, input, textarea, select, label, [data-cursor]'

export default function CursorGlow() {
  const finePointer = useFinePointer()
  const reduced = useReducedMotion()
  const enabled = finePointer && !reduced

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target instanceof Element ? e.target : null
      root.dataset.cursorHover = target?.closest(INTERACTIVE) ? 'true' : 'false'
    }

    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      root.classList.remove('has-custom-cursor')
      delete root.dataset.cursorHover
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon shadow-[0_0_12px_#22d3ee]"
        style={{ x, y }}
      />
      <motion.div
        className="cursor-ring absolute top-0 left-0 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/70 transition-[width,height,background-color] duration-200 [[data-cursor-hover=true]_&]:h-14 [[data-cursor-hover=true]_&]:w-14 [[data-cursor-hover=true]_&]:bg-violet/15"
        style={{ x: ringX, y: ringY }}
      />
    </div>
  )
}
