import React, { useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import type { CredentialResponse } from '@react-oauth/google';
import { useAuth } from '../../context/AuthContext';
import GoogleSignIn from '../../components/GoogleSignIn/GoogleSignIn';
import SignupCode from '../../components/SignupCode/SignupCode';
import PasswordStrength from '../../components/PasswordStrength/PasswordStrength';
import { authService } from '../../services/authService';
import { isSafeLocalPath as isValidFrom, isSafeRedirect } from '../../utils/redirect';
import styles from './Register.module.css';

export default function Register() {
  const { isAuthenticated, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rawRedirectUri = searchParams.get('redirect_uri');
  const redirectUri = isSafeRedirect(rawRedirectUri) ? rawRedirectUri : null;
  const from = isValidFrom(searchParams.get('from')) ? searchParams.get('from') : null;

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptsTerms, setAcceptsTerms] = useState(false);
  const [acceptsPrivacy, setAcceptsPrivacy] = useState(false);
  const termsRef = useRef<HTMLInputElement>(null);
  const privacyRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  /** Set once the code is on its way: from then on the page asks for it. */
  const [signupToken, setSignupToken] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Redirect if already authenticated
  if (isAuthenticated) {
    if (redirectUri) {
      window.location.href = redirectUri;
      return null;
    }
    return <Navigate to={from || '/profile'} replace />;
  }

  /** Both boxes must be ticked by hand before an account is made, with a password or with Google. */
  const hasAgreed = (): boolean => {
    if (acceptsTerms && acceptsPrivacy) return true;
    setError('Tick both boxes to create an account');
    (acceptsTerms ? privacyRef : termsRef).current?.focus();
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!hasAgreed()) return;
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setIsLoading(true);
    try {
      setSignupToken(await authService.register(username, email, password));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    if (!credentialResponse.credential) {
      setError('Google Sign-In failed: No credential received');
      return;
    }

    setError('');
    setIsGoogleLoading(true);

    try {
      const result = await googleLogin(credentialResponse.credential);

      if (result && result.status === 'MFA_REQUIRED') {
        navigate('/verify-otp', {
          state: { mfaToken: result.tempToken, identifier: 'Google account', redirectUri, from },
          replace: true,
        });
        return;
      }
      // If SUCCESS, redirect to redirect_uri or let AuthContext handle
      if (redirectUri) {
        window.location.href = redirectUri;
        return;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google Sign-In failed');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  if (signupToken) {
    // Once the code is right the person is signed in, and the check at the top sends them on
    return (
      <SignupCode
        signupToken={signupToken}
        email={email}
        onBack={(reason) => {
          setSignupToken(null);
          setError(reason ?? '');
        }}
      />
    );
  }

  return (
    <section className={styles['auth-page']}>
      <div className={styles['auth-card']}>
        <div className={styles['auth-header']}>
          <h1>Create account</h1>
          <p>One account for every Eternivity app</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {error && <div className={styles['error-message']} role="alert">{error}</div>}

          <div className={styles['form-group']}>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              autoComplete="username"
              minLength={3}
              maxLength={50}
              pattern="[A-Za-z0-9._\-]+"
              title="Letters, digits, dots, dashes and underscores"
              aria-describedby="username-help"
            />
            <p id="username-help" className={styles.help}>3 to 50 letters, digits, dots, dashes or underscores. Other people may see it.</p>
          </div>

          <div className={styles['form-group']}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              autoComplete="email"
              aria-describedby="email-help"
            />
            <p id="email-help" className={styles.help}>We send a code to check it is yours. Also for password resets and the reminders and reports you use</p>
          </div>

          <div className={styles['form-group']}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              autoComplete="new-password"
            />
            <PasswordStrength password={password} />
          </div>

          <div className={styles['form-group']}>
            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              required
              autoComplete="new-password"
            />
          </div>

          <div className={styles.consents}>
            <label className={styles.consent}>
              <input
                ref={termsRef}
                type="checkbox"
                checked={acceptsTerms}
                onChange={(e) => setAcceptsTerms(e.target.checked)}
                required
              />
              <span>
                I am 18 or older and I agree to
                the <a href="/terms" target="_blank" rel="noopener">terms and conditions<span className="sr-only"> (opens in a new tab)</span></a>
              </span>
            </label>
            <label className={styles.consent}>
              <input
                ref={privacyRef}
                type="checkbox"
                checked={acceptsPrivacy}
                onChange={(e) => setAcceptsPrivacy(e.target.checked)}
                required
              />
              <span>
                I consent to Eternivity using my details to run my account and the apps, as described in
                the <a href="/privacy" target="_blank" rel="noopener">privacy policy<span className="sr-only"> (opens in a new tab)</span></a>.
                I can withdraw this at any time
              </span>
            </label>
          </div>

          <button type="submit" className={styles['submit-btn']} disabled={isLoading || isGoogleLoading}>
            {isLoading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        {/* Google Sign-In */}
        <GoogleSignIn
          mode="signup"
          busy={isGoogleLoading}
          allowed={acceptsTerms && acceptsPrivacy}
          onBlocked={hasAgreed}
          onCredential={handleGoogleSuccess}
          onError={setError}
        >
          Tick the two boxes above first.
        </GoogleSignIn>

        <div className={styles['switch-mode']}>
          <span>Already have an account?</span>
          <Link to="/login">Sign in</Link>
        </div>
      </div>
    </section>
  );
}
