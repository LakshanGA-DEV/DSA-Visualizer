import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CodeBlock, Editor } from '../components/Code'
import { LEVEL, TASK_BY_ID, TASKS, type Task } from '../content/tasks'
import { TOPIC_BY_CODE } from '../content/topics'
import type { Check } from '../engine/run'
import { useStore } from '../store'
import { Icon } from '../ui/icons'
import { lab } from '../worker/client'

/** Tests 6, cost question 2, explanation 2, half a point off for each hint. */
export const scoreOf = (passed: number, tests: number, costRight: boolean, points: number, of: number, hints: number) => Math.max(0, Math.round((6 * (passed / tests) + (costRight ? 2 : 0) + 2 * (points / of) - hints * 0.5) * 2) / 2)
export default function Interview() {
  const { id = '' } = useParams(), t = TASK_BY_ID[id]
  return t ? <Page key={t.id} t={t} /> : <div className="page-h"><h1>No interview called {id}</h1><Link className="btn" to="/interviews">All interviews</Link></div>
}
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window
type Tab = 'feedback' | 'code' | 'score'
function Page({ t }: { t: Task }) {
  const key = `iv-${t.id}`, { setDraft, addInterview } = useStore.getState(), [code, setCode] = useState(useStore.getState().drafts[key] ?? t.start), [checks, setChecks] = useState<Check[] | null>(null), [err, setErr] = useState(''), [out, setOut] = useState(''), [busy, setBusy] = useState(false)
  const [hints, setHints] = useState(0), [cost, setCost] = useState(-1), [said, setSaid] = useState<number[]>([]), [done, setDone] = useState<number | null>(null), [tab, setTab] = useState<Tab>('feedback'), [talk, setTalk] = useState(false), [paused, setPaused] = useState(false), [sec, setSec] = useState(0)
  const passed = checks?.filter(c => c.ok).length ?? 0, now = scoreOf(passed, t.tests.length, cost === t.cost.right, said.length, t.points.length, hints), next = TASKS[(TASKS.indexOf(t) + 1) % TASKS.length], left = t.minutes * 60 - sec, live = useRef(true)
  useEffect(() => { document.title = `${t.title} | Mock interview`; live.current = true; return () => { live.current = false; if (canSpeak) window.speechSynthesis.cancel() } }, [t])
  useEffect(() => { if (paused || done !== null) return; const k = setInterval(() => setSec(s => s + 1), 1000); return () => clearInterval(k) }, [paused, done])
  const speak = () => { if (talk) { window.speechSynthesis.cancel(); setTalk(false); return } const u = new SpeechSynthesisUtterance(t.ask); u.lang = 'en-US'; u.rate = 0.95; u.onend = u.onerror = () => setTalk(false); window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); setTalk(true) }
  const test = () => { setBusy(true); lab.check(code, t.tests).then(r => { if (!live.current) return; setChecks(r.checks); setErr(r.error ?? ''); setOut(r.out); setBusy(false); setTab('feedback') }, (e: Error) => { if (live.current) { setErr(e.message); setChecks(null); setBusy(false) } }) }
  const finish = () => { setDone(now); setTab('score'); addInterview({ id: `${Date.now()}`, at: new Date().toISOString(), task: t.id, score: now, passed, tests: t.tests.length, minutes: Math.max(1, Math.round(sec / 60)) }) }
  const mm = `${Math.floor(Math.abs(left) / 60)}:${String(Math.abs(left) % 60).padStart(2, '0')}`
  return (
    <>
      <div className="page-h"><div><h1>Mock Interview: {t.title}</h1><p>{LEVEL[t.level]}. Topics: {t.topics.map((c, i) => <span key={c}>{i > 0 && ', '}<Link to={`/learn/${c}`} style={{ textDecoration: 'underline' }}>{TOPIC_BY_CODE[c].title}</Link></span>)}</p></div><span className="pill" role="timer" aria-label={left >= 0 ? `${mm} left` : `${mm} over time`} style={left < 0 ? { color: 'var(--t-bad)' } : undefined}><Icon name="clock" size={19} />{left < 0 ? '+' : ''}{mm}</span></div>
      <div className="iv">
        <div style={{ display: 'grid', gap: 14, minWidth: 0 }}>
          <div className="iv-scene"><div className="bubble">{t.ask}</div><div className={`wave${talk ? ' on' : ''}`} aria-hidden="true">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ '--i': (i * 7) % 11 } as CSSProperties} />)}</div></div>
          <div className="iv-ctl">{canSpeak && <button className="btn" onClick={speak}><Icon name="sound" size={18} />{talk ? 'Stop reading' : 'Read it aloud'}</button>}<button className="btn" onClick={() => setPaused(!paused)} disabled={done !== null}><Icon name="clock" size={18} />{paused ? 'Continue the clock' : 'Pause the clock'}</button><button className="btn" disabled={hints >= t.hints.length || done !== null} onClick={() => setHints(hints + 1)}><Icon name="bulb" size={18} />{hints >= t.hints.length ? 'No more hints' : `Hint ${hints + 1} of ${t.hints.length}`}</button></div>
          {hints > 0 && <ul className="card pad" style={{ display: 'grid', gap: 9 }}>{t.hints.slice(0, hints).map((h, i) => <li key={i} className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}><Icon name="bulb" size={18} /><span>{h}</span></li>)}</ul>}
          <Editor label="Your answer in Python" value={code} onChange={v => { setCode(v); setDraft(key, v) }} onRun={test} rows={20} />
          <div className="row"><button className="btn primary" onClick={test} disabled={busy}><Icon name="play" size={18} />{busy ? 'Testing…' : 'Run the tests'}</button><button className="btn" onClick={() => { setCode(t.start); setDraft(key, null) }}>Start again</button></div>
        </div>
        <div className="iv-side neon">
          <div className="tabs" role="tablist" aria-label="Interview">{(['feedback', 'code', 'score'] as const).map(x => <button key={x} role="tab" aria-selected={tab === x} aria-controls="ivp" onClick={() => setTab(x)}>{x === 'feedback' ? 'Feedback' : x === 'code' ? 'Solution' : 'Score'}</button>)}</div>
          <div className="iv-b" id="ivp" role="tabpanel">
            {tab === 'feedback' && <>
              {err ? <p className="note bad" role="alert">{err}</p> : !checks ? <p className="soft">Write your answer and run the {t.tests.length} tests. You can run them as often as you like.</p> : <div role="status" style={{ display: 'grid', gap: 8 }}><b>{passed} of {checks.length} tests passed</b>{checks.map((c, i) => <div key={i} className={`res${c.ok ? '' : ' no'}`}><Icon name={c.ok ? 'check' : 'x'} size={17} /><span><code>{c.call.length > 90 ? c.call.slice(0, 89) + '…' : c.call}</code>{!c.ok && <span className="soft" style={{ display: 'block' }}>expected {c.want}, got {c.got}</span>}</span></div>)}</div>}
              {out && <pre className="out card">{out}</pre>}
              <fieldset><legend style={{ fontWeight: 600, marginBottom: 6 }}>What does your answer cost?</legend>{t.cost.options.map((o, i) => <button key={o} className={`opt${cost < 0 ? '' : i === t.cost.right ? ' right' : i === cost ? ' wrong' : ' off'}`} disabled={cost >= 0} onClick={() => setCost(i)}><span>{o}</span></button>)}{cost >= 0 && <p className="soft" style={{ marginTop: 8 }} role="status">{t.cost.why}</p>}</fieldset>
              <fieldset><legend style={{ fontWeight: 600, marginBottom: 2 }}>Be honest: which of these did you say or do?</legend>{t.points.map((p, i) => <label key={p} className="tick"><input type="checkbox" disabled={done !== null} checked={said.includes(i)} onChange={() => setSaid(said.includes(i) ? said.filter(x => x !== i) : [...said, i])} /><span>{p}</span></label>)}</fieldset>
              {done === null ? <button className="btn primary" onClick={finish} disabled={!checks}>Finish the interview</button> : <Link className="btn primary" to={`/interviews/${next.id}`}>Next question <Icon name="arrow" size={17} /></Link>}
            </>}
            {tab === 'code' && (done !== null || passed === t.tests.length ? <CodeBlock name="One good solution" code={t.solution} /> : <p className="soft">A model solution appears here when all tests pass or when you finish the interview.</p>)}
            {tab === 'score' && <><div className="row between"><b>{done === null ? 'Score so far' : 'Final score'}</b><span className="score">{done ?? now}<small> / 10</small></span></div>
              <table className="tbl"><tbody><tr><td>Tests</td><td>{passed} of {t.tests.length} → {(6 * passed / t.tests.length).toFixed(1)} of 6</td></tr><tr><td>Cost question</td><td>{cost < 0 ? 'open' : cost === t.cost.right ? '2 of 2' : '0 of 2'}</td></tr><tr><td>Explanation (your own judgement)</td><td>{(2 * said.length / t.points.length).toFixed(1)} of 2</td></tr><tr><td>Hints</td><td>{hints ? `−${hints * 0.5}` : 'none'}</td></tr></tbody></table>
              {done !== null && <><p className="soft">{done >= 8 ? 'Strong. Explain it to somebody without notes tomorrow.' : done >= 5 ? 'Good base. Read the lesson again where you lost points, then repeat the task in a few days.' : 'Watch the visualizer for this topic first. Then try again from the empty start.'}</p><Link className="btn" to={`/learn/${t.topics[0]}`}>Lesson: {TOPIC_BY_CODE[t.topics[0]].title}</Link><Link className="btn primary" to={`/interviews/${next.id}`}>Next question <Icon name="arrow" size={17} /></Link></>}</>}
          </div>
        </div>
      </div>
    </>
  )
}
