// "Which algorithm fits my problem?" Rules, not guesses: each topic lists what it needs and what it is good at.
import { TOPICS, type Topic } from './topics'

export const SHAPES = [['list', 'A list of values'], ['sorted', 'A sorted list'], ['text', 'Text or characters'], ['grid', 'A grid or table'], ['tree', 'A tree or hierarchy'], ['graph', 'A graph or network'], ['stream', 'Items arriving one by one'], ['vectors', 'Points or vectors'], ['range', 'Whole numbers in a small range']] as const
export const GOALS = [['find', 'Find an item'], ['pair', 'Find a pair or triple'], ['range', 'Best or total of neighbouring items'], ['order', 'Put things in order'], ['top', 'Get the best k or the median'], ['count', 'Count or find duplicates'], ['shortest', 'Find the shortest or cheapest path'], ['connected', 'See what is connected or reachable'], ['depend', 'Order tasks with dependencies'], ['combine', 'Try combinations under rules'], ['optimal', 'Best value from many choices'], ['prefix', 'Match a prefix or pattern'], ['recent', 'Keep the most recent things'], ['nearest', 'Find the nearest neighbour']] as const
export const EXTRAS = [['memory', 'Very little memory'], ['repeat', 'Many questions on the same data'], ['change', 'The data keeps changing'], ['large', 'Millions of items'], ['weights', 'Edges have costs'], ['negative', 'Costs can be negative']] as const
export type Shape = (typeof SHAPES)[number][0]
export type Goal = (typeof GOALS)[number][0]
export type Extra = (typeof EXTRAS)[number][0]

interface Fit { shapes: Shape[]; goals: Goal[]; plus?: Extra[]; minus?: Extra[]; needs?: Extra; why: string }
const F: Record<string, Fit> = {
  DSA015: { shapes: ['list', 'text', 'stream'], goals: ['find', 'pair', 'count'], plus: ['repeat', 'change', 'large'], minus: ['memory'], why: 'Look-ups by key take one step on average, also in unsorted data.' },
  DSA016: { shapes: ['list', 'text', 'stream'], goals: ['find', 'count'], plus: ['repeat', 'change', 'large'], minus: ['memory'], why: 'Answers "have I seen this?" in one step on average.' },
  DSA017: { shapes: ['list', 'text', 'stream'], goals: ['count', 'top'], plus: ['large'], why: 'One pass gives the number of occurrences of every value.' },
  DSA018: { shapes: ['sorted'], goals: ['pair', 'find'], plus: ['memory', 'large'], why: 'In sorted data, two moving positions replace the inner loop.' },
  DSA019: { shapes: ['list', 'text', 'stream', 'sorted'], goals: ['range'], plus: ['memory', 'large'], why: 'Neighbouring windows share almost all items, so only the edges need work.' },
  DSA020: { shapes: ['list', 'grid', 'sorted'], goals: ['range'], plus: ['repeat'], minus: ['change', 'memory'], why: 'After one pass, each range sum is a single subtraction.' },
  DSA024: { shapes: ['text', 'list'], goals: ['depend', 'combine'], why: 'Nested things must be closed in reverse order.' },
  DSA026: { shapes: ['stream', 'list'], goals: ['recent', 'range'], plus: ['change'], why: 'Both ends are fast, and maxlen drops old items by itself.' },
  DSA027: { shapes: ['list', 'stream'], goals: ['range'], plus: ['large'], why: 'Finds the next larger or smaller item for all positions in one pass.' },
  DSA028: { shapes: ['stream'], goals: ['recent'], plus: ['memory', 'large'], why: 'Fixed memory, whatever arrives.' },
  DSA030: { shapes: ['stream', 'list'], goals: ['recent'], plus: ['repeat', 'change'], why: 'Keeps what was used recently and drops the rest.' },
  DSA031: { shapes: ['list', 'text'], goals: ['find'], plus: ['memory'], minus: ['repeat', 'large'], why: 'No preparation needed. Right for small or rarely searched data.' },
  DSA032: { shapes: ['sorted', 'range'], goals: ['find'], plus: ['memory', 'repeat', 'large'], minus: ['change'], why: 'Halves the search range with each look.' },
  DSA034: { shapes: ['list', 'stream', 'sorted'], goals: ['order'], plus: ['memory'], minus: ['large'], why: 'Very fast for short or nearly sorted lists.' },
  DSA035: { shapes: ['list', 'stream'], goals: ['order', 'count'], plus: ['large'], minus: ['memory'], why: 'Guaranteed O(n log n) and stable. Also merges sorted parts from disk.' },
  DSA036: { shapes: ['list'], goals: ['order'], plus: ['memory', 'large'], why: 'Sorts in place and is fast in practice.' },
  DSA038: { shapes: ['range', 'list'], goals: ['order', 'count'], plus: ['large'], why: 'For small whole numbers, the value itself is the position.' },
  DSA040: { shapes: ['list'], goals: ['top'], plus: ['memory', 'large'], minus: ['change'], why: 'Finds the k-th item without sorting the rest.' },
  DSA043: { shapes: ['tree', 'stream', 'list'], goals: ['find', 'order'], plus: ['change'], why: 'Stays ordered while items come and go. Balance it for guarantees.' },
  DSA042: { shapes: ['tree'], goals: ['find', 'connected', 'count', 'shortest'], why: 'Visits every node once, in the order your task needs.' },
  DSA045: { shapes: ['stream', 'list'], goals: ['top', 'order'], plus: ['change'], why: 'Always knows the next most important item.' },
  DSA046: { shapes: ['stream', 'list'], goals: ['top'], plus: ['memory', 'change', 'large'], why: 'A heap of size k is enough, however many items pass by.' },
  DSA047: { shapes: ['text'], goals: ['prefix', 'find'], plus: ['repeat', 'change'], minus: ['memory'], why: 'Words with the same beginning share a path.' },
  DSA048: { shapes: ['sorted', 'stream'], goals: ['find', 'order'], plus: ['large', 'change', 'repeat'], why: 'Few, wide steps: made for data on disk.' },
  DSA049: { shapes: ['list', 'stream'], goals: ['range'], plus: ['change', 'repeat'], why: 'Changes and range questions both cost O(log n).' },
  DSA050: { shapes: ['vectors'], goals: ['nearest', 'range'], plus: ['repeat'], minus: ['large'], why: 'Skips whole regions, as long as there are only a few dimensions.' },
  DSA052: { shapes: ['graph', 'grid', 'tree'], goals: ['shortest', 'connected'], minus: ['weights', 'negative'], why: 'Explores ring by ring, so the first arrival has the fewest steps.' },
  DSA053: { shapes: ['graph', 'grid', 'tree'], goals: ['connected', 'depend', 'combine'], why: 'Goes deep first. The basis for cycles, orders and components.' },
  DSA054: { shapes: ['graph', 'grid'], goals: ['connected', 'count'], why: 'One search per group finds all separate groups.' },
  DSA055: { shapes: ['graph'], goals: ['depend'], why: 'Finds a circle of dependencies before you try to run them.' },
  DSA056: { shapes: ['graph'], goals: ['depend', 'order'], why: 'Gives an order in which every task comes after what it needs.' },
  DSA057: { shapes: ['graph', 'grid'], goals: ['shortest'], plus: ['weights'], minus: ['negative'], why: 'Cheapest paths when no cost is negative.' },
  DSA058: { shapes: ['graph'], goals: ['shortest'], plus: ['weights', 'negative'], needs: 'negative', why: 'Handles negative costs and reports negative cycles.' },
  DSA059: { shapes: ['graph', 'stream'], goals: ['connected'], plus: ['change', 'repeat', 'large'], why: 'Connections arrive one by one, and each question stays almost free.' },
  DSA060: { shapes: ['graph', 'vectors'], goals: ['connected', 'optimal'], plus: ['weights'], needs: 'weights', why: 'Connects everything with the least total cost.' },
  DSA061: { shapes: ['list', 'sorted', 'vectors'], goals: ['order', 'optimal', 'range'], plus: ['large'], why: 'Independent halves can be solved separately and combined.' },
  DSA062: { shapes: ['list', 'graph'], goals: ['optimal', 'order'], plus: ['memory', 'large'], why: 'Fast, if you can prove that the best local choice is safe.' },
  DSA063: { shapes: ['list', 'grid', 'graph', 'text'], goals: ['combine'], minus: ['large'], why: 'Tries choices step by step and undoes the ones that cannot work.' },
  DSA064: { shapes: ['list', 'text', 'grid', 'range'], goals: ['optimal', 'combine', 'count'], why: 'The same small questions return, so each is answered only once.' },
  DSA066: { shapes: ['text', 'list'], goals: ['optimal', 'combine'], why: 'Take-or-leave under a limit, and comparing two sequences.' },
  DSA067: { shapes: ['range', 'list'], goals: ['combine', 'count'], plus: ['memory'], why: 'A whole set of small numbers fits into one integer.' },
  DSA068: { shapes: ['text', 'stream'], goals: ['prefix', 'find'], plus: ['large', 'memory'], why: 'Finds a pattern without ever going back in the text.' },
  DSA069: { shapes: ['text'], goals: ['find', 'prefix'], plus: ['repeat', 'large'], why: 'Looks up words in an index instead of reading every document.' },
  DSA070: { shapes: ['vectors'], goals: ['nearest', 'top'], plus: ['large', 'repeat', 'change'], why: 'Nearly exact neighbours among millions of vectors in very little time.' },
}
export interface Match { topic: Topic; score: number; why: string; reasons: string[] }
/** Topics that fit, best first. A topic must fit both the data and the goal. */
export function match(shape: Shape, goal: Goal, extras: Extra[]): Match[] {
  return TOPICS.flatMap(topic => {
    const f = F[topic.code]
    if (!f || !f.shapes.includes(shape) || !f.goals.includes(goal) || (f.needs && !extras.includes(f.needs))) return []
    const good = extras.filter(e => f.plus?.includes(e)), bad = extras.filter(e => f.minus?.includes(e)), name = (e: Extra) => EXTRAS.find(x => x[0] === e)![1].toLowerCase()
    const score = Math.max(1, Math.min(5, 5 - f.shapes.indexOf(shape) * 0.5 - f.goals.indexOf(goal) * 0.7 + good.length * 0.8 - bad.length * 2))
    return [{ topic, score: Math.round(score), why: f.why, reasons: [...good.map(e => `good for: ${name(e)}`), ...bad.map(e => `careful: ${name(e)}`)] }]
  }).sort((a, b) => b.score - a.score || (a.topic.code < b.topic.code ? -1 : 1))
}
export const MATCHED = Object.keys(F)
