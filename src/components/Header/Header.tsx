import React, { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, LogOut, Menu, User, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { services } from '../../config/services'
import { LogoMark } from '../Logo/Logo'
import styles from './Header.module.css'

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth()
  const location = useLocation()
  const [showDropdown, setShowDropdown] = useState(false)
  const [showServices, setShowServices] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)

  // Close menus when clicking outside them
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setShowServices(false)
      }
    }
    // Escape closes the open menu and puts focus back on the button that opened it
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      for (const menu of [dropdownRef.current, servicesRef.current]) {
        if (menu?.contains(document.activeElement)) menu.querySelector('button')?.focus()
      }
      setShowDropdown(false)
      setShowServices(false)
      setShowMenu(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  // A new page closes every menu
  useEffect(() => {
    setShowMenu(false)
    setShowServices(false)
    setShowDropdown(false)
  }, [location.pathname])

  const handleLogout = () => {
    setShowDropdown(false)
    logout()
  }

  const initials = (username: string) => username.slice(0, 2).toUpperCase()
  const from = encodeURIComponent(location.pathname)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="Eternivity home">
          <LogoMark />
          <span>Eternivity</span>
        </Link>

        <nav className={`${styles.nav} ${showMenu ? styles.navOpen : ''}`} aria-label="Main">
          <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : '')}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? styles.active : '')}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? styles.active : '')}>Contact</NavLink>
          <div className={styles.services} ref={servicesRef}>
            <button
              className={styles.servicesBtn}
              onClick={() => setShowServices(!showServices)}
              aria-expanded={showServices}
            >
              Services
              <ChevronDown size={16} strokeWidth={1.5} className={showServices ? styles.caretOpen : ''} />
            </button>
            {showServices && (
              <div className={styles.menu}>
                {services.map((s) => (
                  <Link key={s.page} to={s.page} className={styles.serviceItem} onClick={() => setShowServices(false)}>
                    <img src={s.logo} alt="" width={24} height={24} />
                    <span>
                      <strong>{s.name}</strong>
                      <small>{s.host}</small>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          {!isAuthenticated && (
            <>
              <Link to={`/login?from=${from}`} className={styles.mobileOnly}>Sign in</Link>
              <Link to={`/register?from=${from}`} className={styles.mobileOnly}>Create account</Link>
            </>
          )}
        </nav>

        <div className={styles.end}>
          {!isAuthenticated ? (
            <>
              <Link to={`/login?from=${from}`} className={styles.signIn}>Sign in</Link>
              <Link to={`/register?from=${from}`} className={styles.cta}>Create account</Link>
            </>
          ) : (
            <div className={styles.profile} ref={dropdownRef}>
              <button
                className={styles.avatar}
                onClick={() => setShowDropdown(!showDropdown)}
                aria-label={`Account menu${user && !user.profileImageUrl ? `, ${initials(user.username)}` : ''}`}
                aria-expanded={showDropdown}
              >
                {user?.profileImageUrl ? (
                  <img src={user.profileImageUrl} alt="" referrerPolicy="no-referrer" />
                ) : (
                  user ? initials(user.username) : '?'
                )}
              </button>
              {showDropdown && (
                <div className={`${styles.menu} ${styles.accountMenu}`}>
                  <div className={styles.who}>
                    <strong>{user?.username}</strong>
                    <small>{user?.email}</small>
                  </div>
                  <Link to="/profile" className={styles.menuItem} onClick={() => setShowDropdown(false)}>
                    <User size={16} strokeWidth={1.5} /> Profile
                  </Link>
                  <button className={styles.menuItem} onClick={handleLogout}>
                    <LogOut size={16} strokeWidth={1.5} /> Sign out
                  </button>
                </div>
              )}
            </div>
          )}
          <button
            className={styles.menuBtn}
            onClick={() => setShowMenu(!showMenu)}
            aria-label={showMenu ? 'Close menu' : 'Open menu'}
            aria-expanded={showMenu}
          >
            {showMenu ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
    </header>
  )
}
