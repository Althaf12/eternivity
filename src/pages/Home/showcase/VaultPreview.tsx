import React, { useState } from 'react'
import { Eye, Lock } from 'lucide-react'
import styles from './Showcase.module.css'

const logins = [
  { site: 'github.com', user: 'you@example.com', password: 'river-lamp-91-Quiet' },
  { site: 'Net banking', user: '4471 0928', password: 'Tq8#mL2v!xR4' },
  { site: 'mail.example.com', user: 'you@example.com', password: 'correct.horse.27' },
]

export default function VaultPreview() {
  const [shown, setShown] = useState<string | null>(null)
  const hide = () => setShown(null)

  return (
    <div className={styles.preview}>
      <div className={styles.previewHead}>
        <strong>Logins</strong>
        <span>3 saved</span>
      </div>
      <ul className={styles.list}>
        {logins.map((l) => {
          const visible = shown === l.site
          return (
            <li key={l.site}>
              <span className={styles.siteMark} aria-hidden="true">{l.site[0].toUpperCase()}</span>
              <span className={styles.itemText}>
                <span className={styles.itemTitle}>{l.site}</span>
                <small className={visible ? styles.secret : styles.masked}>
                  {visible ? l.password : '•'.repeat(12)}
                </small>
              </span>
              <button
                type="button"
                className={`${styles.iconButton} ${visible ? styles.iconButtonOn : ''}`}
                aria-label={`Hold to show the password for ${l.site}`}
                onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setShown(l.site) }}
                onPointerUp={hide}
                onPointerCancel={hide}
                onLostPointerCapture={hide}
                onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), setShown(l.site))}
                onKeyUp={hide}
                onBlur={hide}
                onContextMenu={(e) => e.preventDefault()}
              >
                <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>
      <div className={styles.previewFoot}>
        <Lock size={14} strokeWidth={1.75} aria-hidden="true" /> Encrypted in your browser before it is saved
      </div>
    </div>
  )
}
