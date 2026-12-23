import React from 'react'
import {
  ArrowDownToLine, ArrowUpRight, Bell, CalendarCheck, CalendarClock, ChartColumn, ChartLine, ChartPie, Coins,
  EyeOff, FileDown, FileUp, KeyRound, LayoutDashboard, List, ListChecks, LogIn, RefreshCw, Smartphone, SunMoon,
  Table, Tags, Undo2, UserRound, Users,
} from 'lucide-react'
import { config } from '../../config'
import styles from '../ServicePage.module.css'

const features = [
  { icon: LayoutDashboard, title: 'Dashboard', desc: 'Balance, income, spending and upcoming bills on one screen, each compared with last month' },
  { icon: ChartPie, title: 'Analytics', desc: 'Spending by category, month against month, and the trend across any range you pick' },
  { icon: CalendarCheck, title: 'Planned expenses', desc: 'Recurring bills with paid and pending for each month. Drag to reorder and reset in one click' },
  { icon: ArrowDownToLine, title: 'Income', desc: 'Every source of income by month, by year or for a custom range, ready to export' },
  { icon: Undo2, title: 'Adjustments and refunds', desc: 'Refunds, cashback and reversals linked to the expense they belong to' },
  { icon: CalendarClock, title: 'Estimates', desc: 'Next month’s expenses, income and credit card bills, with subtotals by category' },
  { icon: FileUp, title: 'Bank statement import', desc: 'Upload an HDFC statement PDF, even a password-protected one, and the entries come in for you' },
  { icon: FileDown, title: 'Exports', desc: 'Expenses or income as Excel or PDF for any date range, downloaded or sent to your email' },
]

const kpis = [
  { label: 'Total balance', desc: 'Your bank balance now, with the change since last month' },
  { label: 'Net after dues', desc: 'Balance minus unpaid planned expenses: what you can actually spend' },
  { label: 'Income this month', desc: 'Every source added up, compared with last month' },
  { label: 'Spent this month', desc: 'Everything spent so far, compared with last month' },
]

const extras = [
  { icon: ListChecks, title: 'Planned expenses', desc: 'Bills grouped by category. Tick them off as you pay and watch the month fill up' },
  { icon: Tags, title: 'Spend by category', desc: 'How much went to each category this month, as bars and a table you can filter' },
  { icon: List, title: 'This month’s expenses', desc: 'The full list, sortable and filterable, 20 to a page, with any refunds shown on the entry' },
]

const analytics = [
  { icon: ChartPie, title: 'By category', desc: 'Where the money goes' },
  { icon: ChartColumn, title: 'Month by month', desc: 'Income against spending for each month' },
  { icon: ChartLine, title: 'Trend', desc: 'How the months add up over time' },
  { icon: Table, title: 'Monthly summary', desc: 'Net balance, adjustments and counts in a table' },
]

const signIn = [
  { icon: KeyRound, title: 'Username and password', desc: 'Your Eternivity account, the same one as every other app' },
  { icon: LogIn, title: 'Google', desc: 'Sign in with your Google account instead of a password' },
  { icon: RefreshCw, title: 'Sessions that refresh', desc: 'Sessions renew in the background. If that fails you are asked to sign in again' },
  { icon: UserRound, title: 'Guest mode', desc: 'Try everything with demo data and no account. It is cleared when you close the tab' },
]

const details = [
  { icon: Bell, title: 'Clear feedback', desc: 'A short message after every save, error or upload' },
  { icon: SunMoon, title: 'Light and dark', desc: 'Your choice is saved to your profile' },
  { icon: EyeOff, title: 'Privacy mode', desc: 'One click hides every amount, for when someone can see your screen' },
  { icon: Users, title: 'Guest mode', desc: 'The whole app with demo data, no sign-up' },
  { icon: Smartphone, title: 'Phone-ready', desc: 'Works the same on a phone, a tablet and a desktop' },
  { icon: Coins, title: '10 currencies', desc: 'INR, USD, EUR, GBP, AUD, CAD, SGD, AED, JPY and CNY' },
]

const categories = [
  { name: 'Rent', amount: '₹18,000', share: 100 },
  { name: 'Groceries', amount: '₹6,420', share: 36 },
  { name: 'Fuel', amount: '₹3,150', share: 18 },
  { name: 'Eating out', amount: '₹2,380', share: 13 },
]

export default function ExpenseTracker() {
  const url = config.services.expenseTracker
  return (
    <div className={`container ${styles.page}`}>
      <section className={styles.hero}>
        <div>
          <span className={styles.host}>expensetracker.eternivity.com</span>
          <h1>Know where every rupee went</h1>
          <p className={styles.lead}>
            Record income and spending, plan the month’s bills and see the trends, without the weight of a
            spreadsheet.
          </p>
          <ul className={styles.facts}>
            <li>One Eternivity sign-in</li>
            <li>Guest mode</li>
            <li>Excel and PDF exports</li>
            <li>10 currencies</li>
          </ul>
          <div className={styles.actions}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open Expense Tracker<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.preview} aria-hidden="true">
          <p className={styles.example}>Example data</p>
          <div className={styles.previewLabel}>Total balance</div>
          <div className={styles.figure}>₹55,253</div>
          <div className={styles.delta}><b>+₹4,180</b> vs last month</div>
          <div className={styles.split}>
            <div><span className={styles.previewLabel}>Income</span><strong>₹62,000</strong></div>
            <div><span className={styles.previewLabel}>Spent</span><strong>₹33,947</strong></div>
          </div>
          <div className={styles.previewLabel}>Spend by category</div>
          <ul className={styles.bars}>
            {categories.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <span>{c.amount}</span>
                <span className={styles.bar}><i style={{ width: `${c.share}%` }} /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <header>
          <h2>The dashboard</h2>
          <p>The first screen after you sign in. It shows the whole month without a single click.</p>
        </header>
        <div>
          <div className={styles.grid}>
            {kpis.map((k) => (
              <div key={k.label}>
                <h3>{k.label}</h3>
                <p>{k.desc}</p>
              </div>
            ))}
          </div>
          <ul className={styles.list}>
            {extras.map((e) => (
              <li key={e.title}>
                <e.icon size={18} strokeWidth={1.5} />
                <div><strong>{e.title}</strong><p>{e.desc}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <header>
          <h2>Everything in one place</h2>
          <p>From a single coffee to a whole month’s bank statement.</p>
        </header>
        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title}>
              <f.icon size={18} strokeWidth={1.5} />
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <header>
          <h2>Analytics</h2>
          <p>Charts and summaries for any range: this month, last quarter, the year or dates you choose.</p>
        </header>
        <div>
          <div className={styles.grid}>
            {analytics.map((a) => (
              <div key={a.title}>
                <a.icon size={18} strokeWidth={1.5} />
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.chips}>
            {['This month', 'Last month', 'Last 3 months', 'Last 6 months', 'This year', 'Custom range'].map((r) => (
              <span key={r}>{r}</span>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <header>
          <h2>Signing in</h2>
          <p>
            Expense Tracker uses your Eternivity account. Sessions live in secure HttpOnly cookies that page scripts
            cannot read.
          </p>
        </header>
        <div className={styles.grid}>
          {signIn.map((s) => (
            <div key={s.title}>
              <s.icon size={18} strokeWidth={1.5} />
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <header>
          <h2>Small things that help</h2>
          <p>Loading placeholders, saved preferences, and one switch that hides every amount.</p>
        </header>
        <div className={`${styles.grid} ${styles.three}`}>
          {details.map((d) => (
            <div key={d.title}>
              <d.icon size={18} strokeWidth={1.5} />
              <h3>{d.title}</h3>
              <p>{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div>
          <h2>Start with this month</h2>
          <p>Free with your Eternivity account, or try it as a guest</p>
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Open Expense Tracker<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </section>
    </div>
  )
}
