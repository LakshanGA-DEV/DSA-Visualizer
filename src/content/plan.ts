// Builds a week-by-week plan from the goal, the time per day and what is already known.
import { MODULES, TOPICS, type Topic } from './topics'

export const PLAN_GOALS = [
  { id: 'interview', name: 'Coding interviews', order: ['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07'], level: ['C', 'N'], note: 'Core and Next topics, in the order interviewers build on them.' },
  { id: 'ai', name: 'AI and ML projects', order: ['D01', 'D02', 'D05', 'D07', 'D06', 'D03', 'D04'], level: ['C', 'N', 'E'], extra: ['DSA046', 'DSA050', 'DSA069', 'DSA070'], note: 'Hashing, heaps, retrieval and graphs come early.' },
  { id: 'exam', name: 'College exams', order: ['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07'], level: ['C', 'N', 'E'], note: 'All 70 topics in the order of the curriculum.' },
  { id: 'core', name: 'Core topics only', order: ['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07'], level: ['C'], note: 'The 45 topics to study first.' },
] as const
export type GoalId = (typeof PLAN_GOALS)[number]['id']
export const TIMES = [30, 45, 60, 90, 120]
/** Reading, watching, the quiz and one exercise. */
export const MINUTES_PER_TOPIC = 45
export interface Week { n: number; topics: Topic[]; title: string }
export function buildPlan(goal: string, minutes: number, known: string[]): Week[] {
  const g = PLAN_GOALS.find(x => x.id === goal) ?? PLAN_GOALS[0], levels = g.level as readonly string[]
  const list = g.order.flatMap(m => (known.includes(m) ? [] : TOPICS.filter(t => t.module === m && levels.includes(t.pr))))
  const perWeek = Math.max(2, Math.round((minutes * 5) / MINUTES_PER_TOPIC)), weeks: Week[] = [] // five study days, two to repeat and rest
  for (let i = 0; i < list.length; i += perWeek) { const topics = list.slice(i, i + perWeek), names = [...new Set(topics.map(t => MODULES.find(m => m.id === t.module)!.name))]; weeks.push({ n: weeks.length + 1, topics, title: names.length > 1 ? `${names[0]} → ${names[names.length - 1].toLowerCase()}` : names[0] }) }
  return weeks
}
