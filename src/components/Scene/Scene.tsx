import React from 'react'
import { useLocation } from 'react-router-dom'
import styles from './Scene.module.css'

/** Pages that are mostly reading or forms on a wide column get a quieter backdrop. */
const quiet = ['/about', '/contact', '/privacy', '/terms', '/cookies', '/refunds', '/safe-usage', '/profile']

/** The logo's pieces behind reeded glass. It stays put while the page's glass panes scroll over it. */
export default function Scene() {
  const { pathname } = useLocation()
  const tone = quiet.includes(pathname) ? styles.quiet : pathname.startsWith('/services/') ? styles.behindText : ''
  return <div className={`${styles.scene} ${tone}`} aria-hidden="true" />
}
