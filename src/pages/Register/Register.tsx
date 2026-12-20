import React, { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { GoogleLogin, CredentialResponse } from '@react-oauth/google';
import { useAuth } from '../../context/AuthContext';
import { config } from '../../config';
import styles from './Register.module.css';

function isValidFrom(path: string | null): path is string {
  if (!path) return false;
  // Must be a relative path starting with '/' but not '//' (protocol-relative URL)
  return path.startsWith('/') && !path.startsWith('//');
}

export default function Register() {
  const { isAuthenticated, register, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectUri = searchParams.get('redirect_uri');
  const from = isValidFrom(searchParams.get('from')) ? searchParams.get('from') : null;

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Redirect if already authenticated
  if (isAuthenticated) {
    if (redirectUri) {
      window.location.href = redirectUri;
      return null;
    }
    return <Navigate to={from || '/profile'} replace />;
  }

  const getPasswordStrength = (pwd: string): number => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) strength++;
    if (/\d/.test(pwd)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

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
      await register(username, email, password);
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

  const handleGoogleError = () => {
    setError('Google Sign-In was cancelled or failed. Please try again.');
  };

  return (
    <section className={styles['auth-page']}>
      <div className={styles['auth-card']}>
        <div className={styles['auth-header']}>
          <h2>Create account</h2>
          <p>One account for every Eternivity app</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {error && <div className={styles['error-message']}>{error}</div>}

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
            />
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
            />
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
            {password && (
              <div className={styles['password-strength']}>
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`${styles['strength-bar']} ${
                      passwordStrength >= level
                        ? passwordStrength <= 1
                          ? styles.weak
                          : passwordStrength <= 2
                          ? styles.medium
                          : styles.strong
                        : ''
                    }`}
                  />
                ))}
              </div>
            )}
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

          <button type="submit" className={styles['submit-btn']} disabled={isLoading || isGoogleLoading}>
            {isLoading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        {/* Google Sign-In */}
        {config.google.clientId && (
          <>
            <div className={styles.divider}>
              <span>or</span>
            </div>

            <div className={styles['google-signin']}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                useOneTap
                theme="filled_black"
                size="large"
                text="signup_with"
                shape="rectangular"
                width="100%"
              />
              {isGoogleLoading && (
                <p className={styles['google-loading']}>Signing in with Google…</p>
              )}
            </div>
          </>
        )}

        <div className={styles['switch-mode']}>
          <span>Already have an account?</span>
          <Link to="/login">Sign in</Link>
        </div>
      </div>
    </section>
  );
}
