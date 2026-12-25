import { describe, expect, it } from 'vitest'
import { EXTRAS, GOALS, match, MATCHED, SHAPES } from '../src/content/match'
import { buildPlan, PLAN_GOALS } from '../src/content/plan'
import { TASKS } from '../src/content/tasks'
import { TOPIC_BY_CODE, TOPICS } from '../src/content/topics'
import { checkAnswer } from '../src/engine/run'

describe.each(TASKS.map(t => [t.id, t] as const))('interview %s', (_id, t) => {
  it('is solved by its solution and not by the starting code', () => { const good = checkAnswer(t.solution, t.tests), start = checkAnswer(t.start, t.tests); expect(good.error).toBeNull(); expect(good.checks.filter(c => !c.ok)).toEqual([]); expect(start.error).toBeNull(); expect(start.checks.every(c => c.ok)).toBe(false) })
  it('is complete', () => { expect(t.tests.length).toBeGreaterThanOrEqual(4); expect(t.cost.options[t.cost.right]).toBeTruthy(); expect(t.hints.length).toBeGreaterThan(0); expect(t.points.length).toBeGreaterThan(1); for (const c of t.topics) expect(TOPIC_BY_CODE[c]).toBeDefined() })
})
describe('algorithm match', () => {
  const top = (...a: Parameters<typeof match>) => match(...a).map(m => m.topic.code)
  it('knows the textbook answers', () => { expect(top('sorted', 'find', [])[0]).toBe('DSA032'); expect(top('graph', 'shortest', [])[0]).toBe('DSA052'); expect(top('graph', 'shortest', ['weights'])[0]).toBe('DSA057'); expect(top('graph', 'shortest', ['weights', 'negative'])[0]).toBe('DSA058'); expect(top('vectors', 'nearest', ['large'])[0]).toBe('DSA070') })
  it('never suggests Dijkstra first when a cost is negative', () => { expect(top('graph', 'shortest', ['negative'])[0]).not.toBe('DSA057') })
  it('gives 1 to 5 points and only real topics', () => { for (const c of MATCHED) expect(TOPIC_BY_CODE[c]).toBeDefined(); for (const [s] of SHAPES) for (const [g] of GOALS) for (const m of match(s, g, EXTRAS.map(e => e[0]))) { expect(m.score).toBeGreaterThanOrEqual(1); expect(m.score).toBeLessThanOrEqual(5) } })
})
describe('learning plan', () => {
  it.each(PLAN_GOALS.map(g => g.id))('%s has no topic twice', id => { const c = buildPlan(id, 60, []).flatMap(w => w.topics.map(t => t.code)); expect(c.length).toBeGreaterThan(40); expect(new Set(c).size).toBe(c.length) })
  it('covers all 70 topics for the exam goal, leaves out known modules and gets shorter with more time', () => { expect(buildPlan('exam', 60, []).flatMap(w => w.topics)).toHaveLength(TOPICS.length); expect(buildPlan('exam', 60, ['D01']).flatMap(w => w.topics)).toHaveLength(60); expect(buildPlan('exam', 120, []).length).toBeLessThan(buildPlan('exam', 30, []).length) })
})
