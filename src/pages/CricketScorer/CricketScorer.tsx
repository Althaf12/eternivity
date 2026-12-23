import React from 'react'
import { ArrowUpRight, CircleDot, Radio, Trophy, WifiOff } from 'lucide-react'
import { config } from '../../config'
import styles from '../ServicePage.module.css'

const features = [
  { icon: CircleDot, title: 'Ball-by-ball scoring', desc: 'Runs, extras, free hits, every kind of wicket and super overs, with undo and corrections' },
  { icon: Radio, title: 'Live links', desc: 'Share a link or QR code. Anyone can follow the score, no account needed' },
  { icon: WifiOff, title: 'Works without signal', desc: 'Keep scoring when the connection drops. Balls are sent once you are back online' },
  { icon: Trophy, title: 'Teams and tournaments', desc: 'Squads, player figures, points tables with net run rate, and knockouts' },
]

export default function CricketScorer() {
  const url = config.services.cricketScorer
  return (
    <div className={`container ${styles.page}`}>
      <section className={styles.hero}>
        <div>
          <span className={styles.host}>cricket.eternivity.com</span>
          <h1>Score from the boundary, and let everyone follow along</h1>
          <p className={styles.lead}>
            For T5, T10, T20, one-day and custom limited-overs matches. Try it as a guest, or sign in with your
            Eternivity account to keep matches on every device and share them live.
          </p>
          <div className={styles.actions}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open Cricket Scorer<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.preview} aria-hidden="true">
          <p className={styles.example}>Example data</p>
          <div className={styles.score}>
            <div className={styles.scoreTop}>
              <span className={styles.live}>Live</span>
              <span>Lions · 18.3 of 20 overs</span>
            </div>
            <div className={styles.figure}>142/6</div>
            <div className={styles.delta}>Need 17 off 9 balls to beat Tigers’ 158/7</div>
          </div>
          <div className={styles.split}>
            <div><span className={styles.previewLabel}>Striker</span><strong>R. Iyer 48 (31)</strong></div>
            <div><span className={styles.previewLabel}>Bowler</span><strong>K. Shah 3.3–0–27–2</strong></div>
          </div>
          <div className={styles.previewLabel}>This over</div>
          <div className={styles.balls}>
            <span>1</span>
            <span className={styles.four}>4</span>
            <span className={styles.wicket}>W</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <header>
          <h2>What it does</h2>
          <p>Free hits, ties and super overs are handled for you, so you can keep your eyes on the game.</p>
        </header>
        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title}>
              <f.icon size={18} strokeWidth={1.5} />
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
