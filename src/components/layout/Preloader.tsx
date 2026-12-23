import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const BOOT_LINES = [
  '> initializing VP.OS ...',
  '> loading modules: react, d3, three, gsap',
  '> calibrating neon grid ...',
  '> access granted',
]

const DURATION_MS = 1800

interface PreloaderProps {
  onDone: () => void
}

export default function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const started = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - started) / DURATION_MS) * 100))
      setProgress(pct)
      if (pct < 100) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const doneId = window.setTimeout(onDone, DURATION_MS + 250)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(doneId)
    }
  }, [onDone])

  const visibleLines = BOOT_LINES.filter((_, i) => progress >= (i / BOOT_LINES.length) * 100)

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void px-6"
    >
      <div className="w-full max-w-md font-mono text-sm text-neon">
        <div className="glass rounded-2xl p-6">
          <ul className="min-h-[7rem] space-y-1">
            {visibleLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-neon to-violet shadow-[0_0_16px_rgb(34_211_238/0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-right text-muted">{progress}%</p>
        </div>
      </div>
    </motion.div>
  )
}
