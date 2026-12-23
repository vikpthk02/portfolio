import { useEffect, useState } from 'react'
import { animate } from 'motion'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useMediaQuery'

interface CountUpProps {
  to: number
  suffix?: string
  duration?: number
}

export default function CountUp({ to, suffix = '', duration = 1.6 }: CountUpProps) {
  const reduced = useReducedMotion()
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.5 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, reduced, to, duration])

  return (
    <span ref={ref}>
      {reduced ? to : value}
      {suffix}
    </span>
  )
}
