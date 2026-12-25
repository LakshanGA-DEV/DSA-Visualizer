#@ graph best; edges=edges; at=v; a=[u]; sub=best; tree=came_from; pos=pos; directed=1; title=Number under a vertex = best distance
#@ stat round:rounds, changed
#$ O(V × E) ; O(V)
def bellman_ford(best, edges, start):
    global rounds, changed, u, v
    best[start] = 0
    for rounds in range(1, len(best) + 1):
        changed = 0  #: Round {rounds}: go through all {len(edges)} edges
        for u, v, w in edges:
            if best[u] + w < best[v]:  #: {u} → {v}: {best[u]} + ({w}) = {best[u] + w} beats {best[v]} || {u} → {v} brings no improvement
                best[v] = best[u] + w
                came_from[v] = u
                changed += 1
        if changed == 0:  #: Nothing changed, so all distances are final || {changed} improvement(s) in this round
            return best
    return None  #: Still improving after {len(best) - 1} rounds: there is a negative cycle

back = 1  #? Cost of the edge D → B: -4..4
edges = [("A", "B", 4), ("A", "C", 5), ("C", "B", -3), ("B", "D", 2), ("D", "B", back)]
pos = {"A": (0, 1), "B": (1, 0), "C": (1, 2), "D": (2, 0)}
best = {v: float("inf") for v in "ABCD"}
came_from, rounds, changed, u, v = {}, 0, 0, None, None
result = bellman_ford(best, edges, "A")
print(result if result else "negative cycle found")
