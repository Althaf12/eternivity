import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { authService, AccountClosingError } from '../../services/authService'
import { longDate } from '../../utils/date'
import styles from '../../pages/Login/Login.module.css'

interface Props {
  closing: AccountClosingError
  onKept: () => void
  onLeave: () => void
}

/** Shown instead of signing in when the account is waiting to be deleted. */
export default function ClosingNotice({ closing, onKept, onLeave }: Props) {
  const { completeMfaLogin } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const keep = async () => {
    setError('')
    setBusy(true)
    try {
      await authService.keepAccount(closing.closingToken)
      await completeMfaLogin()
      onKept()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your account could not be reopened. Try again.')
      setBusy(false)
    }
  }

  return (
    <section className={styles['auth-page']}>
      <div className={styles['auth-card']}>
        <div className={styles['auth-header']}>
          <h1>Keep your account?</h1>
          <p>
            You asked us to delete it. On {longDate(closing.eraseOn)} it goes for good, with everything saved in every
            app. Keep it and all of it is back as it was.
          </p>
        </div>
        <div className={styles.form}>
          {error && <div className={styles['error-message']} role="alert">{error}</div>}
          <button type="button" className={styles['submit-btn']} onClick={keep} disabled={busy}>
            {busy ? 'Reopening…' : 'Keep my account'}
          </button>
          <button type="button" className="btn-secondary" onClick={onLeave} disabled={busy}>
            Still delete it
          </button>
        </div>
      </div>
    </section>
  )
}
