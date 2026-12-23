import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CredentialResponse, GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google'
import { config } from '../../config'
import styles from './GoogleSignIn.module.css'

interface Props {
  /** 'confirm' asks someone already signed in to prove it is them. */
  mode: 'signin' | 'signup' | 'confirm'
  busy: boolean
  /** False while something else must be done first, such as agreeing to the terms. */
  allowed?: boolean
  onBlocked?: () => void
  onCredential: (response: CredentialResponse) => void
  onError: (message: string) => void
  children?: React.ReactNode
}

/**
 * Google's script is fetched only after someone asks for it. Until then nothing is sent to Google and it
 * sets no cookies, which is why the site needs no cookie banner. Do not load it earlier or turn on One Tap
 * without adding one, and update the cookie policy.
 */
export default function GoogleSignIn({ mode, busy, allowed = true, onBlocked, onCredential, onError, children }: Props) {
  const [asked, setAsked] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const open = asked && allowed

  useEffect(() => {
    if (open) box.current?.focus()
  }, [open])

  if (!config.google.clientId) return null

  return (
    <>
      {mode !== 'confirm' && <div className={styles.divider}><span>or</span></div>}
      <div className={styles.google} ref={box} tabIndex={-1} role="group" aria-label="Google sign-in">
        {open ? (
          <GoogleOAuthProvider
            clientId={config.google.clientId}
            onScriptLoadError={() => {
              setAsked(false)
              onError('Could not reach Google. Check your connection or use a password instead.')
            }}
          >
            <GoogleLogin
              onSuccess={onCredential}
              onError={() => onError('Google sign-in was cancelled or failed. Try again.')}
              theme="filled_black"
              size="large"
              text={mode === 'confirm' ? 'continue_with' : mode === 'signup' ? 'signup_with' : 'signin_with'}
              shape="rectangular"
            />
            <p className={styles.note} role="status">{busy ? (mode === 'confirm' ? 'Checking with Google…' : 'Signing in with Google…') : 'Choose Google’s button to go on'}</p>
          </GoogleOAuthProvider>
        ) : (
          <>
            <button type="button" className={`btn-secondary ${styles.start}`} onClick={() => (allowed ? setAsked(true) : onBlocked?.())}>
              {mode === 'confirm' ? 'Confirm with Google' : mode === 'signup' ? 'Sign up with Google' : 'Sign in with Google'}
            </button>
            <p className={styles.note}>
              {children} This connects to Google, which may set its own cookies. See the <Link to="/cookies">cookie policy</Link>.
            </p>
          </>
        )}
      </div>
    </>
  )
}
