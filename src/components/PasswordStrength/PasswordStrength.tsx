import React from 'react'
import styles from './PasswordStrength.module.css'

function score(password: string): number {
  let points = 0
  if (password.length >= 8) points++
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) points++
  if (/\d/.test(password)) points++
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) points++
  return points
}

/** Four bars and the same thing in words, so the colour is never the only sign. */
export default function PasswordStrength({ password }: { password: string }) {
  if (!password) return null
  const points = score(password)
  const level = points <= 1 ? 'weak' : points === 2 ? 'medium' : 'strong'
  return (
    <div className={styles.strength}>
      <div className={styles.bars} aria-hidden="true">
        {[1, 2, 3, 4].map((n) => <div key={n} className={`${styles.bar} ${points >= n ? styles[level] : ''}`} />)}
      </div>
      <p className={styles.text} role="status">
        {password.length < 8 ? 'Too short: use at least 8 characters' : `Password strength: ${level}`}
      </p>
    </div>
  )
}
