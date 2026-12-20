import React from 'react'
import { Mail } from 'lucide-react'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section className={`page container ${styles.contact}`}>
      <h1>Contact</h1>
      <p className={styles.lead}>
        Questions about Eternivity, your account or one of the apps? Write to us and we will get back to you.
      </p>

      <a className={styles['contact-card']} href="mailto:contact@eternivity.com">
        <span className={styles['contact-icon']}>
          <Mail size={18} strokeWidth={1.5} />
        </span>
        <span className={styles['contact-info']}>
          <strong>Email</strong>
          <span>contact@eternivity.com</span>
        </span>
      </a>
    </section>
  )
}
