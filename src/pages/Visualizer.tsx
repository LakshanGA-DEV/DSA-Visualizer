import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Editor, useCopy } from '../components/Code'
import Fill from '../components/Fill'
import { Steps } from '../components/Measure'
import Workspace from '../components/Workspace'
import { loadScript } from '../content/lessons'
import { racerFor } from '../content/race'
import { MODULES, TOPIC_BY_CODE, topicsOf, type Topic } from '../content/topics'
import { isLiteral, readSource } from '../engine/source'
import { useStore } from '../store'
import { Icon } from '../ui/icons'

export default function Visualizer() {
  const { code } = useParams(), last = useStore(s => s.last), t = TOPIC_BY_CODE[(code ?? '').toUpperCase()]
  if (!code) return <Navigate to={`/visualizer/${last ?? 'DSA032'}`} replace />
  return t ? <Page key={t.code} t={t} /> : <div className="page-h"><h1>No visualizer called {code}</h1><Link className="btn" to="/plan?view=all">All topics</Link></div>
}
const TABS = [['watch', 'Visualize'], ['steps', 'Measure steps'], ['fill', 'Fill the gaps'], ['edit', 'Edit the code']] as const
function Page({ t }: { t: Topic }) {
  const [sp, setSp] = useSearchParams(), nav = useNavigate(), [script, setScript] = useState(''), [err, setErr] = useState(false), tab = TABS.find(x => x[0] === sp.get('tab'))?.[0] ?? 'watch'
  const { set, markWatched, setDraft } = useStore.getState(), saved = useStore(s => s.drafts[t.code]), [draft, setDraftText] = useState<string | null>(saved ?? null), [ran, setRan] = useState<{ text: string; n: number } | null>(null), run = (t: string) => setRan(r => ({ text: t, n: (r?.n ?? 0) + 1 }))
  // values in the address let you share a link; anything that is not plain data is ignored
  const values = Object.fromEntries([...sp].filter(([k, v]) => k.startsWith('v.') && v.length < 500 && isLiteral(v)).map(([k, v]) => [k.slice(2), v])), [msg, copy] = useCopy(() => window.location.href)
  useEffect(() => { document.title = `${t.title}, step by step | DSA Visualizer`; set({ last: t.code }); loadScript(t.code).then(setScript, () => setErr(true)) }, [t, set])
  const put = (v: Record<string, string>) => { const n = new URLSearchParams([...sp].filter(([k]) => !k.startsWith('v.'))); Object.entries(v).forEach(([k, x]) => n.set(`v.${k}`, x)); setSp(n, { replace: true }) }, go = (id: string) => { const n = new URLSearchParams(sp); if (id === 'watch') n.delete('tab'); else n.set('tab', id); setSp(n, { replace: true }) }
  const racer = racerFor(t.code), text = draft ?? script, cost = script ? readSource(script).cost : null
  return (
    <>
      <div className="row between" style={{ padding: '8px 0 14px' }}><h1 className="sr-only">{t.title}, step by step</h1>
        <label style={{ flex: '0 1 390px' }}><span className="sr-only">Topic</span><select style={{ width: '100%', fontWeight: 600 }} value={t.code} onChange={e => nav(`/visualizer/${e.target.value}`)}>{MODULES.map(m => <optgroup key={m.id} label={m.name}>{topicsOf(m.id).map(x => <option key={x.code} value={x.code}>{x.title}</option>)}</optgroup>)}</select></label>
        <div className="tabs" role="tablist" aria-label="Views">{TABS.map(([id, l]) => <button key={id} role="tab" aria-selected={tab === id} aria-controls="vp" onClick={() => go(id)}>{l}</button>)}</div>
        <div className="row"><button className="btn sm" onClick={copy}>{msg === 'Copy' ? 'Copy link' : msg}</button><Link className="btn sm" to={`/learn/${t.code}`}><Icon name="book" size={16} />Lesson</Link></div></div>
      <div id="vp" role="tabpanel">
        {err ? <p className="note bad" role="alert">The code could not be loaded. Reload the page.</p> : !script ? <span className="loading" role="status" aria-label="Loading" /> : tab === 'watch' ? <>
          <Workspace title={t.title} script={script} values={values} onValues={put} onEnd={() => markWatched(t.code)} />
          {cost && <p className="card pad row" style={{ marginTop: 14 }}><span><b>Time</b> {cost.time}</span><span><b>Memory</b> {cost.space}</span>{racer && <Link className="btn sm" to={`/race?${racer.group === 'search' ? 'g=search&' : ''}r=${racer.ids}`}>Race it against others</Link>}</p>}</>
          : tab === 'steps' ? <Steps script={script} /> : tab === 'fill' ? <Fill code={t.code} script={script} /> : <div style={{ display: 'grid', gap: 14 }}>
            <p className="soft">Change anything and run it. Lines that begin with <code>#@</code> draw the pictures and <code>#:</code> writes the notes. You can keep them, change them or delete them.</p>
            <Editor label={`Python code for ${t.title}`} value={text} onChange={v => { setDraftText(v); setDraft(t.code, v) }} onRun={() => run(text)} rows={18} />
            <div className="row"><button className="btn primary" onClick={() => run(text)}><Icon name="play" size={18} />Run and watch</button>{draft !== null && draft !== script && <button className="btn" onClick={() => { setDraftText(null); setDraft(t.code, null); setRan(null) }}>Back to the original</button>}</div>
            {ran && <Workspace key={ran.n} title="Your version" script={ran.text} values={{}} own />}</div>}
      </div>
    </>
  )
}
