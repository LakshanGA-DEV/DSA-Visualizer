import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LEVEL, TASKS } from '../content/tasks'
import { useStore } from '../store'

export default function Interviews() {
  const past = useStore(s => s.interviews), [lv, setLv] = useState(0), best = (id: string) => past.filter(p => p.task === id).reduce((n, p) => Math.max(n, p.score), -1), open = TASKS.filter(t => best(t.id) < 7), pick = open[0] ?? TASKS[0]
  useEffect(() => { document.title = 'Mock Interviews | DSA Visualizer' }, [])
  return (
    <>
      <div className="page-h"><div><h1>Mock Interviews</h1><p>One task, a clock and real tests. Tests give up to 6 points, the cost question 2, and explaining your answer 2. Each hint costs half a point.</p></div><Link className="btn primary big" to={`/interviews/${pick.id}`}>Start: {pick.title}</Link></div>
      <div className="chips" role="group" aria-label="Level">{[0, 1, 2, 3].map(l => <button key={l} className="chip" aria-pressed={lv === l} onClick={() => setLv(l)}>{l ? LEVEL[l as 1] : 'All levels'}</button>)}</div>
      <div className="tiles" style={{ marginTop: 16 }}>{TASKS.filter(t => !lv || t.level === lv).map(t => { const b = best(t.id); return <Link key={t.id} to={`/interviews/${t.id}`} className={`tile neon ${t.level === 1 ? 'green' : t.level === 2 ? 'blue' : 'pink'}`}><code>{LEVEL[t.level]}</code><b>{t.title}</b><span className="soft">{t.minutes} minutes</span><span style={{ color: b < 0 ? 'var(--mute)' : 'var(--t-cur)' }}>{b < 0 ? 'Not tried yet' : `Best score ${b} / 10`}</span></Link> })}</div>
      {past.length > 0 && <section className="sec"><h2 className="h3">Your last interviews</h2><div className="card scroll" tabIndex={0} role="region" aria-label="Your last interviews"><table className="tbl"><thead><tr><th>Date</th><th>Task</th><th>Score</th><th>Tests</th><th>Minutes</th></tr></thead><tbody>{past.slice(0, 12).map(p => <tr key={p.id}><td>{p.at.slice(0, 10)}</td><td>{TASKS.find(t => t.id === p.task)?.title ?? p.task}</td><td>{p.score}</td><td>{p.passed} of {p.tests}</td><td>{p.minutes}</td></tr>)}</tbody></table></div></section>}
    </>
  )
}
