import React, { useState } from 'react'
import { Bell, Check, Mail } from 'lucide-react'
import styles from './Showcase.module.css'

const initial = [
  { id: 1, title: 'Pay the electricity bill', when: 'Yesterday', overdue: true, bell: false, done: false },
  { id: 2, title: 'Call the bank about the card', when: 'Today, 1:30 PM', overdue: false, bell: true, done: false },
  { id: 3, title: 'Renew passport', when: 'Fri 3 Jan', overdue: false, bell: false, done: false },
]

export default function TasksPreview() {
  const [tasks, setTasks] = useState(initial)
  const open = tasks.filter((t) => !t.done).length
  const toggle = (id: number) => setTasks((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  return (
    <div className={styles.preview}>
      <div className={styles.previewHead}>
        <strong>Today</strong>
        <span aria-live="polite">{open === 0 ? 'All done' : `${open} open`}</span>
      </div>
      <ul className={styles.list}>
        {tasks.map((t) => (
          <li key={t.id} className={t.done ? styles.isDone : undefined}>
            <button
              type="button"
              className={styles.check}
              aria-pressed={t.done}
              aria-label={t.done ? `Mark “${t.title}” as not done` : `Mark “${t.title}” as done`}
              onClick={() => toggle(t.id)}
            >
              <Check size={12} strokeWidth={3} aria-hidden="true" />
            </button>
            <span className={styles.itemText}>
              <span className={styles.itemTitle}>{t.title}</span>
              <small className={t.overdue && !t.done ? styles.late : undefined}>
                {t.bell && <Bell size={12} strokeWidth={2} aria-hidden="true" />}
                {t.overdue && !t.done ? `Overdue, ${t.when.toLowerCase()}` : t.when}
              </small>
            </span>
          </li>
        ))}
      </ul>
      <div className={styles.previewFoot}>
        <Mail size={14} strokeWidth={1.75} aria-hidden="true" /> What’s still open is emailed to you at 9:00
      </div>
    </div>
  )
}
