#@ graph list("ABCDEF"); edges=[(a, b, w) for w, a, b in edges]; used=chosen; at=a,b; pos=pos; title=Green = chosen
#@ table [(w, a + "-" + b) for w, a, b in sorted(edges)]; cols=price|line; at=k; title=Lines from cheap to expensive
#@ stat total, lines:len(chosen)
#$ O(E log E) ; O(V)
def kruskal(vertices, edges):
    leader = {v: v for v in vertices}
    def find(v):
        while leader[v] != v:
            v = leader[v]
        return v
    chosen, total = [], 0
    for k, (w, a, b) in enumerate(sorted(edges)):
        if find(a) == find(b):  #: {a}–{b} ({w}) would close a circle: skip || {a}–{b} is the cheapest line that connects something new
            continue
        leader[find(a)] = find(b)
        chosen.append((a, b))
        total += w  #: Build {a}–{b} for {w}. Total {total}
        if len(chosen) == len(vertices) - 1:  #: All {len(vertices)} villages are connected || {len(vertices) - 1 - len(chosen)} more line(s) needed
            break
    return chosen, total

edges = [(4, "A", "B"), (3, "A", "C"), (1, "B", "C"), (2, "B", "D"), (4, "C", "D"), (2, "D", "E"), (6, "D", "F"), (5, "E", "F")]
pos = {"A": (0, 1), "B": (1, 0), "C": (1, 2), "D": (2, 1), "E": (3, 0), "F": (3, 2)}
chosen, total = [], 0
a = b = None
print(kruskal("ABCDEF", edges))
