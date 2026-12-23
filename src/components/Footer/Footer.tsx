import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles['site-footer']}>
      <div className={`container ${styles['footer-content']}`}>
        <p className={styles.copyright}>© {new Date().getFullYear()} Eternivity</p>
        <nav className={styles['footer-links']} aria-label="Footer">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/cookies">Cookies</Link>
          <Link to="/refunds">Refunds</Link>
          <Link to="/safe-usage">Safe usage</Link>
        </nav>
      </div>
    </footer>
  )
}
