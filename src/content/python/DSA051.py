#@ graph graph; at=a,b; title=Graph
#@ map graph; at=a; title=Adjacency list
#@ grid matrix; rows=names; cols=names; at=(i, j),(j, i); title=Adjacency matrix
#$ list O(V + E), matrix O(V²) ; same
edges = [("A", "B"), ("A", "C"), ("C", "D"), ("B", "D")]
names = sorted({v for edge in edges for v in edge})
graph = {v: [] for v in names}
matrix = [[0] * len(names) for _ in names]
for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)  #: Edge {a}–{b}: note {b} at {a} and {a} at {b}
    i, j = names.index(a), names.index(b)
    matrix[i][j] = matrix[j][i] = 1  #: In the matrix, tick ({a}, {b}) and ({b}, {a})
a = b = None
print(graph)
for name, row in zip(names, matrix):
    print(name, row)
print("friends of each:", {v: len(ns) for v, ns in graph.items()})
