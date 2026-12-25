import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CodeBlock } from '../components/Code'
import { Steps } from '../components/Measure'
import { listOf, SEARCHES, SHAPES, SORTS, type RaceShape, type Racer } from '../content/race'
import { shotAt, type Lap } from '../engine/race'
import { useStore } from '../store'
import { Icon } from '../ui/icons'
import { lab, Superseded } from '../worker/client'

const COLORS = ['blue', 'pink', 'green', 'violet'], PLACE = ['1st', '2nd', '3rd', '4th']
const clamp = (v: string | null, lo: number, hi: number, d: number) => { const n = Number(v); return v !== null && Number.isInteger(n) && n >= lo && n <= hi ? n : d }
const racersOf = (key: string): Racer[] => key.split(',').map(id => [...SORTS, ...SEARCHES].find(r => r.id === id)!)
export default function Race() {
  const [sp, setSp] = useSearchParams(), search = sp.get('g') === 'search', all = search ? SEARCHES : SORTS, picked = (sp.get('r') ?? '').split(',').filter(x => all.some(r => r.id === x)), ids = picked.length > 1 ? picked.slice(0, 4) : search ? SEARCHES.map(r => r.id) : ['insertion', 'merge', 'quick']
  const shape = (SHAPES.find(s => s[0] === sp.get('s'))?.[0] ?? 'mixed') as RaceShape, n = clamp(sp.get('n'), 8, 48, 24), seed = clamp(sp.get('x'), 1, 9999, 1), target = clamp(sp.get('t'), 0, 200, Math.round(n * 0.8) * 2 + 1), key = ids.join()
  const racers = racersOf(key), data = useMemo(() => (search ? Array.from({ length: n }, (_, i) => 2 * i + 1) : listOf(shape, n, seed)), [search, shape, n, seed])
  const [laps, setLaps] = useState<Lap[] | null>(null), [err, setErr] = useState(''), [at, setAt] = useState(0), [on, setOn] = useState(false), speed = useStore(s => s.speed), setStore = useStore(s => s.set), [view, setView] = useState<Racer | null>(null)
  const max = laps ? Math.max(...laps.map(l => l.steps)) : 0, order = laps ? [...new Set(laps.map(l => l.steps))].sort((a, b) => a - b) : []
  useEffect(() => { document.title = 'Algorithm race | DSA Visualizer' }, [])
  useEffect(() => {
    let live = true
    setLaps(null); setAt(0); setOn(false); setErr(''); setView(null)
    void (async () => { const out: Lap[] = []; for (const r of racersOf(key)) out.push(await lab.lap(`${r.code}\ntarget = ${target}`, r.call, data, r.watch)); if (live) setLaps(out) })().catch((e: Error) => { if (live && !(e instanceof Superseded)) setErr(e.message) })
    return () => { live = false }
  }, [key, data, target])
  // The slowest one needs about twelve seconds at normal speed, so the distances stay fair and nobody waits long.
  useEffect(() => { if (!on || !max) return; let k = 0, last = performance.now(); const go = (now: number) => { const d = now - last; last = now; setAt(v => { const x = Math.min(max, v + (d / 12000) * max * speed); if (x >= max) setOn(false); return x }); k = requestAnimationFrame(go) }; k = requestAnimationFrame(go); return () => cancelAnimationFrame(k) }, [on, max, speed])
  const put = (v: Record<string, string>) => { const q = new URLSearchParams(sp); for (const k in v) if (v[k]) q.set(k, v[k]); else q.delete(k); setSp(q, { replace: true }) }
  const flip = (id: string) => { const next = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]; if (next.length > 1 && next.length < 5) put({ r: next.join() }) }
  const growth = racers.map(r => r.code).join('\n\n') + '\n\ndef numbers(n):\n    return [(k * 37) % 101 for k in range(n)]\n\ntarget = -1\n' + racers.map(r => `#% ${r.name} ; ${r.cost} ; ${search ? 'list(range(n))' : 'numbers(n)'} | ${r.call.replace(/data/g, 'x')} ; 8,16,32,64,96`).join('\n'), top = Math.max(...data)
  return (
    <>
      <div className="page-h"><div><h1>Algorithm race</h1><p>The same list for everybody. Each algorithm moves on after every statement, so the one that needs fewer steps really arrives first.</p></div><div className="tabs" role="group" aria-label="What is raced"><button aria-pressed={!search} onClick={() => setSp({})}>Sorting</button><button aria-pressed={search} onClick={() => setSp({ g: 'search' })}>Searching</button></div></div>
      <div className="ask neon race-set">
        <div className="chips" role="group" aria-label="Who races, two to four">{all.map(r => <button key={r.id} className="chip" aria-pressed={ids.includes(r.id)} onClick={() => flip(r.id)}>{r.name}</button>)}</div>
        <div className="row">{search ? <label>Look for<input type="number" min={0} max={200} value={target} onChange={e => put({ t: e.target.value })} /></label> : <label>List<select value={shape} onChange={e => put({ s: e.target.value === 'mixed' ? '' : e.target.value })}>{SHAPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>}<label className="grow">Length: {n}<input type="range" min={8} max={48} step={4} value={n} style={{ '--v': `${((n - 8) / 40) * 100}%` } as CSSProperties} onChange={e => put({ n: e.target.value, t: '' })} /></label>{!search && <button className="btn" onClick={() => put({ x: String((seed % 9999) + 1) })}>Shuffle again</button>}</div>
      </div>
      {err && <p className="note bad" role="alert">{err}</p>}{!laps && !err && <span className="loading" role="status" aria-label="Running" />}
      {laps && laps.length === racers.length && <>
        <div className="lanes2">{racers.map((r, k) => { const l = laps[k], s = l.shots.length ? shotAt(l.shots, at) : null, done = at >= l.steps, place = order.indexOf(l.steps); return <section key={r.id} className={`lane2 neon ${COLORS[k]}`} aria-label={r.name}>
          <header className="row between"><h2 className="h3">{r.name}</h2><span className={done ? 'place' : 'soft'}>{done ? `${PLACE[place]}, ${l.steps} steps` : `${Math.floor(at)} steps`}</span></header>
          {l.error ? <p className="note bad">{l.error}</p> : <div className="rbars" role="img" aria-label={done ? `${r.name} is ready after ${l.steps} steps` : `${r.name} at work`}>{s?.a.map((v, i) => <i key={i} className={done ? 'done' : s.at.includes(i) ? 'at' : ''} style={{ height: `${Math.max(3, (100 * v) / top)}%` }} />)}</div>}
          <footer className="row between"><span className="soft">{search && done ? (l.result === '-1' ? 'not in the list' : `found at position ${l.result}`) : `about ${r.cost.replace('n^2', 'n²')} steps`}</span><span className="row"><button className="btn ghost sm" aria-expanded={view === r} onClick={() => setView(view === r ? null : r)}>Code</button>{r.topic && <Link className="btn ghost sm" to={`/learn/${r.topic}`}>Lesson</Link>}</span></footer></section> })}</div>
        <div className="player card race-p" role="group" aria-label="Playback"><button className="btn icon" onClick={() => { setOn(false); setAt(0) }} aria-label="Back to the start"><Icon name="refresh" size={18} /></button><button className="btn primary play" onClick={() => { if (at >= max) setAt(0); setOn(!on) }}>{on ? 'Pause' : at >= max ? 'Race again' : 'Start the race'}</button><input type="range" min={0} max={max} step={1} value={Math.floor(at)} aria-label="Steps" style={{ '--v': `${(100 * at) / (max || 1)}%` } as CSSProperties} onChange={e => { setOn(false); setAt(+e.target.value) }} /><span className="count">{Math.floor(at)} / {max}</span><select value={speed} aria-label="Speed" onChange={e => setStore({ speed: +e.target.value })}>{[0.5, 1, 2, 4, 8].map(x => <option key={x} value={x}>{x}×</option>)}</select></div>
        {view && <div style={{ marginTop: 14 }}><CodeBlock name={view.name} code={view.code} /></div>}
        <section className="sec"><Steps script={growth} /></section>
      </>}
    </>
  )
}
