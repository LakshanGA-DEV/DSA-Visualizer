// The algorithms that can race each other. Every one is plain Python, counted statement by statement.
export interface Racer { id: string; name: string; topic: string; cost: string; watch: string[]; code: string; call: string }
export const SORTS: Racer[] = [
  { id: 'bubble', name: 'Bubble sort', topic: '', cost: 'n^2', watch: ['j'], call: 'bubble(data)', code: `def bubble(a):
    for end in range(len(a) - 1, 0, -1):
        swapped = False
        for j in range(end):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            return` },
  { id: 'selection', name: 'Selection sort', topic: 'DSA033', cost: 'n^2', watch: ['j', 'low'], call: 'selection(data)', code: `def selection(a):
    for i in range(len(a) - 1):
        low = i
        for j in range(i + 1, len(a)):
            if a[j] < a[low]:
                low = j
        a[i], a[low] = a[low], a[i]` },
  { id: 'insertion', name: 'Insertion sort', topic: 'DSA034', cost: 'n^2', watch: ['j'], call: 'insertion(data)', code: `def insertion(a):
    for i in range(1, len(a)):
        item = a[i]
        j = i
        while j > 0 and a[j - 1] > item:
            a[j] = a[j - 1]
            j -= 1
        a[j] = item` },
  { id: 'merge', name: 'Merge sort', topic: 'DSA035', cost: 'n log n', watch: ['k'], call: 'merge_sort(data, 0, len(data))', code: `def merge_sort(a, lo, hi):
    if hi - lo < 2:
        return
    mid = (lo + hi) // 2
    merge_sort(a, lo, mid)
    merge_sort(a, mid, hi)
    left, right = a[lo:mid], a[mid:hi]
    i = j = 0
    for k in range(lo, hi):
        if j == len(right) or (i < len(left) and left[i] <= right[j]):
            a[k] = left[i]
            i += 1
        else:
            a[k] = right[j]
            j += 1` },
  { id: 'quick', name: 'Quicksort', topic: 'DSA036', cost: 'n log n', watch: ['j', 'edge'], call: 'quick(data, 0, len(data) - 1)', code: `def quick(a, lo, hi):
    if lo >= hi:
        return
    pivot = a[hi]
    edge = lo
    for j in range(lo, hi):
        if a[j] < pivot:
            a[edge], a[j] = a[j], a[edge]
            edge += 1
    a[edge], a[hi] = a[hi], a[edge]
    quick(a, lo, edge - 1)
    quick(a, edge + 1, hi)` },
  { id: 'heap', name: 'Heap sort', topic: 'DSA037', cost: 'n log n', watch: ['i', 'child'], call: 'heap_sort(data)', code: `def sink(a, i, size):
    while 2 * i + 1 < size:
        child = 2 * i + 1
        if child + 1 < size and a[child + 1] > a[child]:
            child += 1
        if a[i] >= a[child]:
            return
        a[i], a[child] = a[child], a[i]
        i = child

def heap_sort(a):
    for i in range(len(a) // 2 - 1, -1, -1):
        sink(a, i, len(a))
    for size in range(len(a) - 1, 0, -1):
        a[0], a[size] = a[size], a[0]
        sink(a, 0, size)` },
]
export const SEARCHES: Racer[] = [
  { id: 'linear', name: 'Linear search', topic: 'DSA031', cost: 'n', watch: ['i'], call: 'linear(data, target)', code: `def linear(a, target):
    for i in range(len(a)):
        if a[i] == target:
            return i
    return -1` },
  { id: 'jump', name: 'Jump search', topic: '', cost: 'n', watch: ['i'], call: 'jump(data, target)', code: `def jump(a, target):
    step = int(len(a) ** 0.5)
    i = 0
    while i + step < len(a) and a[i + step] <= target:
        i += step
    while i < len(a) and a[i] < target:
        i += 1
    return i if i < len(a) and a[i] == target else -1` },
  { id: 'binary', name: 'Binary search', topic: 'DSA032', cost: 'log n', watch: ['lo', 'hi', 'mid'], call: 'binary(data, target)', code: `def binary(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1` },
]
export const SHAPES = [['mixed', 'Mixed order'], ['nearly', 'Nearly sorted'], ['reversed', 'Reversed'], ['few', 'Many equal values']] as const
export type RaceShape = (typeof SHAPES)[number][0]
/** The same seed gives the same list, so a race can be repeated. */
export function listOf(shape: RaceShape, n: number, seed: number): number[] {
  let s = (seed * 48271 + 11) % 2147483647
  const rand = (k: number) => { s = (s * 48271) % 2147483647; return s % k }, a = Array.from({ length: n }, (_, i) => i + 1)
  if (shape === 'reversed') return a.reverse()
  if (shape === 'few') return a.map(() => (1 + rand(4)) * Math.ceil(n / 4))
  if (shape === 'nearly') { for (let k = 0; k < Math.max(1, Math.round(n / 8)); k++) { const i = rand(n - 1); [a[i], a[i + 1]] = [a[i + 1], a[i]] } return a }
  for (let i = n - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
/** The race a lesson fits into: its own algorithm against two others. */
export function racerFor(topic: string): { group: 'sort' | 'search'; ids: string } | null {
  if (topic === 'DSA031' || topic === 'DSA032') return { group: 'search', ids: SEARCHES.map(r => r.id).join() }
  const r = SORTS.find(x => x.topic === topic)
  return r ? { group: 'sort', ids: [r.id, ...['insertion', 'merge', 'quick'].filter(x => x !== r.id)].slice(0, 3).join() } : null
}
