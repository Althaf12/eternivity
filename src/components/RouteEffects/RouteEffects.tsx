import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const titles: Record<string, string> = {
  '/about': 'About',
  '/contact': 'Contact',
  '/profile': 'Account',
  '/reset-password': 'Choose a new password',
  '/login': 'Sign in',
  '/register': 'Create account',
  '/verify-otp': 'Two-step sign-in',
  '/privacy': 'Privacy policy',
  '/terms': 'Terms and conditions',
  '/cookies': 'Cookie policy',
  '/refunds': 'Refund policy',
  '/safe-usage': 'Safe usage policy',
  '/services/expense-tracker': 'Expense Tracker',
  '/services/password-vault': 'Password Vault',
  '/services/cricket-scorer': 'Cricket Scorer',
  '/services/task-reminder': 'Task Reminder',
}

/**
 * What a full page load would do and a client-side link does not: name the page, start at its top, and
 * move keyboard and screen-reader focus to the new content.
 */
export default function RouteEffects() {
  const { pathname } = useLocation()
  const navigation = useNavigationType()
  const previous = useRef(pathname)

  useEffect(() => {
    document.title = titles[pathname] ? `${titles[pathname]} · Eternivity` : 'Eternivity'
    if (previous.current === pathname) return
    previous.current = pathname
    if (navigation !== 'POP') window.scrollTo(0, 0)
    const main = document.getElementById('main')
    // A page that focused its own first field keeps it
    if (main && !main.contains(document.activeElement)) main.focus({ preventScroll: true })
  }, [pathname, navigation])

  return null
}
