import React from 'react'
import { Link } from 'react-router-dom'
import { Mail as MailIcon } from 'lucide-react'
import { Complaints, Mail, OperatorDetails } from '../../components/LegalPage/LegalPage'
import { email } from '../../config/legal'
import legal from '../../components/LegalPage/LegalPage.module.css'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section className={`page container ${styles.contact}`}>
      <h1>Contact</h1>
      <p className={styles.lead}>
        Questions about Eternivity, your account or one of the apps? Write to us and we will get back to you.
      </p>

      <a className={styles['contact-card']} href={`mailto:${email.general}`}>
        <span className={styles['contact-icon']}>
          <MailIcon size={18} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className={styles['contact-info']}>
          <strong>Email</strong>
          <span>{email.general}</span>
        </span>
      </a>

      <div className={styles.more}>
        <section className={legal.section}>
          <h2>Who runs Eternivity</h2>
          <OperatorDetails />
        </section>
        <section className={legal.section}>
          <h2>Complaints</h2>
          <Complaints />
        </section>
        <section className={legal.section}>
          <h2>Your data</h2>
          <p>
            To see, correct or delete your data, write to <Mail to={email.privacy} />. The{' '}
            <Link to="/privacy">privacy policy</Link> explains your rights.
          </p>
        </section>
        <section className={legal.section}>
          <h2>Trouble using the site</h2>
          <p>
            Eternivity should work with a keyboard, a screen reader and enlarged text. If something gets in your way,
            tell us which page and what you use, and we will help you and fix it.
          </p>
        </section>
      </div>
    </section>
  )
}
