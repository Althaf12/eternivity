import React from 'react'
import { ArrowUpRight, Bell, CalendarClock, ListChecks, Mail } from 'lucide-react'
import { config } from '../../config'
import styles from '../ServicePage.module.css'

const features = [
  { icon: ListChecks, title: 'Tasks with a due time', desc: 'Notes, priority and a due date, with overdue tasks marked so they stand out' },
  { icon: Bell, title: 'Reminders that wait for you', desc: 'Several reminders per task. Each one stays until you dismiss it or finish the task' },
  { icon: Mail, title: 'A morning email', desc: 'At 9:00 your time, a short list of what is still open. Turn it off whenever you like' },
  { icon: CalendarClock, title: 'Your time zone', desc: 'Times follow the zone your browser is in, so reminders arrive when you expect them' },
]

export default function TaskReminder() {
  const url = config.services.taskReminder
  return (
    <div className={`container ${styles.page}`}>
      <section className={styles.hero}>
        <div>
          <span className={styles.host}>tasks.eternivity.com</span>
          <h1>Write it down once, and be reminded at the right moment</h1>
          <p className={styles.lead}>
            A short list of things to do, with due times and reminders. Sign in with your Eternivity account and
            your tasks are on every device.
          </p>
          <div className={styles.actions}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open Task Reminder<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.preview} aria-hidden="true">
          <p className={styles.example}>Example data</p>
          <div className={styles.lockLine}>
            <Bell size={16} strokeWidth={1.5} /> Call the bank · due 1:30 PM
          </div>
          <ul className={styles.rows}>
            <li>
              <span className={styles.site}>Pay rent<small className={styles.overdue}>Overdue · yesterday</small></span>
            </li>
            <li>
              <span className={styles.site}>Call the bank<small>Today 1:30 PM</small></span>
            </li>
            <li>
              <span className={styles.site}>Renew passport<small>Fri 3 Jan</small></span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <header>
          <h2>What it does</h2>
          <p>Small on purpose: a list, a time, and a nudge when it matters.</p>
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
