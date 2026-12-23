import React, { useState } from 'react'
import type { User } from '../../types/auth'
import { authService } from '../../services/authService'
import Dialog from '../Dialog/Dialog'
import GoogleSignIn from '../GoogleSignIn/GoogleSignIn'
import profile from '../../pages/Profile/Profile.module.css'
import styles from './DeleteAccount.module.css'

interface Props {
  user: User
  onClose: () => void
  /** Called with the day the account will be erased, as YYYY-MM-DD. */
  onDeleted: (eraseOn: string) => void
}

export default function DeleteAccount({ user, onClose, onDeleted }: Props) {
  const [understood, setUnderstood] = useState(false)
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const codeMissing = !!user.mfaEnabled && code.length !== 6

  const send = async (proof: { password?: string; googleCredential?: string }) => {
    setError('')
    setBusy(true)
    try {
      onDeleted(await authService.deleteAccount({ ...proof, code: user.mfaEnabled ? code : undefined }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your account could not be deleted. Try again.')
      setCode('')
      setBusy(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (user.hasPassword) send({ password })
  }

  return (
    <Dialog
      title="Delete my account"
      description="Your account closes now, in every app. After 14 days it is deleted for good. Until then you can sign in and keep it."
      onClose={() => !busy && onClose()}
    >
      <ul className={styles.list}>
        <li><strong>Expense Tracker:</strong> expenses, income, budgets, goals and receipts</li>
        <li><strong>Password Vault:</strong> every saved password. We cannot recover them, so copy what you need first</li>
        <li><strong>Cricket Scorer:</strong> matches, teams and players. Live links stop working now</li>
        <li><strong>Task Reminder:</strong> your tasks and reminders. Shared lists you own end, and other people keep only their own tasks from them</li>
      </ul>

      <form onSubmit={handleSubmit}>
        {error && <div className={`${profile.message} ${profile.error}`} role="alert">{error}</div>}

        <label className={styles.agree}>
          <input type="checkbox" checked={understood} onChange={(e) => setUnderstood(e.target.checked)} disabled={busy} required />
          <span>I understand that this deletes everything above</span>
        </label>

        {user.hasPassword && (
          <div className={profile['form-group']}>
            <label htmlFor="deletePassword">Your password</label>
            <input
              type="password"
              id="deletePassword"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={busy}
            />
          </div>
        )}

        {user.mfaEnabled && (
          <div className={profile['form-group']}>
            <label htmlFor="deleteCode">Code from your authenticator app</label>
            <input
              type="text"
              id="deleteCode"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              placeholder="6-digit code"
              autoComplete="one-time-code"
              required
              disabled={busy}
            />
          </div>
        )}

        {!user.hasPassword && (
          <GoogleSignIn
            mode="confirm"
            busy={busy}
            allowed={understood && !codeMissing}
            onBlocked={() => setError(understood ? 'Enter the 6-digit code first' : 'Tick the box first')}
            onCredential={(response) =>
              response.credential ? send({ googleCredential: response.credential }) : setError('Google did not confirm it was you. Try again.')
            }
            onError={setError}
          >
            Confirming with Google deletes your account.
          </GoogleSignIn>
        )}

        <div className={profile['modal-actions']}>
          <button type="button" className={`${profile['action-btn']} ${profile.secondary}`} onClick={onClose} disabled={busy}>
            Cancel
          </button>
          {user.hasPassword && (
            <button
              type="submit"
              className={`${profile['action-btn']} ${profile.danger}`}
              disabled={busy || !understood || !password || codeMissing}
            >
              {busy ? 'Deleting…' : 'Delete my account'}
            </button>
          )}
        </div>
      </form>
    </Dialog>
  )
}
