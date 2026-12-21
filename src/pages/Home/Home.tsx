import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, KeyRound } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { services } from '../../config/services'
import Showcase from './showcase/Showcase'
import styles from './Home.module.css'

const details: Record<string, { color: string; line: string }> = {
  'Task Reminder': { color: 'var(--app-tasks)', line: 'Keep a list, get reminded on time, and see what is still open each morning' },
  'Password Vault': { color: 'var(--app-vault)', line: 'Your passwords in one place, encrypted in your browser before they are saved' },
  'Cricket Scorer': { color: 'var(--app-cricket)', line: 'Score limited-overs matches ball by ball, even without signal, and share a live link' },
  'Expense Tracker': { color: 'var(--app-money)', line: 'Record income and spending, plan the month’s bills and see where the money went' },
}

export default function Home() {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()
  const from = encodeURIComponent(location.pathname)

  return (
    <div className={styles.home}>
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroText}>
          <h1>Small apps for the everyday things, behind one sign-in</h1>
          <p className={styles.lead}>
            Track money, keep passwords, score a match and remember what is due. Each app does one job and opens
            with the same Eternivity account.
          </p>
          {!isAuthenticated ? (
            <div className={styles.actions}>
              <Link to={`/register?from=${from}`} className="btn-primary">Create a free account</Link>
              <Link to={`/login?from=${from}`} className="btn-secondary">Sign in</Link>
            </div>
          ) : (
            <p className={styles.signedIn}>Signed in as {user?.username}. Pick an app below to open it.</p>
          )}
        </div>
        <div className={styles.heroShowcase}>
          <Showcase />
        </div>
      </section>

      <section className={`container ${styles.apps}`} aria-labelledby="apps-heading">
        <h2 id="apps-heading">The apps</h2>
        <div className={styles.tiles}>
          {services.map((s) => {
            const d = details[s.name]
            return (
              <article key={s.name} className={styles.tile} style={{ '--app': d?.color } as React.CSSProperties}>
                <span className={styles.tileMark} aria-hidden="true"><s.icon size={18} strokeWidth={1.75} /></span>
                <h3><Link to={s.page} className={styles.tileLink}>{s.name}</Link></h3>
                <span className={styles.host}>{s.host}</span>
                <p>{d?.line ?? s.summary}</p>
                <div className={styles.tileFoot}>
                  <span className={styles.more}>About this app</span>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={styles.open}>
                    Open <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className={`container ${styles.oneKey}`}>
        <KeyRound size={20} strokeWidth={1.75} aria-hidden="true" />
        <p>
          <strong>One account opens all of them.</strong> Sign in once on eternivity.com and every app already knows
          you. Signing out here signs you out everywhere.
        </p>
      </section>
    </div>
  )
}
