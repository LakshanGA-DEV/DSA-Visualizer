#@ graph graph; at=v; visited=done; sub=best; tree=came_from; path=path; pos=pos; directed=1; title=Number under a vertex = best distance
#@ array heap; title=Heap of (distance, vertex)
#$ O((V + E) log V) ; O(V + E)
import heapq

def dijkstra(graph, start, goal):
    best = {v: float("inf") for v in graph}
    best[start] = 0
    came_from, done, heap = {}, [], [(0, start)]
    while heap:
        d, v = heapq.heappop(heap)
        if v in done:  #: {v} is finished already. Skip this old entry || {v} is the closest one. Its distance {d} is final
            continue
        done.append(v)
        if v == goal:
            break
        for w, cost in graph[v].items():
            if d + cost < best[w]:  #: To {w} by way of {v}: {d} + {cost} = {d + cost}, better than {best[w]} || To {w} by way of {v}: {d + cost} is not better than {best[w]}
                best[w] = d + cost
                came_from[w] = v
                heapq.heappush(heap, (best[w], w))
    path = [goal]
    while path[-1] in came_from:
        path.append(came_from[path[-1]])
    path.reverse()
    return best[goal], path  #: The cheapest way costs {best[goal]}: {" → ".join(path)}

ba = 2  #? Cost of B → A 1..9
graph = {"S": {"A": 4, "B": 1}, "A": {"T": 5, "C": 3}, "B": {"A": ba, "T": 8}, "C": {"T": 1}, "T": {}}
pos = {"S": (0, 1), "A": (1, 0), "B": (1, 2), "C": (2, 0), "T": (3, 1)}
print(dijkstra(graph, "S", "T"))
