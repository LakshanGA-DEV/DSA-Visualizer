#@ graph people; edges=[(x, p) for x, p in parent.items() if x != p]; at=x; mark=[a, b]; directed=1; layout=layers; title=Each person points to a leader
#@ map parent; at=x; title=parent
#$ almost O(1) per operation ; O(n)
def find(x):
    top = x
    while parent[top] != top:
        top = parent[top]  #: Follow the leader to {top}
    while parent[x] != top:
        parent[x], x = top, parent[x]  #: Shortcut: point directly to {top}
    return top

def union(a, b):  #: Join the groups of {a} and {b}
    ra, rb = find(a), find(b)
    if ra == rb:  #: Both have the leader {ra}: already one group || Leaders are {ra} and {rb}
        return False
    if size[ra] < size[rb]:
        ra, rb = rb, ra
    parent[rb] = ra  #: The smaller group follows: {rb} now points to {ra}
    size[ra] += size[rb]
    return True

people = [1, 2, 3, 4, 5, 6]
parent = {p: p for p in people}
size = {p: 1 for p in people}
x = a = b = None
for a, b in [(1, 2), (3, 4), (2, 4), (5, 6), (1, 4)]:
    print("union", a, b, "->", union(a, b))
a = b = None
print("2 and 3 together:", find(2) == find(3), "| 2 and 5 together:", find(2) == find(5))
print("groups:", len({find(p) for p in people}))
