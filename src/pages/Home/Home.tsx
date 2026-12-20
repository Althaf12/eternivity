import React from 'react'
import styles from './Home.module.css'
import logo from '../../logo/eternivity.webp'
import expenseTrackerLogo from '../../logo/expense_tracker.webp'
import passwordVaultLogo from '../../logo/password_vault.webp'
import cricketScorerLogo from '../../logo/cricket_scorer.svg'
import { useAuth } from '../../context/AuthContext'
import { Link, useLocation } from 'react-router-dom'
import { config } from '../../config'

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  const handleServiceClick = (e: React.MouseEvent<HTMLAnchorElement>, serviceUrl: string) => {
    // With centralized SSO, authentication is handled via HttpOnly cookies
    // set by auth.eternivity.com. No manual token/cookie handling needed.
    // Simply open the service - the browser will automatically include
    // the HttpOnly auth cookies for *.eternivity.com domains.
    e.preventDefault();
    window.open(serviceUrl, '_blank', 'noopener');
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles['hero-inner']}`}>
          <div className={styles['hero-image']}>
            <img src={logo} alt="Eternivity main" />
          </div>
          <div className={styles['hero-copy']}>
            <h1>Eternivity<span className="tm">TM</span></h1>
            <p className={styles.lead}>
              Small, focused web services hosted as subdomains. Simple, fast, and modular.
            </p>
            <p className={styles.lead}>
              Build your digital toolkit with purpose-driven applications.
            </p>
            <div className={styles['hero-cta']}>
              {!isAuthenticated ? (
                <>
                  <Link to={`/register?from=${encodeURIComponent(location.pathname)}`} className="btn-primary">
                    Get Started Free
                  </Link>
                  <Link to={`/login?from=${encodeURIComponent(location.pathname)}`} className="btn-secondary">
                    Sign In
                  </Link>
                </>
              ) : (
                <span className={styles.badge}>
                  👋 Welcome back, {user?.username}!
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <div className={styles['features-grid']}>
            <div className={styles.feature} style={{ '--delay': 1 } as React.CSSProperties}>
              <span className={styles['feature-icon']}>⚡</span>
              <h4>Lightning Fast</h4>
              <p>Optimized for speed and performance across all devices</p>
            </div>
            <div className={styles.feature} style={{ '--delay': 2 } as React.CSSProperties}>
              <span className={styles['feature-icon']}>🔒</span>
              <h4>Privacy First</h4>
              <p>Your data stays secure with end-to-end encryption</p>
            </div>
            <div className={styles.feature} style={{ '--delay': 3 } as React.CSSProperties}>
              <span className={styles['feature-icon']}>🎯</span>
              <h4>Purpose Built</h4>
              <p>Each service does one thing exceptionally well</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.services}>
        <div className="container">
          <h2>Available Services</h2>
          <div className={styles.cards}>
            <article
              className={`${styles.card} ${styles['card-clickable']}`}
              style={{ backgroundImage: `linear-gradient(rgba(10,10,20,0.68), rgba(10,10,20,0.68)), url(${expenseTrackerLogo})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              onClick={() => window.location.href = '/services/expense-tracker'}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && (window.location.href = '/services/expense-tracker')}
            >
              <h3>Expense Tracker</h3>
              <p>Personal expense tracking. Simple, private, and fast. Track your spending habits and manage your budget effectively.</p>
              <a 
                className={styles.btn} 
                href={config.services.expenseTracker}
                onClick={(e) => { e.stopPropagation(); handleServiceClick(e, config.services.expenseTracker); }}
                target="_blank" 
                rel="noopener noreferrer"
              >
                Open Expense Tracker
              </a>
            </article>
            
              <article
                className={`${styles.card} ${styles['card-clickable']}`}
                style={{ backgroundImage: `linear-gradient(rgba(10,10,20,0.68), rgba(10,10,20,0.68)), url(${passwordVaultLogo})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                onClick={() => window.location.href = '/services/password-vault'}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && (window.location.href = '/services/password-vault')}
              >
                <h3>Password Vault</h3>
                <p>Securely store and manage your passwords across services with strong encryption.
                  <br />(App in development)</p>
                <a
                  className={styles.btn}
                  href={config.services.passwordVault}
                  onClick={(e) => { e.stopPropagation(); handleServiceClick(e, config.services.passwordVault); }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Password Vault
                </a>
              </article>

              <article
                className={`${styles.card} ${styles['card-clickable']}`}
                style={{ backgroundImage: `linear-gradient(rgba(10,10,20,0.68), rgba(10,10,20,0.68)), url("${cricketScorerLogo}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                onClick={() => window.location.href = '/services/cricket-scorer'}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && (window.location.href = '/services/cricket-scorer')}
              >
                <h3>Cricket Scorer</h3>
                <p>Score limited-overs cricket ball by ball, even without signal. Share a live link and keep every scorecard.</p>
                <a
                  className={styles.btn}
                  href={config.services.cricketScorer}
                  onClick={(e) => { e.stopPropagation(); handleServiceClick(e, config.services.cricketScorer); }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Cricket Scorer
                </a>
              </article>

              <article className={styles.card}>
              <div className={styles['card-icon']}>📝</div>
              <h3>More Coming Soon</h3>
              <p>We're working on exciting new services. Stay tuned for task managers, note-taking apps, and more!</p>
              <span className={styles.badge}>🚀 Coming Soon</span>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
