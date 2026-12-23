import { config } from './index'

export interface Service {
  name: string
  /** One short line, used in menus. */
  summary: string
  /** The address people see, without https. */
  host: string
  url: string
  page: string
  logo: string
  status?: string
}

export const services: Service[] = [
  {
    name: 'Expense Tracker',
    summary: 'Income, spending and monthly plans',
    host: 'expensetracker.eternivity.com',
    url: config.services.expenseTracker,
    page: '/services/expense-tracker',
    logo: '/logo/expense-tracker-mark.webp',
  },
  {
    name: 'Password Vault',
    summary: 'Passwords encrypted in your browser',
    host: 'passwordvault.eternivity.com',
    url: config.services.passwordVault,
    page: '/services/password-vault',
    logo: '/logo/password-vault-mark.webp',
  },
  {
    name: 'Cricket Scorer',
    summary: 'Ball-by-ball scoring and live links',
    host: 'cricket.eternivity.com',
    url: config.services.cricketScorer,
    page: '/services/cricket-scorer',
    logo: '/logo/cricket-scorer-mark.webp',
  },
  {
    name: 'Task Reminder',
    summary: 'To-dos with reminders and a morning email',
    host: 'tasks.eternivity.com',
    url: config.services.taskReminder,
    page: '/services/task-reminder',
    logo: '/logo/task-reminder-mark.webp',
  },
]
