import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MODULES, TOPIC_BY_CODE, TOPICS, topicsOf } from '../content/topics'
import { addDays, dayKey, decodeBackup, dueCodes, encodeBackup, quizPassed, saveFile, streak, topicProgress, useStore } from '../store'
import { Icon } from '../ui/icons'

export default function Progress() {
  const s = useStore(), file = useRef<HTMLInputElement>(null), [msg, setMsg] = useState(''), [sure, setSure] = useState(false), today = dayKey()
  useEffect(() => { document.title = 'Progress | DSA Visualizer' }, [])
  const all = TOPICS.map(t => topicProgress(s.progress[t.code], s.study[t.code])), mastered = all.filter(p => p.status === 'mastered').length, learning = all.filter(p => p.status === 'learning').length, due = dueCodes(s.study), passed = Object.values(s.study).filter(quizPassed).length, best = s.interviews.length ? Math.max(...s.interviews.map(i => i.score)) : null
  const [y, m, d] = today.split('-').map(Number), wd = (new Date(y, m - 1, d).getDay() + 6) % 7, start = addDays(today, -wd - 7 * 25), days = Array.from({ length: 26 * 7 }, (_, i) => addDays(start, i))
  const load = async (f: File | undefined) => { if (!f) return; const d = f.size < 3e6 ? decodeBackup(await f.text()) : null; if (d) { s.restore(d); setMsg('Backup merged. Newer work was kept.') } else setMsg('This file is not a backup from DSA Visualizer.') }
  return (
    <>
      <div className="page-h"><div><h1>Progress</h1><p>A topic is mastered when you have ticked its four steps: explain, implement, apply and retain.</p></div></div>
      <div className="kpis"><div className="kpi neon blue"><b>{mastered}</b><span>of {TOPICS.length} topics mastered</span></div><div className="kpi neon violet"><b>{learning}</b><span>topics in progress</span></div><div className="kpi neon teal"><b>{passed}</b><span>quizzes fully right</span></div><div className="kpi neon pink"><b>{streak(s.activity)}</b><span>days in a row</span></div><div className="kpi neon"><b>{best ?? '–'}</b><span>best interview score</span></div></div>
      <section className="sec"><h2 className="h3">Modules</h2><div className="card pad">{MODULES.map(m => { const ts = topicsOf(m.id), p = Math.round(ts.reduce((n, t) => n + topicProgress(s.progress[t.code], s.study[t.code]).percent, 0) / ts.length); return <Link key={m.id} className="modrow" to={`/plan?view=all#${m.id}`}><span>{m.name}</span><span className="meter" aria-hidden="true"><i style={{ width: `${p}%` }} /></span><span>{p}%</span></Link> })}</div></section>
      <section className="sec"><h2 className="h3">Study days in the last 26 weeks</h2><div className="card pad"><div className="cal" role="img" aria-label={`${days.filter(d => s.activity[d]).length} study days in the last 26 weeks`}>{days.map(d => { const n = s.activity[d] ?? 0; return <i key={d} title={`${d}: ${n} activit${n === 1 ? 'y' : 'ies'}`} className={d > today ? 'fut' : n > 7 ? 'l3' : n > 2 ? 'l2' : n ? 'l1' : ''} /> })}</div></div></section>
      <section className="sec"><h2 className="h3">Due for review</h2>{due.length ? <div className="tiles">{due.map(c => <Link key={c} className="tile card" to={`/learn/${c}#quiz`}><code>{c}</code><b>{TOPIC_BY_CODE[c]?.title}</b><span className="soft">due since {s.study[c].due}</span></Link>)}</div> : <p className="card pad soft">Nothing is due. After a quiz, a topic comes back after 1, 3, 7, 21 and 60 days.</p>}</section>
      <section className="sec"><h2 className="h3">Backup</h2><div className="card pad" style={{ display: 'grid', gap: 12 }}><p className="soft">Everything is stored in this browser only. Save a file to move it to another device.</p><div className="row"><button className="btn" onClick={() => saveFile(`dsa-visualizer-${today}.json`, encodeBackup(s), 'application/json')}><Icon name="arrow" size={17} />Save a backup</button><button className="btn" onClick={() => file.current?.click()}>Restore a backup</button><input ref={file} type="file" accept="application/json,.json" hidden onChange={e => { void load(e.target.files?.[0]); e.target.value = '' }} />{sure ? <><button className="btn" style={{ borderColor: 'var(--t-bad)' }} onClick={() => { s.reset(); setSure(false); setMsg('All progress was deleted.') }}>Yes, delete everything</button><button className="btn ghost" onClick={() => setSure(false)}>Cancel</button></> : <button className="btn ghost" onClick={() => setSure(true)}>Delete all progress</button>}</div><p role="status">{msg}</p></div></section>
    </>
  )
}
