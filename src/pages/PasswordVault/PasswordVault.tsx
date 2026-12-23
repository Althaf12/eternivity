import React from 'react'
import { ArrowUpRight, Copy, History, Lock, LogIn, ShieldCheck, Trash2 } from 'lucide-react'
import { config } from '../../config'
import styles from '../ServicePage.module.css'

const features = [
  { icon: ShieldCheck, title: 'Encrypted in your browser', desc: 'Each password is encrypted with AES-256-GCM before it is sent. The server only stores the encrypted text' },
  { icon: Lock, title: 'A master password only you know', desc: 'Your key is derived from it with Argon2id. We never receive the master password itself' },
  { icon: Copy, title: 'Copy in one click', desc: 'Copy a password straight from the list without showing it on screen' },
  { icon: Trash2, title: 'Trash', desc: 'Deleted entries wait in the trash, so a slip of the finger is easy to undo' },
  { icon: History, title: 'Activity log', desc: 'See when entries were added, changed or removed' },
  { icon: LogIn, title: 'One account', desc: 'Sign in with your Eternivity account, then unlock the vault with your master password' },
]

const entries = [
  { site: 'github.com', user: 'alex.dev', dots: '••••••••••' },
  { site: 'mail.example.com', user: 'alex@example.com', dots: '••••••••••••' },
  { site: 'netbanking', user: 'Customer ID 4471', dots: '•••••••••' },
]

export default function PasswordVault() {
  const url = config.services.passwordVault
  return (
    <div className={`container ${styles.page}`}>
      <section className={styles.hero}>
        <div>
          <span className={styles.host}>passwordvault.eternivity.com</span>
          <h1>Your passwords, encrypted before they leave your browser</h1>
          <p className={styles.lead}>
            Password Vault keeps your logins in one place. Everything is encrypted on your device with a key from
            your master password, so what reaches our server is unreadable without it.
          </p>
          <div className={styles.actions}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open Password Vault<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.preview} aria-hidden="true">
          <p className={styles.example}>Example data</p>
          <div className={styles.lockLine}><Lock size={16} strokeWidth={1.5} /> Vault locked</div>
          <ul className={styles.rows}>
            {entries.map((e) => (
              <li key={e.site}>
                <span className={styles.site}>{e.site}<small>{e.user}</small></span>
                <span className={styles.dots}>{e.dots}</span>
                <Copy size={16} strokeWidth={1.5} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <header>
          <h2>How it keeps passwords private</h2>
          <p>If you forget the master password, nobody can recover the vault, including us. Choose one you will remember.</p>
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
