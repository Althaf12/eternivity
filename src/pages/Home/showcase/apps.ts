import type { ComponentType } from 'react'
import TasksPreview from './TasksPreview'
import VaultPreview from './VaultPreview'
import CricketPreview from './CricketPreview'
import MoneyPreview from './MoneyPreview'

export interface ShowcaseApp {
  id: string
  name: string
  /** Tab label */
  short: string
  host: string
  color: string
  logo: string
  /** What the visitor can try, when the preview has no button saying it */
  hint?: string
  Preview: ComponentType
}

export const apps: ShowcaseApp[] = [
  { id: 'money', name: 'Expense Tracker', short: 'Expenses', host: 'expensetracker.eternivity.com', color: 'var(--app-money)', logo: '/logo/expense-tracker-mark.webp', Preview: MoneyPreview },
  { id: 'vault', name: 'Password Vault', short: 'Passwords', host: 'passwordvault.eternivity.com', color: 'var(--app-vault)', logo: '/logo/password-vault-mark.webp', hint: 'Hold the eye to see a password', Preview: VaultPreview },
  { id: 'cricket', name: 'Cricket Scorer', short: 'Cricket', host: 'cricket.eternivity.com', color: 'var(--app-cricket)', logo: '/logo/cricket-scorer-mark.webp', Preview: CricketPreview },
  { id: 'tasks', name: 'Task Reminder', short: 'Tasks', host: 'tasks.eternivity.com', color: 'var(--app-tasks)', logo: '/logo/task-reminder-mark.webp', hint: 'Tick a task to finish it', Preview: TasksPreview },
]
