#@ graph graph; at=v; visited=order; tree=came_from; pos=pos; title=Graph
#@ stack trail; title=Way back (current path)
#@ array order; title=Order of visits
#$ O(V + E) ; O(V)
def dfs(v):
    order.append(v)
    trail.append(v)  #: Enter {v}
    for w in graph[v]:
        if w not in order:  #: {w} is new: go deeper || {w} was already visited
            came_from[w] = v
            dfs(w)
    trail.pop()  #: Nothing new at {v}: go back

graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "E"], "D": ["B", "E"], "E": ["C", "D", "F"], "F": ["E"]}
pos = {"A": (0, 1), "B": (1, 0), "C": (1, 2), "D": (2, 0), "E": (2, 2), "F": (3, 1)}
start = "A"  #? Start: "A"|"B"|"C"|"D"|"E"|"F"
order, trail, came_from = [], [], {}
dfs(start)
print("recursion:", order)

def dfs_stack(graph, start):
    seen, stack = [], [start]
    while stack:
        v = stack.pop()
        if v not in seen:
            seen.append(v)
            stack.extend(reversed(graph[v]))
    return seen

print("own stack:", dfs_stack(graph, start))
