import React, { useEffect, useState } from 'react'
import { Bell, Check } from 'lucide-react'
import { play } from '../stage/engine'
import d from './Demo.module.css'

interface Task { id: number; title: string; when: string; late?: boolean; done?: boolean; due?: number }
const WAIT = 5

export default function TasksDemo() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Pay the electricity bill', when: 'Yesterday', late: true },
    { id: 2, title: 'Call the bank about the card', when: 'Today, 1:30 PM' },
    { id: 3, title: 'Renew passport', when: 'Friday' },
  ])
  const [title, setTitle] = useState('Check the oven')
  const [left, setLeft] = useState(0)
  const [ringing, setRinging] = useState<Task | null>(null)
  const waiting = tasks.find((t) => t.due)

  useEffect(() => {
    if (!waiting?.due) return
    const tick = () => {
      const s = Math.ceil((waiting.due! - Date.now()) / 1000)
      setLeft(Math.max(0, s))
      if (s > 0) return
      clearInterval(id)
      setTasks((l) => l.map((t) => (t.id === waiting.id ? { ...t, due: undefined, when: 'Just now' } : t)))
      setRinging(waiting)
      play('ring')
    }
    const id = window.setInterval(tick, 200)
    tick()
    return () => clearInterval(id)
  }, [waiting])

  const remind = (e: React.FormEvent) => {
    e.preventDefault()
    const name = title.trim()
    if (!name || waiting) return
    setRinging(null)
    setLeft(WAIT)
    // Three rows at most: the last one makes room for the new one
    setTasks((l) => [...l.slice(0, 2), { id: Date.now(), title: name, when: '', due: Date.now() + WAIT * 1000 }])
    setTitle('')
  }
  const finish = (id: number, done = true) => {
    setTasks((l) => l.map((t) => (t.id === id ? { ...t, done } : t)))
    if (ringing?.id === id) setRinging(null)
  }

  return (
    <>
      <form className={d.quick} onSubmit={remind}>
        <label>
          <span className="sr-only">Something to do</span>
          <input type="text" value={title} maxLength={40} placeholder="Something to do" onChange={(e) => setTitle(e.target.value)} autoComplete="off" />
        </label>
        <button type="submit" className={d.action} disabled={!title.trim() || !!waiting}>
          <Bell size={16} strokeWidth={1.75} aria-hidden="true" /> Remind me in {WAIT} seconds
        </button>
      </form>
      <ul className={d.tasks}>
        {tasks.map((t) => (
          <li key={t.id} className={t.done ? d.done : undefined}>
            <button type="button" aria-pressed={!!t.done} aria-label={`Done: ${t.title}`} onClick={() => finish(t.id, !t.done)}>
              <Check size={14} strokeWidth={3} aria-hidden="true" />
            </button>
            <span>{t.title}</span>
            <small className={t.late && !t.done ? d.late : undefined}>{t.due ? `in ${left} s` : t.late && !t.done ? 'Overdue' : t.when}</small>
          </li>
        ))}
      </ul>
      <div role="status" className={d.ringSpace}>
        {ringing && (
          <div className={d.ring}>
            <Bell size={18} strokeWidth={1.75} aria-hidden="true" />
            <strong>{ringing.title}</strong>
            <button type="button" onClick={() => setRinging(null)}>Dismiss</button>
            <button type="button" onClick={() => finish(ringing.id)}>Done</button>
          </div>
        )}
        {!ringing && <p className={d.note}>A reminder stays on screen until you dismiss it or finish the task. What’s still open is emailed to you at 9 each morning.</p>}
      </div>
    </>
  )
}
