import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useMediaQuery'

interface TypewriterState {
  word: number
  chars: number
  deleting: boolean
}

export default function Typewriter({ words }: { words: readonly string[] }) {
  const reduced = useReducedMotion()
  const [state, setState] = useState<TypewriterState>({ word: 0, chars: 0, deleting: false })

  useEffect(() => {
    if (reduced) return
    const current = words[state.word] ?? ''
    const typed = !state.deleting && state.chars === current.length
    const erased = state.deleting && state.chars === 0
    const delay = typed ? 1600 : state.deleting ? 40 : 90

    const id = window.setTimeout(() => {
      if (typed) {
        setState((s) => ({ ...s, deleting: true }))
      } else if (erased) {
        setState((s) => ({ word: (s.word + 1) % words.length, chars: 0, deleting: false }))
      } else {
        setState((s) => ({ ...s, chars: s.chars + (s.deleting ? -1 : 1) }))
      }
    }, delay)
    return () => window.clearTimeout(id)
  }, [state, words, reduced])

  const shown = reduced ? (words[0] ?? '') : (words[state.word] ?? '').slice(0, state.chars)

  return (
    <span>
      {shown}
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] animate-pulse bg-neon align-baseline"
      />
    </span>
  )
}
