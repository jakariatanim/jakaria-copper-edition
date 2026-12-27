import { useEffect, useState } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

interface ScrambleTextProps {
  text: string
  className?: string
}

export function ScrambleText({ text, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplay(text)
      return
    }

    let iteration = 0
    const interval = window.setInterval(() => {
      iteration += 1
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' '
          if (idx < iteration) return char
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')

      setDisplay(next)
      if (iteration >= text.length) {
        window.clearInterval(interval)
        setDisplay(text)
      }
    }, 28)

    return () => window.clearInterval(interval)
  }, [text])

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{display}</span>
    </span>
  )
}
