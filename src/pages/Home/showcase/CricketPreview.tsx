import React, { useState } from 'react'
import styles from './Showcase.module.css'

type Ball = number | 'W'

const TARGET = 159
const MAX_BALLS = 120
/** What happens next, ball by ball. Fixed, so the story always ends the same close way. */
const SCRIPT: Ball[] = [4, 1, 'W', 2, 6, 1, 0, 4, 1]
const NEXT_BATTERS = ['S. Khan', 'A. Das', 'M. Roy']

interface State {
  runs: number
  wickets: number
  balls: number
  overBalls: Ball[]
  striker: string
  strikerRuns: number
  strikerBalls: number
  step: number
}

const start: State = { runs: 142, wickets: 6, balls: 111, overBalls: [1, 4, 'W'], striker: 'R. Iyer', strikerRuns: 48, strikerBalls: 31, step: 0 }

const overs = (balls: number) => `${Math.floor(balls / 6)}.${balls % 6}`

export default function CricketPreview() {
  const [s, setS] = useState<State>(start)
  const won = s.runs >= TARGET
  const over = won || s.balls >= MAX_BALLS || s.wickets >= 10 || s.step >= SCRIPT.length

  const bowl = () => {
    if (over) return setS(start)
    setS((p) => {
      const ball = SCRIPT[p.step]
      const balls = p.balls + 1
      const newOver = balls % 6 === 1
      const overBalls = newOver ? [ball] : [...p.overBalls, ball]
      if (ball === 'W') {
        const next = NEXT_BATTERS[(p.wickets - 6) % NEXT_BATTERS.length]
        return { ...p, balls, wickets: p.wickets + 1, overBalls, striker: next, strikerRuns: 0, strikerBalls: 0, step: p.step + 1 }
      }
      return { ...p, balls, runs: p.runs + ball, overBalls, strikerRuns: p.strikerRuns + ball, strikerBalls: p.strikerBalls + 1, step: p.step + 1 }
    })
  }

  const need = TARGET - s.runs
  const left = MAX_BALLS - s.balls
  const status = won
    ? `Lions won by ${10 - s.wickets} wickets`
    : over
      ? `Tigers won by ${need - 1} runs`
      : `Lions need ${need} off ${left} ball${left === 1 ? '' : 's'}`

  return (
    <div className={styles.preview}>
      <div className={styles.previewHead}>
        <strong><i className={styles.liveDot} aria-hidden="true" /> Live</strong>
        <span>{overs(s.balls)} of 20 overs</span>
      </div>
      <div className={styles.scoreRow}>
        <span className={styles.team}>Lions</span>
        <span className={styles.score} aria-live="polite">{s.runs}/{s.wickets}</span>
      </div>
      <p className={styles.chase}>{status}. Tigers made 158/7</p>
      <div className={styles.pair}>
        <div><small>Batting</small><strong>{s.striker} {s.strikerRuns} ({s.strikerBalls})</strong></div>
        <div><small>This over</small>
          <span className={styles.balls}>
            {s.overBalls.map((b, i) => (
              <span key={i} className={b === 'W' ? styles.ballOut : b === 4 || b === 6 ? styles.ballBoundary : undefined}>{b}</span>
            ))}
          </span>
        </div>
      </div>
      <button type="button" className={styles.action} onClick={bowl}>
        {over ? 'Play the over again' : 'Bowl the next ball'}
      </button>
    </div>
  )
}
