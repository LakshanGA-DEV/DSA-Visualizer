import { renderToString } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { expect, it } from 'vitest'
import { runSource } from '../src/engine/run'
import { PanelView } from '../src/viz/Panels'
import Bookmarks from '../src/pages/Bookmarks'
import Home from '../src/pages/Home'
import Interview from '../src/pages/Interview'
import Interviews from '../src/pages/Interviews'
import Lesson from '../src/pages/Lesson'
import Match from '../src/pages/Match'
import Plan from '../src/pages/Plan'
import Playground from '../src/pages/Playground'
import Progress from '../src/pages/Progress'
import Race from '../src/pages/Race'
import Visualizer from '../src/pages/Visualizer'

const at = (path: string, route: string, el: React.ReactNode) => renderToString(<MemoryRouter initialEntries={[path]}><Routes><Route path={route} element={el} /></Routes></MemoryRouter>)
it.each<[string, string, React.ComponentType, RegExp]>([['/', '/', Home, /Dream/], ['/race?g=search', '/race', Race, /Algorithm race/], ['/match', '/match', Match, /Algorithm Match/], ['/plan', '/plan', Plan, /Curriculum/], ['/learn/DSA032', '/learn/:code', Lesson, /Binary search/], ['/visualizer/DSA032', '/visualizer/:code', Visualizer, /Binary search/], ['/playground', '/playground', Playground, /Playground/], ['/interviews', '/interviews', Interviews, /Mock Interviews/], ['/interviews/two-sum', '/interviews/:id', Interview, /target sum/], ['/progress', '/progress', Progress, /Progress/], ['/bookmarks', '/bookmarks', Bookmarks, /Bookmarks/]])('%s renders', (path, route, Page, text) => { expect(at(path, route, <Page />)).toMatch(text) })
it.each(['/learn/DSA999', '/learn/__proto__'])('says that %s does not exist', p => { expect(at(p, '/learn/:code', <Lesson />)).toMatch(/No topic called/) })
it('shows text from a script as text, never as HTML', () => { const f = runSource('#@ array a; title=x\na = ["<img src=x onerror=1>"]  #: ok\n').frames[0]; const h = f.panels.map(p => renderToString(<PanelView p={p} />)).join(''); expect(h).toContain('&lt;img'); expect(h).not.toContain('<img') })
