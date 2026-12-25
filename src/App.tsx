import { Component, lazy, Suspense, useEffect, useRef, type ReactNode } from 'react'
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Home from './pages/Home'
import Shell from './ui/Shell'

const Match = lazy(() => import('./pages/Match')), Plan = lazy(() => import('./pages/Plan')), Lesson = lazy(() => import('./pages/Lesson')), Visualizer = lazy(() => import('./pages/Visualizer')), Playground = lazy(() => import('./pages/Playground')), Interviews = lazy(() => import('./pages/Interviews')), Interview = lazy(() => import('./pages/Interview')), Progress = lazy(() => import('./pages/Progress')), Bookmarks = lazy(() => import('./pages/Bookmarks')), Race = lazy(() => import('./pages/Race'))

function ScrollToTop() {
  const { pathname } = useLocation(), how = useNavigationType(), last = useRef(pathname)
  useEffect(() => { if (last.current !== pathname && how !== 'POP') window.scrollTo(0, 0); last.current = pathname }, [pathname, how])
  return null
}
class Boundary extends Component<{ children: ReactNode }, { err: Error | null }> {
  state = { err: null as Error | null }
  static getDerivedStateFromError(err: Error) { return { err } }
  render() { return this.state.err ? <div className="page-h"><div><h1>This page hit an error</h1><p>{this.state.err.message} Your progress is saved.</p><p className="row" style={{ marginTop: 16 }}><button className="btn primary" onClick={() => window.location.reload()}>Reload</button><Link className="btn" to="/">Home</Link></p></div></div> : this.props.children }
}
export default function App() {
  const { pathname } = useLocation()
  return (
    <Shell><ScrollToTop /><Boundary key={pathname}><Suspense fallback={<span className="loading" role="status" aria-label="Loading" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/match" element={<Match />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/learn/:code" element={<Lesson />} />
        <Route path="/visualizer/:code?" element={<Visualizer />} />
        <Route path="/race" element={<Race />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/interviews" element={<Interviews />} />
        <Route path="/interviews/:id" element={<Interview />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="*" element={<div className="page-h"><h1>Page not found</h1><Link className="btn" to="/">Home</Link></div>} />
      </Routes>
    </Suspense></Boundary></Shell>
  )
}
