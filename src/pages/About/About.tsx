import React from 'react'
import { Box, Gauge, Lock, Server } from 'lucide-react'
import styles from './About.module.css'

const points = [
  { icon: Box, title: 'One job each', text: 'Every app is small and does a single thing, so it stays quick to learn and quick to load' },
  { icon: Lock, title: 'Your data stays yours', text: 'Sign-in uses secure, HttpOnly cookies, and Password Vault encrypts passwords in your browser' },
  { icon: Gauge, title: 'Light pages', text: 'No heavy frameworks on the page and no trackers, so screens open fast on a phone' },
  { icon: Server, title: 'Its own address', text: 'Each app runs on its own subdomain of eternivity.com and shares one account' },
]

export default function About() {
  return (
    <section className={`page container ${styles.about}`}>
      <h1>About Eternivity</h1>
      <p className={styles.lead}>
        Eternivity is a small set of web apps, each on its own subdomain and each focused on one job. One account
        signs you in to all of them.
      </p>
      <p className={styles.lead}>
        This site is the front door. It links to every app and holds your account, so you can manage your profile,
        password and two-step sign-in in one place.
      </p>

      <div className={styles['feature-list']}>
        {points.map((p) => (
          <div key={p.title} className={styles['feature-item']}>
            <p.icon size={18} strokeWidth={1.5} />
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
