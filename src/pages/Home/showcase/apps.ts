import type { ComponentType } from 'react'
import { CircleDot, KeyRound, ListChecks, Wallet, type LucideIcon } from 'lucide-react'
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
  icon: LucideIcon
  /** What the visitor can try, when the preview has no button saying it */
  hint?: string
  Preview: ComponentType
}

export const apps: ShowcaseApp[] = [
  { id: 'tasks', name: 'Task Reminder', short: 'Tasks', host: 'tasks.eternivity.com', color: 'var(--app-tasks)', icon: ListChecks, hint: 'Tick a task to finish it', Preview: TasksPreview },
  { id: 'vault', name: 'Password Vault', short: 'Passwords', host: 'passwordvault.eternivity.com', color: 'var(--app-vault)', icon: KeyRound, hint: 'Hold the eye to see a password', Preview: VaultPreview },
  { id: 'cricket', name: 'Cricket Scorer', short: 'Cricket', host: 'cricket.eternivity.com', color: 'var(--app-cricket)', icon: CircleDot, Preview: CricketPreview },
  { id: 'money', name: 'Expense Tracker', short: 'Expenses', host: 'expensetracker.eternivity.com', color: 'var(--app-money)', icon: Wallet, Preview: MoneyPreview },
]
