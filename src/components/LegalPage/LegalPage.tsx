import React from 'react'
import { email, operator, policiesUpdated } from '../../config/legal'
import styles from './LegalPage.module.css'

export interface LegalSection {
  id: string
  title: string
  body: React.ReactNode
}

/** The shape every policy shares: what it is, when it changed, a list of contents, then the sections. */
export default function LegalPage({ title, intro, sections }: { title: string; intro: React.ReactNode; sections: LegalSection[] }) {
  return (
    <article className={`page container ${styles.policy}`}>
      <h1>{title}</h1>
      <p className={styles.updated}>Last updated {policiesUpdated}</p>
      <p className={styles.intro}>{intro}</p>

      <nav className={styles.contents} aria-labelledby="contents-heading">
        <h2 id="contents-heading">On this page</h2>
        <ul>
          {sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}
        </ul>
      </nav>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className={styles.section} aria-labelledby={`${s.id}-heading`}>
          <h2 id={`${s.id}-heading`}>{s.title}</h2>
          {s.body}
        </section>
      ))}
    </article>
  )
}

export function Mail({ to }: { to: string }) {
  return <a href={`mailto:${to}`}>{to}</a>
}

export function Table({ label, head, rows }: { label: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className={styles.tableScroll} role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

/** Who runs Eternivity. Shows only the details that config/legal.ts holds. */
export function OperatorDetails() {
  const rows: [string, React.ReactNode][] = [
    ['Name', operator.legalName ? `${operator.legalName}, an individual who runs Eternivity` : 'Eternivity'],
  ]
  if (operator.registration) rows.push(['Registration', operator.registration])
  if (operator.address) rows.push(['Address', operator.address])
  if (operator.phone) rows.push(['Phone', <a href={`tel:${operator.phone.replace(/[^+\d]/g, '')}`}>{operator.phone}</a>])
  rows.push(['Email', <Mail to={email.general} />], ['Website', 'eternivity.com'])
  return <dl>{rows.map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
}

/** The same complaint route on every page that mentions one. */
export function Complaints() {
  return (
    <>
      <p>
        {operator.grievanceOfficer
          ? <>Our grievance officer is <strong>{operator.grievanceOfficer}</strong>. Write to <Mail to={email.general} /></>
          : <>Write to <Mail to={email.general} /></>}
        {' '}with “Complaint” in the subject. Say what happened and, if it is about something someone shared, include the link.
      </p>
      <p>We confirm that we have your complaint within 24 hours and aim to settle it within 7 days.</p>
    </>
  )
}
