import { useCallback, useEffect, useState } from 'react'

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Which showcase tab is shown, and whether it still moves on by itself.
 * The tab's progress bar is a CSS animation; when it ends, the caller calls next().
 * Choosing a tab by hand stops the cycle for good. Reduced motion never starts it.
 */
export function useAutoAdvance(count: number) {
  const [index, setIndex] = useState(0)
  const [auto, setAuto] = useState(() => !prefersReducedMotion())
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => query.matches && setAuto(false)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const select = useCallback((i: number) => {
    setAuto(false)
    setIndex(((i % count) + count) % count)
  }, [count])
  const stop = useCallback(() => setAuto(false), [])

  /** Starts or stops the cycle by hand. */
  const toggle = useCallback(() => setAuto((on) => !on), [])

  return { index, auto, toggle, paused, setPaused, next, select, stop }
}
