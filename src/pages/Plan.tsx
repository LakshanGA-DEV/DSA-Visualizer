import { useEffect, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { buildPlan, PLAN_GOALS } from '../content/plan'
import { MODULES, PRIORITY, topicsOf, type Priority } from '../content/topics'
import { addDays, dayKey, topicProgress, useStore } from '../store'
import { Icon } from '../ui/icons'
import { useGoal } from '../ui/Shell'
import TopicRow from '../ui/TopicRow'

export default function Plan() {
  const [sp, setSp] = useSearchParams(), all = sp.get('view') === 'all', plan = useStore(s => s.plan) ?? { goal: 'interview', minutes: 60, known: [], start: dayKey() }, has = !!useStore(s => s.plan), g = useGoal()
  useEffect(() => { document.title = 'Learning Plan | DSA Visualizer' }, [])
  return (
    <>
      <div className="page-h"><div><h1>{all ? 'All topics' : 'Your Personalized Curriculum'}</h1><p>{all ? 'The 70 topics of the curriculum in seven modules.' : <>Goal: <b>{PLAN_GOALS.find(x => x.id === plan.goal)?.name}</b>, {plan.minutes} minutes a day. {has ? '' : 'This is the standard plan. Set your own goal on the home page.'}</>}</p></div>
        <div className="row"><span className="meter" style={{ width: 130 }} role="img" aria-label={`${g.percent} percent complete`}><i style={{ width: `${g.percent}%` }} /></span>{g.percent}% complete<div className="tabs"><button aria-current={!all || undefined} onClick={() => setSp({})}>My plan</button><button aria-current={all || undefined} onClick={() => setSp({ view: 'all' })}>All topics</button></div></div></div>
      {all ? <All /> : <Weeks plan={plan} />}
    </>
  )
}
function Weeks({ plan }: { plan: { goal: string; minutes: number; known: string[]; start: string } }) {
  const progress = useStore(s => s.progress), study = useStore(s => s.study), weeks = buildPlan(plan.goal, plan.minutes, plan.known), pc = (codes: string[]) => Math.round(codes.reduce((n, c) => n + topicProgress(progress[c], study[c]).percent, 0) / codes.length)
  const done = weeks.map(w => pc(w.topics.map(t => t.code))), first = Math.max(0, done.findIndex(p => p < 100)), [sel, setSel] = useState(first), w = weeks[Math.min(sel, weeks.length - 1)]
  if (!w) return <div className="card pad"><p>You marked every module as known. Try a <Link to="/interviews" style={{ textDecoration: 'underline' }}>mock interview</Link>, or change your answers on the home page.</p></div>
  const checks = MODULES.filter(m => w.topics.some(t => t.module === m.id && t === topicsOf(m.id).filter(x => weeks.some(k => k.topics.includes(x))).at(-1)))
  return (
    <div className="plan">
      <div className="weeks" role="group" aria-label="Weeks">{weeks.map((k, i) => <button key={k.n} aria-pressed={k === w} className={done[i] === 100 ? 'done' : i === first ? 'now' : ''} onClick={() => setSel(i)}><i>{done[i] === 100 ? '✓' : k.n}</i><span>Week {k.n}<small>{k.title}</small></span></button>)}</div>
      <section className="week neon violet"><div className="row between"><h2>Week {w.n}: {w.title}</h2><Link className="btn sm" to="/"><Icon name="tools" size={16} />Change my plan</Link></div><p className="soft" style={{ marginTop: 6 }}>{w.topics.length} topics. If you started on {plan.start}, this week begins on {addDays(plan.start, (w.n - 1) * 7)}. Going faster or slower is fine.</p>
        {w.topics.map(t => <TopicRow key={t.code} t={t} />)}
        {checks.map(m => <div key={m.id} className="lrow"><span className="st"><Icon name="flask" size={18} /></span><span className="t"><b>Build: {m.name}</b><small style={{ display: 'block' }}>{m.check}</small></span><Link className="btn sm" to="/playground">Open playground</Link></div>)}</section>
    </div>
  )
}
function All() {
  const [pr, setPr] = useState<Priority | ''>(''), { hash } = useLocation()
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView() }, [hash])
  return (
    <><div className="chips" role="group" aria-label="Priority">{(['', 'C', 'N', 'E'] as const).map(p => <button key={p} className="chip" aria-pressed={pr === p} onClick={() => setPr(p)}>{p ? PRIORITY[p] : 'All priorities'}</button>)}</div>
      {MODULES.map((m, i) => { const ts = topicsOf(m.id).filter(t => !pr || t.pr === pr); return ts.length ? <section key={m.id} id={m.id} className="sec" style={{ scrollMarginTop: 90 }}><div><h2>{i + 1}. {m.name}</h2><p className="soft">{m.blurb}</p></div><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,430px),1fr))', columnGap: 14 }}>{ts.map(t => <TopicRow key={t.code} t={t} />)}</div><p className="soft"><b>Implementation check:</b> {m.check}</p></section> : null })}</>
  )
}
