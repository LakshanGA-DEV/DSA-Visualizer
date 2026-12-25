#@ graph graph; at=v; visited=seen; frontier=line; tree=came_from; path=path; pos=pos; title=Graph
#@ queue line; title=Queue
#$ O(V + E) ; O(V)
from collections import deque

def bfs(graph, start, goal):
    line, seen = deque([start]), {start}
    came_from = {start: None}
    while line:
        v = line.popleft()  #: Take {v} from the front of the queue
        if v == goal:
            path = []
            while v is not None:
                path.append(v)
                v = came_from[v]
            path.reverse()
            return path  #: Goal reached. Follow the arrows back: {path}
        for w in graph[v]:
            if w not in seen:  #: {w} is new: it joins the queue || {w} was seen before
                seen.add(w)
                came_from[w] = v
                line.append(w)
    return None  #: The queue is empty. {goal} cannot be reached

graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "E"], "D": ["B", "E"], "E": ["C", "D", "F"], "F": ["E"]}
pos = {"A": (0, 1), "B": (1, 0), "C": (1, 2), "D": (2, 0), "E": (2, 2), "F": (3, 1)}
goal = "F"  #? Goal: "B"|"C"|"D"|"E"|"F"
print(bfs(graph, "A", goal))
#% ring of n vertices ; n ; {i: [(i + 1) % n, (i - 1) % n] for i in range(n)} | bfs(x, 0, -1)
