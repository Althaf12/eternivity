import React, { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { services } from '../../config/services'
import Stage from './stage/Stage'
import MoneyDemo from './demos/MoneyDemo'
import VaultDemo from './demos/VaultDemo'
import CricketDemo from './demos/CricketDemo'
import TasksDemo from './demos/TasksDemo'
import AccountDemo from './demos/AccountDemo'
import demo from './demos/Demo.module.css'
import styles from './Home.module.css'

/** One chapter per app, in the order of `services`. `stage` is the logo's number in stage/shader.ts. */
const chapters = [
  {
    id: 'money', stage: 1, color: '#8cc63a', art: '/logo/expense_tracker.webp', Demo: MoneyDemo,
    title: 'Know where every rupee went',
    text: 'Add what you earn and spend, plan the month’s bills, and see each category fill up. Bring in an HDFC statement as a PDF, or take everything out as Excel.',
    guest: 'Try it as a guest first, with demo data and no account.',
  },
  {
    id: 'vault', stage: 2, color: '#5b8cff', art: '/logo/password_vault.webp', Demo: VaultDemo,
    title: 'Locked before it leaves your browser',
    text: 'Each password is encrypted on your device with a key made from your master password. Our server only ever holds the scrambled version.',
    guest: 'Only you know the master password. We can’t reset it, so pick one you’ll remember.',
  },
  {
    id: 'cricket', stage: 3, color: '#ff6a5c', art: '/logo/cricket-scorer.webp', Demo: CricketDemo,
    title: 'You score it, everyone follows it',
    text: 'Tap each ball as it happens, from T5 to one-day matches. Free hits and super overs are worked out for you, and scoring carries on when the signal drops.',
    guest: 'Score as a guest on your own phone. Sign in to share a live link.',
  },
  {
    id: 'tasks', stage: 4, color: '#2bbfa9', art: '/logo/task-reminder.webp', Demo: TasksDemo,
    title: 'Write it down once, then forget it',
    text: 'Give a task a time and it comes back to you when it matters, with several reminders if one isn’t enough.',
    guest: 'Your list follows you to every device you sign in on.',
  },
]

const facts = [
  { title: 'Free', text: 'All four apps, with nothing to pay and no card to enter' },
  { title: 'No ads, no trackers', text: 'The only cookies are the ones that keep you signed in' },
  { title: 'Two-step sign-in', text: 'Turn on a 6-digit code from your authenticator app for every app at once' },
  { title: 'Nothing to install', text: 'Each app runs in the browser on your phone, tablet or computer' },
]

const questions = [
  { q: 'Do I need an account to look around?', a: <>No. Expense Tracker and Cricket Scorer both have a guest mode. Password Vault and Task Reminder need an account, because they keep things for you between visits.</> },
  { q: 'What happens if I forget my master password?', a: <>Nobody can open the vault without it, including us. That is the price of keeping it private. Your Eternivity password is separate, and that one you can reset.</> },
  { q: 'Can I score a match with no signal?', a: <>Yes. Open Cricket Scorer before you leave for the ground. Every ball is kept on your phone and sent when you are back online.</> },
  { q: 'What do you do with my data?', a: <>It is there to run the apps for you, and we do not sell it. You can ask for a copy or have it deleted from your account page. The <Link to="/privacy">privacy policy</Link> has the details.</> },
]

export default function Home() {
  const { isAuthenticated, user } = useAuth()
  const root = useRef<HTMLDivElement>(null)
  const [drawn, setDrawn] = useState(false)
  const ready = useCallback((ok: boolean) => setDrawn(ok), [])

  const jump = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = document.getElementById(id)
    target?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' })
    target?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
  }

  return (
    <div className={`${styles.home} ${drawn ? styles.drawn : ''}`} ref={root}>
      <Stage root={root} onReady={ready} />

      <section className={styles.hero}>
        <div className={styles.heroStage} data-stage="0" data-turn="-0.2" data-reed="1" />
        <div className={styles.heroText}>
          <h1>Four small apps for everyday life</h1>
          <p className={styles.lead}>
            Track your money, lock away passwords, score a match and remember what’s due. One free account opens all
            of them.
          </p>
          {isAuthenticated ? (
            <p className={styles.signedIn}>Signed in as {user?.username}. Pick an app to open it.</p>
          ) : (
            <div className={styles.actions}>
              <Link to="/register?from=%2F" className="btn-primary">Create a free account</Link>
              <a href="#money" className="btn-secondary" onClick={(e) => jump(e, 'money')}>Try them on this page</a>
            </div>
          )}
        </div>
        <nav className={styles.launcher} aria-label="The apps">
          {services.map((s, i) => {
            const inner = (
              <>
                <img src={s.logo} alt="" width={40} height={40} />
                <span><strong>{s.name}</strong><small>{s.summary}</small></span>
                {isAuthenticated
                  ? <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                  : <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" />}
              </>
            )
            return isAuthenticated
              ? <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{inner}<span className="sr-only"> (opens in a new tab)</span></a>
              : <a key={s.name} href={`#${chapters[i].id}`} onClick={(e) => jump(e, chapters[i].id)}>{inner}</a>
          })}
        </nav>
      </section>

      {services.map((s, i) => {
        const c = chapters[i]
        return (
          <section
            key={c.id} id={c.id} aria-labelledby={`${c.id}-title`}
            className={`${styles.chapter} ${i % 2 ? styles.flip : ''}`} style={{ '--app': c.color } as React.CSSProperties}
          >
            <div className={styles.stageSpot}>
              <div className={styles.stageBox} data-stage={c.stage} data-turn={i % 2 ? 0.06 : -0.06}>
                {!drawn && <img src={c.art} alt="" width={420} height={420} loading="lazy" />}
              </div>
            </div>
            <div className={styles.words}>
              <h2 id={`${c.id}-title`} tabIndex={-1}>{c.title}</h2>
              <p>{c.text}</p>
              <div className={demo.window} role="group" aria-label={`Try ${s.name}`}>
                <div className={demo.bar}>
                  <img src={s.logo} alt="" width={24} height={24} loading="lazy" />
                  <strong>{s.name}</strong>
                  <span>Example, try it</span>
                </div>
                <c.Demo />
              </div>
              <div className={styles.go}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Open {s.name}<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <Link to={s.page} className="btn-secondary">See all it does<span className="sr-only">: {s.name}</span></Link>
              </div>
              <p className={styles.guest}>{c.guest}</p>
            </div>
          </section>
        )
      })}

      <section className={styles.one} aria-labelledby="account-title">
        <div className={styles.oneBox} data-stage="0" data-turn="0">
          {!drawn && <img src="/logo/logo.webp" alt="" width={320} height={320} loading="lazy" />}
        </div>
        <h2 id="account-title">One sign-in opens all four</h2>
        <p>Sign in here and every app already knows you. Sign out, and you’re signed out of all of them in this browser.</p>
        <AccountDemo />
      </section>

      <section className={styles.facts} aria-label="What you can count on">
        {facts.map((f) => (
          <div key={f.title}>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section className={styles.asked} aria-labelledby="asked-title">
        <h2 id="asked-title">Good to know</h2>
        <div>
          {questions.map((x) => (
            <details key={x.q}>
              <summary>{x.q}<ChevronDown size={20} strokeWidth={1.75} aria-hidden="true" /></summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </section>

      {!isAuthenticated && (
        <section className={styles.end}>
          <h2>Start with whichever one you need today</h2>
          <Link to="/register?from=%2F" className="btn-primary">Create a free account</Link>
        </section>
      )}
    </div>
  )
}
