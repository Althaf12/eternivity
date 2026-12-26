import React, { useState } from 'react'
import { Mail } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { authService, SignupEndedError } from '../../services/authService'
import styles from '../../pages/VerifyOtp/VerifyOtp.module.css'
import own from './SignupCode.module.css'

interface Props {
  signupToken: string
  email: string
  /** Back to the form, with a reason when this sign-up cannot go on. */
  onBack: (reason?: string) => void
}

/** The step after the sign-up form: the code we emailed creates the account and signs in. */
export default function SignupCode({ signupToken, email, onBack }: Props) {
  const { completeSignup } = useAuth()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState<null | 'check' | 'send'>(null)

  const run = async (kind: 'check' | 'send', step: () => Promise<void>) => {
    setError('')
    setNotice('')
    setBusy(kind)
    try {
      await step()
    } catch (err) {
      if (err instanceof SignupEndedError) {
        onBack(err.message)
        return
      }
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.')
    }
    setBusy(null)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    void run('check', () => completeSignup(signupToken, code))
  }

  const resend = () =>
    void run('send', async () => {
      await authService.resendSignupCode(signupToken)
      setCode('')
      setNotice('We sent a new code. The one before it no longer works.')
    })

  return (
    <section className={styles['otp-page']}>
      <div className={styles['otp-card']}>
        <div className={styles['otp-icon']}><Mail size={20} strokeWidth={1.5} /></div>

        <div className={styles['otp-header']}>
          <h1>Check your email</h1>
          <p>
            Enter the 6-digit code we sent to <strong className={own.address}>{email}</strong>. If it is not there in a
            minute, look in your spam folder.
          </p>
        </div>

        <form className={styles['otp-form']} onSubmit={submit}>
          {error && <div className={styles['error-message']} role="alert">{error}</div>}
          {notice && <div className={styles['success-message']} role="status">{notice}</div>}

          <input
            className={`${styles['otp-input']} ${own.code}`}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-label="6-digit code from the email"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            autoFocus
            required
          />

          <button type="submit" className={styles['submit-btn']} disabled={busy !== null || code.length !== 6}>
            {busy === 'check' ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <div className={`${styles['otp-footer']} ${own.footer}`}>
          <button type="button" className={styles['back-link']} onClick={resend} disabled={busy !== null}>
            {busy === 'send' ? 'Sending…' : 'Send a new code'}
          </button>
          <button type="button" className={styles['back-link']} onClick={() => onBack()} disabled={busy !== null}>
            Change email
          </button>
        </div>
      </div>
    </section>
  )
}
