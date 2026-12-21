import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Bell, Box, Lock, LogIn } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { services, type Service } from '../../config/services'
import styles from './Home.module.css'

const facts = [
  { icon: LogIn, title: 'One account', text: 'Sign in once and every app knows who you are' },
  { icon: Lock, title: 'Encrypted where it matters', text: 'Passwords are encrypted in your browser before they are saved' },
  { icon: Box, title: 'One job each', text: 'Every app is small and does a single thing' },
]

const descriptions: Record<string, string> = {
  'Expense Tracker': 'Record income and spending, plan the month’s bills and see where the money went',
  'Password Vault': 'Keep your passwords in one place, encrypted in your browser before they are saved',
  'Cricket Scorer': 'Score limited-overs cricket ball by ball, even without signal, and share a live link',
  'Task Reminder': 'Keep a list of things to do, get reminded on time, and see what is open each morning',
}

/** A small, true-to-life view of each app, built in code. */
function Preview({ name }: { name: string }) {
  if (name === 'Expense Tracker') {
    return (
      <div className={styles.preview} aria-hidden="true">
        <div className={styles.previewHead}>
          <span>Balance</span>
          <strong>₹55,253</strong>
        </div>
        <ul className={styles.rows}>
          <li><span>Salary</span><span className={styles.plus}>+₹62,000</span></li>
          <li><span>Groceries</span><span>−₹1,240</span></li>
          <li><span>Electricity</span><span>−₹2,399</span></li>
        </ul>
      </div>
    )
  }
  if (name === 'Password Vault') {
    return (
      <div className={styles.preview} aria-hidden="true">
        <ul className={styles.rows}>
          <li><span>github.com</span><span className={styles.dots}>••••••••••</span></li>
          <li><span>mail.google.com</span><span className={styles.dots}>••••••••••••</span></li>
          <li><span>netbanking</span><span className={styles.dots}>•••••••••</span></li>
        </ul>
        <div className={styles.previewFoot}><Lock size={14} strokeWidth={1.5} /> Locked</div>
      </div>
    )
  }
  if (name === 'Task Reminder') {
    return (
      <div className={styles.preview} aria-hidden="true">
        <div className={styles.previewHead}>
          <span>Today</span>
          <span>3 open</span>
        </div>
        <ul className={styles.rows}>
          <li><span>Pay rent</span><span className={styles.late}>Overdue</span></li>
          <li><span>Call the bank</span><span>1:30 PM</span></li>
          <li><span>Renew passport</span><span>Fri</span></li>
        </ul>
        <div className={styles.previewFoot}><Bell size={14} strokeWidth={1.5} /> Morning email at 9:00</div>
      </div>
    )
  }
  return (
    <div className={`${styles.preview} ${styles.pitch}`} aria-hidden="true">
      <div className={styles.previewHead}>
        <span><i className={styles.live} /> Live</span>
        <span>18.3 ov</span>
      </div>
      <ul className={styles.rows}>
        <li><span>Lions</span><strong>142/6</strong></li>
        <li><span>Tigers</span><span>158/7</span></li>
      </ul>
      <div className={styles.previewFoot}>Lions need 17 off 9 balls</div>
    </div>
  )
}

function ServiceCard({ service }: { service: Service }) {
  const navigate = useNavigate()
  // Sessions are HttpOnly cookies on .eternivity.com, so the app simply opens.
  const open = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    window.open(service.url, '_blank', 'noopener')
  }
  return (
    <article
      className={styles.card}
      onClick={() => navigate(service.page)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(service.page)}
    >
      <div className={styles.cardHead}>
        <service.icon size={18} strokeWidth={1.5} />
        <h3>{service.name}</h3>
        {service.status && <span className={styles.status}>{service.status}</span>}
      </div>
      <p>{descriptions[service.name]}</p>
      <Preview name={service.name} />
      <div className={styles.cardFoot}>
        <span className={styles.host}>{service.host}</span>
        <a href={service.url} onClick={open} target="_blank" rel="noopener noreferrer" className={styles.open}>
          Open <ArrowUpRight size={16} strokeWidth={1.5} />
        </a>
      </div>
    </article>
  )
}

export default function Home() {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()
  const from = encodeURIComponent(location.pathname)

  return (
    <div className={styles.home}>
      <section className={`container ${styles.hero}`}>
        <h1>One account for a growing set of everyday apps</h1>
        <p className={styles.lead}>
          Eternivity is a small set of apps that each do one job. Each runs on its own address, and one account
          opens all of them.
        </p>
        {!isAuthenticated ? (
          <div className={styles.actions}>
            <Link to={`/register?from=${from}`} className="btn-primary">Create account</Link>
            <Link to={`/login?from=${from}`} className="btn-secondary">Sign in</Link>
          </div>
        ) : (
          <p className={styles.signedIn}>Signed in as {user?.username}</p>
        )}
      </section>

      <section className={`container ${styles.facts}`} aria-label="How it works">
        {facts.map((f) => (
          <div key={f.title} className={styles.fact}>
            <f.icon size={18} strokeWidth={1.5} />
            <div>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className={`container ${styles.services}`}>
        <h2>Apps</h2>
        <div className={styles.cards}>
          {services.map((s) => <ServiceCard key={s.name} service={s} />)}
        </div>
        <p className={styles.next}>More apps are on the way</p>
      </section>
    </div>
  )
}
