import React, { useEffect, useRef, useState } from 'react'
import { Plus, Undo2 } from 'lucide-react'
import styles from './Showcase.module.css'

const BASE = 55253
const SALARY = 62000
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`

/** Counts the shown number to its new value; instant when the visitor prefers reduced motion. */
function useCountTo(target: number) {
  const [value, setValue] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const begin = from.current
    if (reduce || begin === target) {
      from.current = target
      setValue(target)
      return
    }
    let frame = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 700)
      const eased = 1 - Math.pow(1 - k, 3)
      const v = begin + (target - begin) * eased
      from.current = v
      setValue(v)
      if (k < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return value
}

export default function MoneyPreview() {
  const [paid, setPaid] = useState(false)
  const balance = useCountTo(paid ? BASE + SALARY : BASE)

  return (
    <div className={styles.preview}>
      <div className={styles.previewHead}>
        <strong>December</strong>
        <span>Balance</span>
      </div>
      <div className={styles.balance} aria-live="polite">{inr(balance)}</div>
      <ul className={styles.ledger}>
        {paid && (
          <li className={styles.enter}><span>Salary</span><span className={styles.plus}>+{inr(SALARY)}</span></li>
        )}
        <li><span>Groceries</span><span>−{inr(1240)}</span></li>
        <li><span>Electricity</span><span>−{inr(2399)}</span></li>
        <li><span>Phone recharge</span><span>−{inr(299)}</span></li>
      </ul>
      <button type="button" className={styles.action} onClick={() => setPaid((p) => !p)}>
        {paid ? <><Undo2 size={16} strokeWidth={1.75} aria-hidden="true" /> Take it out again</> : <><Plus size={16} strokeWidth={1.75} aria-hidden="true" /> Add salary of {inr(SALARY)}</>}
      </button>
    </div>
  )
}
