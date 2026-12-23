import React from 'react'
import { Box, Lock, MegaphoneOff, Server } from 'lucide-react'
import styles from './About.module.css'

const points = [
  { icon: Box, title: 'One job each', text: 'Every app is small and does a single thing, so there is little to learn' },
  { icon: Lock, title: 'Your data stays yours', text: 'We do not sell it. Scripts on the page cannot read your sign-in cookies, and Password Vault encrypts passwords in your browser' },
  { icon: MegaphoneOff, title: 'No ads', text: 'No adverts and no advertising or tracking cookies. Visits are counted without cookies' },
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
            <p.icon size={18} strokeWidth={1.5} aria-hidden="true" />
            <h2>{p.title}</h2>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
