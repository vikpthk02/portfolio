import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useMediaQuery'

const CHARS = '!<>-_\\/[]{}=+*^?#'
const STEPS = 22

export default function ScrambleText({ text }: { text: string }) {
  const reduced = useReducedMotion()
  const [output, setOutput] = useState(text)

  useEffect(() => {
    if (reduced) return
    let frame = 0
    const id = window.setInterval(() => {
      frame += 1
      const revealed = Math.floor((frame / STEPS) * text.length)
      if (frame >= STEPS) {
        window.clearInterval(id)
        setOutput(text)
        return
      }
      setOutput(
        text
          .split('')
          .map((char, i) =>
            i < revealed || char === ' ' ? char : CHARS[Math.floor(Math.random() * CHARS.length)],
          )
          .join(''),
      )
    }, 45)
    return () => window.clearInterval(id)
  }, [text, reduced])

  return <span aria-label={text}>{output}</span>
}
