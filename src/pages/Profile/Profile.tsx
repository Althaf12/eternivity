import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { CircleCheck, KeyRound, LogOut, Package, ShieldCheck } from 'lucide-react';
import { email } from '../../config/legal';
import Dialog from '../../components/Dialog/Dialog';
import DeleteAccount from '../../components/DeleteAccount/DeleteAccount';
import { longDate } from '../../utils/date';
import styles from './Profile.module.css';

export default function Profile() {
  const { user, isAuthenticated, isLoading, logout, refreshUser } = useAuth();
  const [showSetPasswordModal, setShowSetPasswordModal] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [setPasswordError, setSetPasswordError] = useState('');
  const [setPasswordSuccess, setSetPasswordSuccess] = useState('');
  const [isSettingPassword, setIsSettingPassword] = useState(false);

  // Change password state
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changePasswordError, setChangePasswordError] = useState('');
  const [changePasswordSuccess, setChangePasswordSuccess] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // MFA state
  const [mfaStep, setMfaStep] = useState<'idle' | 'loading' | 'qr' | 'success' | 'disable'>('idle');
  const [mfaQrImage, setMfaQrImage] = useState('');
  const [mfaSecret, setMfaSecret] = useState('');
  const [mfaOtp, setMfaOtp] = useState('');
  const [mfaError, setMfaError] = useState('');
  const [mfaLoading, setMfaLoading] = useState(false);

  // Deleting the account
  const [showDelete, setShowDelete] = useState(false);
  const [eraseOn, setEraseOn] = useState('');

  if (eraseOn) {
    return (
      <section className={`page container ${styles['profile-page']}`}>
        <h1>Your account is closed</h1>
        <p className={styles.lead} role="status">
          On {longDate(eraseOn)} it is deleted for good, in every app. To keep it, <Link to="/login">sign in</Link>{' '}
          before then. We have emailed you the date.
        </p>
      </section>
    );
  }

  // Redirect to login if not authenticated
  if (!isLoading && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return (
      <section className={`page container ${styles['profile-page']}`}>
        <p>Loading...</p>
      </section>
    );
  }

  const getInitials = (username: string) => {
    return username.slice(0, 2).toUpperCase();
  };

  // Check if user needs to set password (OAuth user without password)
  const needsPasswordSetup = user && !user.hasPassword && !user.authProviders?.includes('LOCAL');

  const handleResetPassword = () => {
    setOldPassword('');
    setNewPassword('');
    setChangePasswordError('');
    setChangePasswordSuccess('');
    setShowChangePasswordModal(true);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangePasswordError('');
    setChangePasswordSuccess('');

    if (!oldPassword) {
      setChangePasswordError('Please enter your current password');
      return;
    }
    if (newPassword.length < 8) {
      setChangePasswordError('New password must be at least 8 characters long');
      return;
    }

    setIsChangingPassword(true);
    try {
      await authService.changePassword(oldPassword, newPassword);
      setChangePasswordSuccess('Password changed. Sign in again with the new one.');
      setOldPassword('');
      setNewPassword('');
      setTimeout(() => {
        setShowChangePasswordModal(false);
        setChangePasswordSuccess('');
        logout();
      }, 2000);
    } catch (err) {
      setChangePasswordError(err instanceof Error ? err.message : 'Failed to change password');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSetPasswordError('');
    setSetPasswordSuccess('');

    if (password.length < 8) {
      setSetPasswordError('Password must be at least 8 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setSetPasswordError('Passwords do not match');
      return;
    }

    setIsSettingPassword(true);
    try {
      await authService.setPassword(password, confirmPassword);
      setSetPasswordSuccess('Password set. You can now sign in with your email and password.');
      setPassword('');
      setConfirmPassword('');
      // Refresh user data to update hasPassword
      await refreshUser();
      // Close modal after a delay
      setTimeout(() => {
        setShowSetPasswordModal(false);
        setSetPasswordSuccess('');
      }, 2000);
    } catch (err) {
      setSetPasswordError(err instanceof Error ? err.message : 'Failed to set password');
    } finally {
      setIsSettingPassword(false);
    }
  };

  const openSetPasswordModal = () => {
    setPassword('');
    setConfirmPassword('');
    setSetPasswordError('');
    setSetPasswordSuccess('');
    setShowSetPasswordModal(true);
  };

  // ---- MFA Handlers ----
  const handleEnableMfa = async () => {
    setMfaStep('loading');
    setMfaError('');
    try {
      const data = await authService.setupMfa();
      setMfaQrImage(data.qrCodeImage);
      setMfaSecret(data.secret);
      setMfaStep('qr');
    } catch (err) {
      setMfaError(err instanceof Error ? err.message : 'Could not start two-step sign-in setup');
      setMfaStep('idle');
    }
  };

  const handleVerifyMfaSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mfaOtp.length !== 6) {
      setMfaError('Please enter a 6-digit code');
      return;
    }
    setMfaError('');
    setMfaLoading(true);
    try {
      await authService.enableMfa(mfaSecret, mfaOtp);
      setMfaStep('success');
      setMfaOtp('');
      await refreshUser();
    } catch (err) {
      setMfaError(err instanceof Error ? err.message : 'That code did not work. Try the current one');
    } finally {
      setMfaLoading(false);
    }
  };

  const handleDisableMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mfaOtp.length !== 6) {
      setMfaError('Please enter a 6-digit code');
      return;
    }
    setMfaError('');
    setMfaLoading(true);
    try {
      await authService.disableMfa(mfaOtp);
      setMfaStep('idle');
      setMfaOtp('');
      setMfaError('');
      await refreshUser();
    } catch (err) {
      setMfaError(err instanceof Error ? err.message : 'Could not turn off two-step sign-in');
    } finally {
      setMfaLoading(false);
    }
  };

  const resetMfaState = () => {
    setMfaStep('idle');
    setMfaQrImage('');
    setMfaSecret('');
    setMfaOtp('');
    setMfaError('');
  };

  // Get subscription list from user services
  const subscriptions = user?.services ? Object.entries(user.services) : [];

  return (
    <section className={`page container ${styles['profile-page']}`}>
      <h1>Account</h1>
      <p className={styles.lead}>Your details, password, apps and two-step sign-in</p>

      <div className={styles['profile-grid']}>
        {/* Left Column - User Info */}
        <div className={styles['profile-card']}>
          <div className={styles['avatar-section']}>
            <div className={styles['avatar-large']}>
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="" referrerPolicy="no-referrer" />
              ) : (
                user ? getInitials(user.username) : '?'
              )}
            </div>
            <div className={styles['user-info']}>
              <h2>{user?.username}</h2>
              <p>{user?.email}</p>
            </div>
          </div>

          <div className={styles['card-header']}>
            <h2>Details</h2>
          </div>

          <div className={styles['info-row']}>
            <span>Username</span>
            <span>{user?.username}</span>
          </div>
          <div className={styles['info-row']}>
            <span>Email</span>
            <span>{user?.email}</span>
          </div>
          <div className={styles['info-row']}>
            <span>Role</span>
            <span>{user?.role === 'ADMIN' ? 'Admin' : 'User'}</span>
          </div>

          <div className={styles.actions}>
            {needsPasswordSetup ? (
              <button
                className={`${styles['action-btn']} ${styles.primary}`}
                onClick={openSetPasswordModal}
              >
                <KeyRound size={16} strokeWidth={1.5} /> Set password
              </button>
            ) : (
              <button
                className={`${styles['action-btn']} ${styles.primary}`}
                onClick={handleResetPassword}
              >
                <KeyRound size={16} strokeWidth={1.5} /> Change password
              </button>
            )}
            <button
              className={`${styles['action-btn']} ${styles.danger}`}
              onClick={logout}
            >
              <LogOut size={16} strokeWidth={1.5} /> Sign out
            </button>
          </div>
        </div>

        {/* Right Column - Subscriptions */}
        <div className={styles['profile-card']}>
          <div className={styles['card-header']}>
            <h2>Apps</h2>
          </div>

          {subscriptions.length > 0 ? (
            <div className={styles['subscriptions-list']}>
              {subscriptions.map(([name, details]) => {
                // normalize details to an object
                const detailObj = typeof details === 'object' && details !== null
                  ? details
                  : (() => {
                      try {
                        return JSON.parse(String(details));
                      } catch {
                        return { raw: String(details) };
                      }
                    })();

                const plan = (detailObj && (detailObj.plan || detailObj.tier || detailObj.planName)) || 'free';
                const status = (detailObj && (detailObj.status || detailObj.state || detailObj.stateName)) || (detailObj && detailObj.raw ? 'Active' : 'Unknown');
                const isActive = String(status).toLowerCase() === 'active';

                // Extract expiry date from common backend fields and format it
                const expiryRaw = detailObj && (
                  detailObj.expiryDate || detailObj.expiresAt || detailObj.expires_on || detailObj.expiration || detailObj.expires || detailObj.expiry
                );
                let expiryDisplay: string | null = null;
                if (expiryRaw) {
                  const parsed = new Date(String(expiryRaw));
                  expiryDisplay = isNaN(parsed.getTime()) ? String(expiryRaw) : parsed.toLocaleDateString();
                }

                return (
                  <div key={name} className={styles['subscription-item']}>
                    <div className={styles['subscription-info']}>
                      <div className={styles['subscription-icon']}><Package size={16} strokeWidth={1.5} /></div>
                      <div className={styles['subscription-details']}>
                        <h3>{name.replace(/([a-z])([A-Z])/g, '$1 $2')}</h3>
                        <div className={styles['subscription-meta']}>
                          <div className={styles['subscription-line']}>
                            <span className={styles['subscription-plan']}>{String(plan)} plan</span>
                            {expiryDisplay && (
                              <span className={styles['subscription-expiry']}>Expires {expiryDisplay}</span>
                            )}
                          </div>

                          {detailObj && detailObj.raw && (
                            <small className={styles['subscription-raw']}>{String(detailObj.raw)}</small>
                          )}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`${styles['subscription-status']} ${isActive ? styles['status-active'] : styles['status-inactive']}`}
                    >
                      {String(status).charAt(0).toUpperCase() + String(status).slice(1).toLowerCase()}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={styles['no-subscriptions']}>
              <p>No apps yet</p>
              <p>Apps you open with this account appear here</p>
            </div>
          )}
        </div>

        {/* MFA / Two-Factor Authentication */}
        <div className={styles['profile-card']}>
          <div className={styles['card-header']}>
            <h2>Two-step sign-in</h2>
          </div>

          {user?.mfaEnabled ? (
            /* MFA is currently enabled */
            <div className={styles['mfa-section']}>
              <div className={styles['mfa-status-badge']}>
                <span className={styles['mfa-status-dot']} />
                On
              </div>
              <p className={styles['mfa-desc']}>
                Signing in asks for a code from your authenticator app
              </p>

              {mfaStep === 'disable' ? (
                <form onSubmit={handleDisableMfa} className={styles['mfa-form']}>
                  {mfaError && (
                    <div className={`${styles.message} ${styles.error}`} role="alert">{mfaError}</div>
                  )}
                  <div className={styles['form-group']}>
                    <label htmlFor="disableOtp">Enter a code to confirm</label>
                    <input
                      type="text"
                      id="disableOtp"
                      inputMode="numeric"
                      maxLength={6}
                      value={mfaOtp}
                      onChange={(e) => setMfaOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="6-digit code"
                      autoComplete="one-time-code"
                      required
                      disabled={mfaLoading}
                    />
                  </div>
                  <div className={styles['mfa-actions']}>
                    <button
                      type="button"
                      className={`${styles['action-btn']} ${styles.secondary}`}
                      onClick={() => { setMfaStep('idle'); setMfaOtp(''); setMfaError(''); }}
                      disabled={mfaLoading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className={`${styles['action-btn']} ${styles.danger}`}
                      disabled={mfaLoading}
                    >
                      {mfaLoading ? 'Turning off…' : 'Turn off'}
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  className={`${styles['action-btn']} ${styles.danger}`}
                  onClick={() => { setMfaStep('disable'); setMfaOtp(''); setMfaError(''); }}
                >
                  Turn off two-step sign-in
                </button>
              )}
            </div>
          ) : (
            /* MFA is not enabled */
            <div className={styles['mfa-section']}>
              {mfaStep === 'idle' && (
                <>
                  <p className={styles['mfa-desc']}>
                    Ask for a 6-digit code from an authenticator app each time you sign in
                  </p>
                  <button
                    className={`${styles['action-btn']} ${styles.primary}`}
                    onClick={handleEnableMfa}
                  >
                    <ShieldCheck size={16} strokeWidth={1.5} /> Turn on two-step sign-in
                  </button>
                </>
              )}

              {mfaStep === 'loading' && (
                <div className={styles['mfa-loading']}>
                  <p>Setting up…</p>
                </div>
              )}

              {mfaStep === 'qr' && (
                <div className={styles['mfa-setup']}>
                  <p className={styles['mfa-desc']}>
                    Scan this code with your authenticator app, then enter the 6-digit code it shows
                  </p>
                  <div className={styles['mfa-qr']}>
                    <img src={mfaQrImage} alt="QR code for your authenticator app" />
                  </div>
                  {mfaSecret && (
                    <div className={styles['mfa-secret']}>
                      <span>Or enter this key</span>
                      <code>{mfaSecret}</code>
                    </div>
                  )}
                  <form onSubmit={handleVerifyMfaSetup} className={styles['mfa-form']}>
                    {mfaError && (
                      <div className={`${styles.message} ${styles.error}`} role="alert">{mfaError}</div>
                    )}
                    <div className={styles['form-group']}>
                      <label htmlFor="setupOtp">Code</label>
                      <input
                        type="text"
                        id="setupOtp"
                        inputMode="numeric"
                        maxLength={6}
                        value={mfaOtp}
                        onChange={(e) => setMfaOtp(e.target.value.replace(/\D/g, ''))}
                        placeholder="6-digit code"
                      autoComplete="one-time-code"
                        required
                        disabled={mfaLoading}
                      />
                    </div>
                    <div className={styles['mfa-actions']}>
                      <button
                        type="button"
                        className={`${styles['action-btn']} ${styles.secondary}`}
                        onClick={resetMfaState}
                        disabled={mfaLoading}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className={`${styles['action-btn']} ${styles.primary}`}
                        disabled={mfaLoading}
                      >
                        {mfaLoading ? 'Verifying…' : 'Verify and turn on'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {mfaStep === 'success' && (
                <div className={styles['mfa-success']}>
                  <CircleCheck size={20} strokeWidth={1.5} />
                  <h3>Two-step sign-in is on</h3>
                  <p>Next time you sign in, enter the code from your app.</p>
                  <button
                    className={`${styles['action-btn']} ${styles.primary}`}
                    onClick={resetMfaState}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Data and closing the account */}
        <div className={styles['profile-card']}>
          <div className={styles['card-header']}>
            <h2>Your data</h2>
          </div>
          <p className={styles['mfa-desc']}>
            For a copy of your data or a correction, write from {user?.email} and we answer within 30 days. You can
            delete your account in every app yourself. The <Link to="/privacy">privacy policy</Link> has the details.
          </p>
          <div className={styles.actions}>
            <a className={`${styles['action-btn']} ${styles.secondary}`} href={`mailto:${email.privacy}?subject=${encodeURIComponent('Copy or correction of my data')}`}>
              Ask for a copy or correction
            </a>
            <button className={`${styles['action-btn']} ${styles.danger}`} onClick={() => setShowDelete(true)}>
              Delete my account
            </button>
          </div>
        </div>
      </div>

      {showDelete && user && (
        <DeleteAccount
          user={user}
          onClose={() => setShowDelete(false)}
          onDeleted={(day) => {
            setShowDelete(false);
            setEraseOn(day);
            refreshUser(); // The session is over: this signs the page out
          }}
        />
      )}

      {/* Change Password Modal */}
      {showChangePasswordModal && (
        <Dialog
          title="Change password"
          description="Enter your current password, then the new one."
          onClose={() => setShowChangePasswordModal(false)}
        >

            <form onSubmit={handleChangePassword}>
              {changePasswordError && (
                <div className={`${styles.message} ${styles.error}`} role="alert">{changePasswordError}</div>
              )}
              {changePasswordSuccess && (
                <div className={`${styles.message} ${styles.success}`} role="status">{changePasswordSuccess}</div>
              )}

              <div className={styles['form-group']}>
                <label htmlFor="oldPassword">Current password</label>
                <input
                  type="password"
                  id="oldPassword"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  disabled={isChangingPassword}
                />
              </div>

              <div className={styles['form-group']}>
                <label htmlFor="changeNewPassword">New password</label>
                <input
                  type="password"
                  id="changeNewPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  required
                  minLength={8}
                  disabled={isChangingPassword}
                />
              </div>

              <div className={styles['modal-actions']}>
                <button
                  type="button"
                  className={`${styles['action-btn']} ${styles.secondary}`}
                  onClick={() => setShowChangePasswordModal(false)}
                  disabled={isChangingPassword}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`${styles['action-btn']} ${styles.primary}`}
                  disabled={isChangingPassword}
                >
                  {isChangingPassword ? 'Saving…' : 'Change password'}
                </button>
              </div>
            </form>
        </Dialog>
      )}

      {/* Set Password Modal */}
      {showSetPasswordModal && (
        <Dialog
          title="Set a password"
          description="Add a password so you can also sign in with your email, not only with Google."
          onClose={() => setShowSetPasswordModal(false)}
        >
            
            <form onSubmit={handleSetPassword}>
              {setPasswordError && (
                <div className={`${styles.message} ${styles.error}`} role="alert">{setPasswordError}</div>
              )}
              {setPasswordSuccess && (
                <div className={`${styles.message} ${styles.success}`} role="status">{setPasswordSuccess}</div>
              )}

              <div className={styles['form-group']}>
                <label htmlFor="newPassword">New password</label>
                <input
                  type="password"
                  id="newPassword"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  required
                  minLength={8}
                  disabled={isSettingPassword}
                />
              </div>

              <div className={styles['form-group']}>
                <label htmlFor="confirmNewPassword">Confirm password</label>
                <input
                  type="password"
                  id="confirmNewPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  required
                  minLength={8}
                  disabled={isSettingPassword}
                />
              </div>

              <div className={styles['modal-actions']}>
                <button
                  type="button"
                  className={`${styles['action-btn']} ${styles.secondary}`}
                  onClick={() => setShowSetPasswordModal(false)}
                  disabled={isSettingPassword}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`${styles['action-btn']} ${styles.primary}`}
                  disabled={isSettingPassword}
                >
                  {isSettingPassword ? 'Saving…' : 'Set password'}
                </button>
              </div>
            </form>
        </Dialog>
      )}
    </section>
  );
}
