/**
 * What search engines and link previews are told about each page. Read by the build (vite.config.ts), which
 * writes one HTML file per page plus sitemap.xml, and by RouteEffects when a visitor moves between pages.
 */
export const siteUrl = 'https://eternivity.com'

export interface PageSeo {
  title: string
  description: string
  /** Private or sign-in pages stay out of search results and the sitemap. */
  noindex?: boolean
}

export const pages: Record<string, PageSeo> = {
  '/': {
    title: 'Eternivity: Expense Tracker, Password Vault, Cricket Scorer and Task Reminder',
    description:
      'Eternivity is four free web apps with one account: an expense tracker, a password vault, a cricket scorer and a task reminder. No ads. Try each one before you sign up.',
  },
  '/about': {
    title: 'About · Eternivity',
    description:
      'Eternivity is a small set of web apps, each focused on one job. One account signs you in to all of them. No ads and no tracking cookies.',
  },
  '/contact': { title: 'Contact · Eternivity', description: 'How to reach Eternivity with a question, a problem or feedback.' },
  '/services/expense-tracker': {
    title: 'Expense Tracker: income, spending and monthly budgets · Eternivity',
    description:
      'Track income and spending, plan monthly bills, import HDFC bank statements and export to Excel or PDF. Free, in 10 currencies, with a guest mode to try it.',
  },
  '/services/password-vault': {
    title: 'Password Vault: passwords encrypted in your browser · Eternivity',
    description:
      'Keep your logins in one place. Password Vault encrypts everything on your device with a key from your master password before it reaches our server.',
  },
  '/services/cricket-scorer': {
    title: 'Cricket Scorer: ball-by-ball scoring and live links · Eternivity',
    description:
      'Score T5, T10, T20, one-day and custom limited-overs cricket matches ball by ball. Try it as a guest, or sign in to share matches live.',
  },
  '/services/task-reminder': {
    title: 'Task Reminder: to-dos with reminders · Eternivity',
    description: 'A simple to-do list with due times, reminders and a morning email. Your tasks are on every device you sign in on.',
  },
  '/privacy': { title: 'Privacy policy · Eternivity', description: 'What Eternivity and its apps collect, why, and the choices you have.' },
  '/terms': { title: 'Terms and conditions · Eternivity', description: 'The terms for using Eternivity and its apps.' },
  '/cookies': { title: 'Cookie policy · Eternivity', description: 'The cookies and browser storage Eternivity uses, and what each is for.' },
  '/refunds': { title: 'Refund policy · Eternivity', description: 'The refund policy for Eternivity and its apps.' },
  '/safe-usage': { title: 'Safe usage policy · Eternivity', description: 'How to use Eternivity and its apps safely and fairly.' },
  '/profile': { title: 'Account · Eternivity', description: 'Your Eternivity account.', noindex: true },
  '/login': { title: 'Sign in · Eternivity', description: 'Sign in to Eternivity.', noindex: true },
  '/register': { title: 'Create account · Eternivity', description: 'Create a free Eternivity account.', noindex: true },
  '/reset-password': { title: 'Choose a new password · Eternivity', description: 'Reset your Eternivity password.', noindex: true },
  '/verify-otp': { title: 'Two-step sign-in · Eternivity', description: 'Finish signing in to Eternivity.', noindex: true },
}

/** The apps' own addresses, listed in the sitemap next to this site's pages. */
export const appUrls = [
  'https://expensetracker.eternivity.com/',
  'https://passwordvault.eternivity.com/',
  'https://cricket.eternivity.com/',
  'https://tasks.eternivity.com/',
]
