import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { TOPIC_BY_CODE, TOPICS } from '../content/topics'
import { useStore } from '../store'
import TopicRow from '../ui/TopicRow'

export default function Bookmarks() {
  const marks = useStore(s => s.marks).map(c => TOPIC_BY_CODE[c]).filter(Boolean), notes = useStore(s => s.notes), noted = TOPICS.filter(t => notes[t.code])
  useEffect(() => { document.title = 'Bookmarks | DSA Visualizer' }, [])
  return (
    <>
      <div className="page-h"><div><h1>Bookmarks</h1><p>Topics you saved, and all your notes in one place.</p></div></div>
      {marks.length ? marks.map(t => <TopicRow key={t.code} t={t} />) : <p className="card pad">No bookmarks yet. Press “Bookmark” in any lesson. <Link to="/plan?view=all" style={{ textDecoration: 'underline' }}>Show all topics</Link></p>}
      <section className="sec"><h2 className="h3">My notes</h2>{noted.length ? noted.map(t => <Link key={t.code} className="card pad" to={`/learn/${t.code}`} style={{ display: 'grid', gap: 6 }}><b>{t.title}</b><span className="soft" style={{ whiteSpace: 'pre-wrap' }}>{notes[t.code]}</span></Link>) : <p className="card pad soft">Your notes from the lessons appear here.</p>}</section>
    </>
  )
}
