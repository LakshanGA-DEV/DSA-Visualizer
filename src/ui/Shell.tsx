import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import goalArt from '../art/goal.webp'
import me from '../art/interviewer.webp'
import { PLAN_GOALS, buildPlan } from '../content/plan'
import { TASKS } from '../content/tasks'
import { TOPIC_BY_CODE, TOPICS } from '../content/topics'
import { dueCodes, streak, topicProgress, useStore } from '../store'
import { Icon, type IconName } from './icons'

const NAV: { to: string; label: string; icon: IconName; also?: string }[] = [
  { to: '/', label: 'Home', icon: 'home' }, { to: '/match', label: 'Algorithm Match', icon: 'target' }, { to: '/plan', label: 'Learning Plan', icon: 'book', also: '/learn' }, { to: '/interviews', label: 'Mock Interviews', icon: 'mic' },
  { to: '/visualizer', label: 'Visualizer', icon: 'play', also: '/race' }, { to: '/playground', label: 'Playground', icon: 'code' }, { to: '/progress', label: 'Progress', icon: 'chart' }, { to: '/bookmarks', label: 'Bookmarks', icon: 'mark' },
]
export const Mark = ({ size = 40 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="mk" x1="0" x2="1"><stop stopColor="#28d2ff" /><stop offset=".55" stopColor="#7b7bff" /><stop offset="1" stopColor="#f45bff" /></linearGradient></defs><path d="M6 33 20 7l14 26M12.500 24h15" fill="none" stroke="url(#mk)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="20" cy="7" r="4.200" fill="#b58bff" /><circle cx="6.500" cy="32.500" r="4.200" fill="#28d2ff" /><circle cx="33.500" cy="32.500" r="4.200" fill="#f45bff" /></svg>

/** The goal chosen on the home page, with the share of its topics that are finished. */
export function useGoal() {
  const plan = useStore(s => s.plan), progress = useStore(s => s.progress), study = useStore(s => s.study), topics = plan ? buildPlan(plan.goal, plan.minutes, plan.known).flatMap(w => w.topics) : TOPICS
  return { name: PLAN_GOALS.find(g => g.id === plan?.goal)?.name ?? 'All 70 topics', percent: topics.length ? Math.round(topics.reduce((n, t) => n + topicProgress(progress[t.code], study[t.code]).percent, 0) / topics.length) : 0 }
}
function Goal() {
  const g = useGoal()
  return <Link to="/plan" className="goal neon pink"><img src={goalArt} alt="" /><span className="star"><Icon name="star" size={22} /></span><span className="soft" style={{ display: 'block', fontSize: '.92rem' }}>Your goal</span><b>{g.name}</b><span className="row"><span className="meter grow" role="img" aria-label={`${g.percent} percent done`}><i style={{ width: `${g.percent}%` }} /></span>{g.percent}%</span></Link>
}
function useOutside(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { if (!open) return; const d = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close() }, k = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }; document.addEventListener('pointerdown', d); document.addEventListener('keydown', k); return () => { document.removeEventListener('pointerdown', d); document.removeEventListener('keydown', k) } }, [open, close])
  return ref
}
function Reviews() {
  const [open, setOpen] = useState(false), study = useStore(s => s.study), remind = useStore(s => s.remind), due = dueCodes(study), ref = useOutside(open, () => setOpen(false))
  return <div ref={ref} style={{ position: 'relative' }}><button className="round" aria-expanded={open} aria-label={due.length ? `Reviews, ${due.length} due` : 'Reviews'} onClick={() => setOpen(!open)}><Icon name="bell" size={23} />{remind && due.length > 0 && <span className="dot" />}</button>
    {open && <div className="pop">{due.length ? due.slice(0, 7).map(c => <Link key={c} to={`/learn/${c}#quiz`} onClick={() => setOpen(false)}>{TOPIC_BY_CODE[c]?.title}<small>{c} is due for review</small></Link>) : <p>Nothing to review today. After a quiz, topics are listed here after 1, 3, 7, 21 and 60 days, if you want to repeat them.</p>}</div>}</div>
}
function Me() {
  const [open, setOpen] = useState(false), ref = useOutside(open, () => setOpen(false)), calm = useStore(s => s.calm), remind = useStore(s => s.remind), set = useStore(s => s.set)
  return <div ref={ref} style={{ position: 'relative' }}><button className="me" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><img src={me} alt="" /></button>
    {open && <div className="pop"><Link to="/progress" onClick={() => setOpen(false)}>My progress<small>Streak, reviews and backup</small></Link><button className="item" role="switch" aria-checked={!calm} onClick={() => set({ calm: !calm })}>Animations: {calm ? 'off' : 'on'}<small>Glow and moving edges</small></button><button className="item" role="switch" aria-checked={remind} onClick={() => set({ remind: !remind })}>Review dot: {remind ? 'on' : 'off'}<small>A red dot on the bell when a review is due</small></button></div>}</div>
}
const PAGES: [string, string, string][] = [...NAV.map((n): [string, string, string] => [n.label, n.to, 'page']), ['Algorithm race', '/race', 'page']]
function Palette({ open, close }: { open: boolean; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), nav = useNavigate(), [q, setQ] = useState(''), [k, setK] = useState(0)
  useEffect(() => { const d = ref.current; if (open && !d?.open) { setQ(''); setK(0); d?.showModal() } else if (!open && d?.open) d.close() }, [open])
  const words = q.toLowerCase().split(/\s+/).filter(Boolean), hit = (s: string) => words.every(w => s.toLowerCase().includes(w))
  const list = [...TOPICS.filter(t => hit(`${t.code} ${t.title} ${t.def}`)).sort((a, b) => +hit(b.title) - +hit(a.title)).map(t => [t.title, `/learn/${t.code}`, t.code]), ...TASKS.filter(t => hit(t.title)).map(t => [t.title, `/interviews/${t.id}`, 'interview']), ...PAGES.filter(p => hit(p[0]))].slice(0, 40)
  const go = (to: string) => { close(); nav(to) }
  return (
    <dialog ref={ref} className="palette" aria-label="Search" onClose={close} onClick={e => { if (e.target === ref.current) close() }}>
      <input type="search" aria-label="Search topics, interviews and pages" placeholder="Search topics, interviews and pages" value={q} onChange={e => { setQ(e.target.value); setK(0) }} onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); setK(v => Math.min(list.length - 1, v + 1)) } else if (e.key === 'ArrowUp') { e.preventDefault(); setK(v => Math.max(0, v - 1)) } else if (e.key === 'Enter' && list[k]) go(list[k][1]) }} />
      <ul>{list.map(([name, to, kind], i) => <li key={to + name}><Link to={to} className={i === k ? 'on' : ''} onClick={close}><span>{name}</span><small>{kind}</small></Link></li>)}{!list.length && <li className="pad soft">Nothing found for “{q}”.</li>}</ul>
    </dialog>
  )
}
export default function Shell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false), [find, setFind] = useState(false), { pathname } = useLocation(), activity = useStore(s => s.activity), calm = useStore(s => s.calm), days = streak(activity)
  useEffect(() => setMenu(false), [pathname])
  useEffect(() => { document.documentElement.classList.toggle('calm', calm) }, [calm])
  useEffect(() => { const h = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setFind(true) } else if (e.key === 'Escape') setMenu(false) }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h) }, [])
  return (
    <div className="app">
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to the content</a>
      {menu && <button className="shade" aria-label="Close the menu" onClick={() => setMenu(false)} />}
      <aside className={`rail${menu ? ' open' : ''}`} id="menu">
        <Link to="/" className="brand"><Mark /><span>DSA <b>Visualizer</b></span></Link>
        <nav className="nav" aria-label="Main">{NAV.map(n => { const on = n.to === '/' ? pathname === '/' : pathname.startsWith(n.to) || (!!n.also && pathname.startsWith(n.also)); return <NavLink key={n.to} to={n.to} aria-current={on ? 'page' : undefined}><Icon name={n.icon} />{n.label}</NavLink> })}</nav>
        <Goal />
      </aside>
      <div className="main">
        <header className="top">
          <button className="round burger" aria-label="Open the menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}><Icon name="menu" size={24} /></button>
          <button className="find" aria-label="Search topics and interviews, Ctrl K" onClick={() => setFind(true)}><Icon name="search" /><span className="long">Search topics and interviews</span><kbd>Ctrl K</kbd></button>
          <span className="grow" />
          <Link to="/progress" className="pill" aria-label={`${days}-day streak`}><Icon name="flame" size={21} /><b>{days}<span>-day streak</span></b></Link><Reviews /><Me />
        </header>
        <main id="main" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
        <footer className="foot">Your progress is stored only in this browser. Save a backup on the <Link to="/progress" style={{ textDecoration: 'underline' }}>Progress</Link> page. <a href="landing.html" style={{ textDecoration: 'underline' }}>About this app</a></footer>
      </div>
      <Palette open={find} close={() => setFind(false)} />
    </div>
  )
}
