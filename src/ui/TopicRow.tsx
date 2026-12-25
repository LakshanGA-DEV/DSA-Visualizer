import { Link } from 'react-router-dom'
import { PRIORITY, type Topic } from '../content/topics'
import { topicProgress, useStore } from '../store'
import { Icon } from './icons'

export const Pri = ({ p }: { p: Topic['pr'] }) => <span className={`pri ${p}`}>{PRIORITY[p]}</span>
export default function TopicRow({ t }: { t: Topic }) {
  const st = topicProgress(useStore(s => s.progress[t.code]), useStore(s => s.study[t.code]))
  return (
    <div className="lrow"><span className={`st ${st.status}`} title={st.status}><Icon name={st.status === 'mastered' ? 'check' : st.status === 'learning' ? 'pulse' : 'layers'} size={18} /></span>
      <Link className="t" to={`/learn/${t.code}`}><b>{t.title}</b><small style={{ display: 'block' }}>{t.code}{st.percent ? `, ${st.percent}% done` : ''}</small></Link>
      <Pri p={t.pr} /><Link className="go" to={`/visualizer/${t.code}`} aria-label={`Watch ${t.title}`}><Icon name="play" size={27} /></Link></div>
  )
}
