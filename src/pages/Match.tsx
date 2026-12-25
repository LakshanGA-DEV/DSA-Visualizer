import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { EXTRAS, GOALS, match, SHAPES, type Extra, type Goal, type Shape } from '../content/match'
import { PRIORITY } from '../content/topics'

const HEAD = { C: ['Core topics', 'Study these first'], N: ['Next topics', 'When you know the basics'], E: ['Extend topics', 'Special cases'] } as const
export default function Match() {
  const [sp, setSp] = useSearchParams(), shape = (SHAPES.find(s => s[0] === sp.get('data'))?.[0] ?? 'list') as Shape, goal = (GOALS.find(g => g[0] === sp.get('goal'))?.[0] ?? 'find') as Goal, extras = (sp.get('also') ?? '').split(',').filter(x => EXTRAS.some(e => e[0] === x)) as Extra[]
  useEffect(() => { document.title = 'Algorithm Match | DSA Visualizer' }, [])
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v) n.set(k, v); else n.delete(k); setSp(n, { replace: true }) }
  const found = match(shape, goal, extras)
  return (
    <>
      <div className="page-h"><div><h1>Algorithm Match</h1><p>Describe your problem and see which ideas fit, and why. The answer comes from fixed rules, so you can check each one in the lesson.</p></div><Link className="btn" to="/race">Race the algorithms</Link></div>
      <div className="ask neon">
        <div className="ask-row"><label>What do you have?<select value={shape} onChange={e => set('data', e.target.value)}>{SHAPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label><label>What do you want to do?<select value={goal} onChange={e => set('goal', e.target.value)}>{GOALS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label></div>
        <div className="chips" role="group" aria-label="What else is true?">{EXTRAS.map(([k, l]) => <button key={k} className="chip" aria-pressed={extras.includes(k)} onClick={() => set('also', (extras.includes(k) ? extras.filter(x => x !== k) : [...extras, k]).join(','))}>{l}</button>)}</div>
      </div>
      <p className="sr-only" role="status">{found.length} matches</p>
      {found.length ? <div className="cols">{(['C', 'N', 'E'] as const).map(p => { const ms = found.filter(m => m.topic.pr === p); return <section key={p}><div className={`colh ${p}`}>{HEAD[p][0]}</div><div className={`col neon ${p === 'C' ? 'pink' : p === 'N' ? 'blue' : 'green'}`}><h2>{HEAD[p][1]}</h2>{ms.length ? ms.map(m => <Link key={m.topic.code} className="fit" to={`/learn/${m.topic.code}`}><span className="row"><b>{m.topic.title}</b><span className="stars" role="img" aria-label={`Fit ${m.score} of 5`}>{'★'.repeat(m.score)}<span>{'★'.repeat(5 - m.score)}</span></span></span><small>{m.why}</small>{m.reasons.map(r => <em key={r} className={r.startsWith('careful') ? 'no' : ''}>{r}</em>)}</Link>) : <p className="empty">No {PRIORITY[p].toLowerCase()} topic fits this combination.</p>}</div></section> })}</div>
        : <p className="card pad" style={{ marginTop: 20 }}>No rule fits this combination. Try another goal, or change the form of your data. Often the first step is to sort a list or to build a graph from it.</p>}
    </>
  )
}
