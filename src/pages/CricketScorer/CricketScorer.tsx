import React from 'react'
import { config } from '../../config'
// Same layout as the Password Vault page.
import styles from '../PasswordVault/PasswordVault.module.css'

const features = [
  { icon: '🏏', title: 'Ball-by-ball scoring', desc: 'Runs, extras, free hits, every kind of wicket and super overs, with undo and corrections.' },
  { icon: '📡', title: 'Live links', desc: 'Share a link or QR code. Anyone can follow the score, no account needed.' },
  { icon: '📶', title: 'Works without signal', desc: 'Keep scoring when the connection drops. It is sent once you are back online.' },
  { icon: '🏆', title: 'Teams and tournaments', desc: 'Squads, player figures, points tables with net run rate, and knockouts.' },
]

export default function CricketScorer() {
  return (
    <div className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.iconWrapper}>
          <span className={styles.icon}>🏏</span>
        </div>
        <h1 className={styles.title}>Cricket Scorer</h1>
        <p className={styles.subtitle}>Score your match from the boundary, and let everyone follow along.</p>
        <p className={styles.description}>
          For T5, T10, T20, one-day and custom limited-overs matches. Try it as a guest, or sign in with your
          Eternivity account to keep matches on every device and share them live.
        </p>
        <p>
          <a className="btn-primary" href={config.services.cricketScorer}>Open Cricket Scorer</a>
        </p>
        <div className={styles.previewGrid}>
          {features.map((f) => (
            <div key={f.title} className={styles.previewCard}>
              <span>{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
