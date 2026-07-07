import { useEffect, useState } from 'react'

/** Animates from 0 to `target` once `inView` becomes true. */
export function useCounter(target, inView) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let cur = 0
    const step = Math.max(1, Math.round(target / 40))
    const t = setInterval(() => {
      cur += step
      if (cur >= target) {
        cur = target
        clearInterval(t)
      }
      setCount(cur)
    }, 30)
    return () => clearInterval(t)
  }, [inView, target])

  return count
}
