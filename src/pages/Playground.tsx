import { useEffect, useState } from 'react'
import { Editor } from '../components/Code'
import Workspace from '../components/Workspace'
import { useStore } from '../store'
import { Icon } from '../ui/icons'

const EXAMPLES: [string, string][] = [
  ['Start here', '# Write Python here and press "Run and watch".\nnumbers = [4, 8, 15, 16]\ntotal = 0\nfor n in numbers:\n    total = total + n\nprint("total:", total)\n'],
  ['With a picture', '#@ array numbers; at=i; done=i\n#@ stat total\nnumbers = [4, 8, 15, 16]\ntotal = 0\nfor i in range(len(numbers)):\n    total += numbers[i]  #: Add {numbers[i]}. The total is {total}\nprint("total:", total)\n'],
  ['Recursion', '#@ calltree fib\ndef fib(n):  #: Call fib({n})\n    if n < 2:\n        return n  #: The answer for {n} is known\n    return fib(n - 1) + fib(n - 2)  #: fib({n}) = {_}\n\nprint(fib(4))\n'],
  ['A graph', '#@ graph friends; at=person; visited=seen\nfriends = {"Ana": ["Ben", "Cem"], "Ben": ["Ana", "Dia"], "Cem": ["Ana"], "Dia": ["Ben"]}\nseen = []\ntodo = ["Ana"]\nwhile todo:\n    person = todo.pop(0)\n    if person in seen:\n        continue\n    seen.append(person)  #: Visit {person}\n    todo += friends[person]\nprint(seen)\n'],
  ['Find the mistake', '# This should print the largest number. Why does it not?\nnumbers = [-5, -2, -9]\nlargest = 0\nfor n in numbers:\n    if n > largest:\n        largest = n\nprint("largest:", largest)\n'],
]
const VIEWS = ['array a; at=i,j; range=lo,hi; done=i', 'bars a; at=i', 'map d; at=key', 'grid table; at=(r, c)', 'stack s', 'queue q', 'linked head; at=node', 'tree root; at=node', 'heap h; at=i', 'graph g; at=v; visited=seen', 'calltree f', 'stat x, y', 'hbar counts', 'chart values']
export default function Playground() {
  const saved = useStore(s => s.drafts.playground), setDraft = useStore(s => s.setDraft), [text, setText] = useState(saved ?? EXAMPLES[0][1]), [ran, setRan] = useState<string | null>(null)
  useEffect(() => { document.title = 'Playground | DSA Visualizer' }, [])
  const put = (t: string) => { setText(t); setDraft('playground', t) }
  return (
    <>
      <div className="page-h"><div><h1>Playground</h1><p>Write your own Python and see every line run. It stays in your browser and is saved while you type.</p></div><label className="row">Example<select value="" onChange={e => { const x = EXAMPLES[+e.target.value]; if (x) { put(x[1]); setRan(x[1]) } }}><option value="">Choose one</option>{EXAMPLES.map(([n], i) => <option key={n} value={i}>{n}</option>)}</select></label></div>
      <div style={{ display: 'grid', gap: 14 }}>
        <Editor label="Your Python code" value={text} onChange={put} onRun={() => setRan(text)} rows={16} />
        <div className="row"><button className="btn primary" onClick={() => setRan(text)}><Icon name="play" size={18} />Run and watch</button><span className="soft">Works offline once the page is loaded.</span></div>
        {ran !== null && <Workspace title="Your program" script={ran} values={{}} />}
        <details className="card pad"><summary><b>How to add pictures and notes</b></summary><div className="lesson-text" style={{ marginTop: 14, gap: 12 }}><p>Add a line that begins with <code>#@</code> to draw a value. Add <code>#:</code> behind a line to write a note, with values in curly brackets. If you write notes, only those lines are shown as key steps.</p><ul>{VIEWS.map(v => <li key={v}><code>#@ {v}</code></li>)}</ul><p>Available modules: math, random, collections, heapq, bisect, itertools, functools, dataclasses, json, copy, hashlib, statistics, string. Files, the internet and input() are not available here.</p></div></details>
      </div>
    </>
  )
}
