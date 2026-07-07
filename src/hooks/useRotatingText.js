import { useEffect, useState } from 'react'

/**
 * Cycles through `words`, crossfading the whole word in/out — no per-character
 * typing, so it never gets caught mid-word (e.g. in a screenshot).
 */
export function useRotatingText(words, holdMs = 2200, fadeMs = 400) {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let fadeOutTimer
    const holdTimer = setInterval(() => {
      setVisible(false)
      fadeOutTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length)
        setVisible(true)
      }, fadeMs)
    }, holdMs)

    return () => {
      clearInterval(holdTimer)
      clearTimeout(fadeOutTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { word: words[index], visible, fadeMs }
}
