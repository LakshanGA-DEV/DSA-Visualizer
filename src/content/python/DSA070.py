#@ plane points; at=query,here; done=visited; mark=best; lines=links; title=Points of the current layer are linked
#@ stat layer:layer, hops, distance:round(d_here, 2)
#$ about O(log n) per query in practice ; O(n × links)
from math import dist

points = [(1, 1), (2, 4), (1, 8), (4, 2), (4, 6), (5, 9), (6, 4), (7, 7), (8, 2), (9, 5), (9, 9), (3, 9)]
upper = [(1, 1), (4, 6), (8, 2), (9, 9)]

def link(nodes, k):
    near = {p: sorted((q for q in nodes if q != p), key=lambda q: dist(p, q))[:k] for p in nodes}
    for p in nodes:
        for q in list(near[p]):
            if p not in near[q]:
                near[q].append(p)
    return near

def walk(graph, start):
    global here, d_here, hops
    here, d_here = start, dist(start, query)
    visited.append(here)
    while True:
        step = min(graph[here], key=lambda p: dist(p, query))
        if dist(step, query) >= d_here:  #: No neighbour of {here} is closer. Stop in the {layer} layer || Neighbour {step} is closer: go there
            return here
        here, d_here = step, dist(step, query)
        hops += 1
        visited.append(here)

qx = 9  #? Query x 0..10
qy = 4  #? Query y 0..10
query, visited, hops, here, d_here, best = (qx, qy), [], 0, None, 0.0, None
layer, graph = "upper", link(upper, 2)
links = [(p, q) for p in graph for q in graph[p]]  #: The upper layer has only {len(upper)} points with long links
entry = walk(graph, (1, 1))
layer, graph = "bottom", link(points, 3)
links = [(p, q) for p in graph for q in graph[p]]  #: Go down: the bottom layer has all {len(points)} points
best = walk(graph, entry)
exact = min(points, key=lambda p: dist(p, query))
print("found:", best, " exact:", exact, " same:", best == exact)
print("points looked at on the way:", len(visited), " hops:", hops)
