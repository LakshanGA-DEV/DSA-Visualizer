import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { buildPlan, PLAN_GOALS, TIMES } from '../content/plan'
import { MODULES, TOPIC_BY_CODE, TOPICS, topicsOf } from '../content/topics'
import { dayKey, topicProgress, useStore } from '../store'
import { Icon } from '../ui/icons'

export default function Home() {
  const plan = useStore(s => s.plan), set = useStore(s => s.set), last = useStore(s => s.last), progress = useStore(s => s.progress), study = useStore(s => s.study), nav = useNavigate()
  const [goal, setGoal] = useState(plan?.goal ?? 'interview'), [minutes, setMinutes] = useState(plan?.minutes ?? 60), [known, setKnown] = useState<string[]>(plan?.known ?? [])
  useEffect(() => { document.title = 'DSA Visualizer' }, [])
  const open = MODULES.filter(m => !known.includes(m.id)), next = last ? TOPIC_BY_CODE[last] : null, weeks = buildPlan(goal, minutes, known).length
  return (
    <>
      <section className="hero"><div className="hero-art" aria-hidden="true" /><div className="hero-t"><span className="tagp">Data structures and algorithms</span><h1>From Your Code to Your <span className="c">Dream</span> <span className="p">Job</span></h1><p>Watch every algorithm run line by line, change the code yourself, and practise like in a real interview.</p></div></section>
      <form className="tell neon" onSubmit={e => { e.preventDefault(); set({ plan: { goal, minutes, known, start: plan?.start ?? dayKey() } }); nav('/plan') }}>
        <div className="tell-h"><Icon name="target" size={44} /><div><h2>Tell us about you</h2><p className="soft">You get the right topics in the right order for your goal.</p></div></div>
        <div className="tell-f">
          <label>Your goal<select value={goal} onChange={e => setGoal(e.target.value)}>{PLAN_GOALS.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</select></label>
          <label>Time per day<select value={minutes} onChange={e => setMinutes(+e.target.value)}>{TIMES.map(t => <option key={t} value={t}>{t} minutes</option>)}</select></label>
          <div className="lbl wide"><label htmlFor="known">What you already know</label><div className="known">
            {known.map(id => <button type="button" key={id} className="chip" aria-label={`Remove ${MODULES.find(m => m.id === id)!.name}`} onClick={() => setKnown(known.filter(k => k !== id))}>{MODULES.find(m => m.id === id)!.name}<Icon name="x" size={13} /></button>)}
            {open.length > 0 && <select id="known" value="" onChange={e => { if (e.target.value) setKnown([...known, e.target.value]) }} style={{ minHeight: 28, width: 'auto', flex: 1, minWidth: 130, border: 0, padding: '2px 28px 2px 8px', backgroundColor: 'transparent' }}><option value="">{known.length ? 'Add a module' : 'Nothing yet'}</option>{open.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select>}
          </div></div>
          <button className="btn primary big">Find My Path <Icon name="arrow" size={18} /></button>
        </div>
        <p className="soft" style={{ marginTop: 14, fontSize: '.92rem' }}>{weeks ? `That makes ${weeks} week${weeks === 1 ? '' : 's'} with five study days each.` : 'You know every module. Pick a mock interview instead.'}</p>
      </form>
      <div className="three">
        <Link to="/visualizer" className="feat neon blue"><Icon name="play" size={30} /><h3>Watch it run</h3><p>All 70 topics as real Python, step by step, with your own values</p></Link>
        <Link to="/plan" className="feat neon violet"><Icon name="book" size={30} /><h3>Personalized curriculum</h3><p>A weekly plan, lessons, quizzes and reviews at the right time</p></Link>
        <Link to="/interviews" className="feat neon teal"><Icon name="mic" size={30} /><h3>Mock interviews</h3><p>Coding tasks on the clock, tested and scored right away</p></Link>
      </div>
      {next && <section className="sec"><div className="row between"><h2>Continue</h2></div><Link className="card pad row between" to={`/learn/${next.code}`}><span><b>{next.title}</b><span className="soft" style={{ display: 'block' }}>{next.code}, {topicProgress(progress[next.code], study[next.code]).percent}% done</span></span><Icon name="arrow" /></Link></section>}
      <section className="sec"><div className="row between"><h2>Seven modules, {TOPICS.length} topics</h2><Link className="btn sm ghost" to="/plan?view=all">All topics</Link></div>
        <div className="tiles">{MODULES.map((m, i) => { const ts = topicsOf(m.id), pc = Math.round(ts.reduce((n, t) => n + topicProgress(progress[t.code], study[t.code]).percent, 0) / ts.length); return <Link key={m.id} to={`/plan?view=all#${m.id}`} className="tile card"><code>Module {i + 1}</code><b>{m.name}</b><span className="soft">{m.blurb}</span><span className="meter" role="img" aria-label={`${pc} percent done`}><i style={{ width: `${pc}%` }} /></span></Link> })}</div></section>
    </>
  )
}
