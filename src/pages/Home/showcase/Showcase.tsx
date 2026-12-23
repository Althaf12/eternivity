import React, { useRef } from 'react'
import { Pause, Play } from 'lucide-react'
import { useAutoAdvance } from './useAutoAdvance'
import { apps } from './apps'
import styles from './Showcase.module.css'

/** Four apps, one live preview at a time. Moves on every few seconds until the visitor takes over. */
export default function Showcase() {
  const { index, auto, toggle, paused, setPaused, next, select, stop } = useAutoAdvance(apps.length)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const app = apps[index]

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: apps.length - 1 }
    if (!(e.key in keys)) return
    e.preventDefault()
    const target = ((keys[e.key] % apps.length) + apps.length) % apps.length
    select(target)
    tabRefs.current[target]?.focus()
  }

  return (
    <div
      className={styles.showcase}
      style={{ '--app': app.color } as React.CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className={styles.tabs} role="tablist" aria-label="Eternivity apps" onKeyDown={onKeyDown}>
        {apps.map((a, i) => {
          const selected = i === index
          return (
            <button
              key={a.id}
              ref={(el) => { tabRefs.current[i] = el }}
              id={`tab-${a.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${a.id}`}
              tabIndex={selected ? 0 : -1}
              className={styles.tab}
              style={{ '--app': a.color } as React.CSSProperties}
              onClick={() => select(i)}
            >
              <img src={a.logo} alt="" width={20} height={20} />
              <span>{a.short}</span>
              {selected && auto && (
                <i
                  className={styles.progress}
                  style={{ animationPlayState: paused ? 'paused' : 'running' }}
                  onAnimationEnd={next}
                  aria-hidden="true"
                />
              )}
            </button>
          )
        })}
      </div>

      <div
        key={app.id}
        id={`panel-${app.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${app.id}`}
        className={styles.window}
        onPointerDown={stop}
        onKeyDown={stop}
      >
        <div className={styles.windowBar}>
          <img src={app.logo} alt="" width={24} height={24} />
          <span className={styles.windowTitle}>{app.name}</span>
          <span className={styles.windowHost}>{app.host}</span>
        </div>
        <app.Preview />
        <p className={styles.hint}>{app.hint ? `${app.hint}. Example data` : 'Example data'}</p>
      </div>

      <button type="button" className={styles.cycle} onClick={toggle}>
        {auto ? <Pause size={14} strokeWidth={1.75} aria-hidden="true" /> : <Play size={14} strokeWidth={1.75} aria-hidden="true" />}
        {auto ? 'Pause the preview' : 'Play all previews'}
      </button>
    </div>
  )
}
