#@ graph graph; at=v; a=[v for v in group if group[v] == 1]; b=[v for v in group if group[v] == 2]; c=[v for v in group if group[v] == 3]; sub=group; title=Colour = group
#@ stack todo; title=Still to visit
#$ O(V + E) ; O(V)
def components(graph):
    group, number = {}, 0
    for start in graph:
        if start in group:  #: {start} already belongs to group {group[start]} || {start} has no group: a new component begins
            continue
        number += 1
        todo = [start]
        group[start] = number
        while todo:
            v = todo.pop()  #: Visit {v} in group {number}
            for w in graph[v]:
                if w not in group:
                    group[w] = number  #: {w} is reachable, so it joins group {number}
                    todo.append(w)
    return group

edges = [("A", "B"), ("B", "C"), ("D", "E"), ("C", "A")]
graph = {v: [] for v in "ABCDEF"}
for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)
v = None
group = components(graph)
print(group)
print("components:", max(group.values()))
print("A and C connected:", group["A"] == group["C"], "| A and E connected:", group["A"] == group["E"])
