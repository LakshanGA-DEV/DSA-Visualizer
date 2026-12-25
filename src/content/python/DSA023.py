#@ linked cur; at=cur; also=ring; title=Circle; head=here
#@ array out; title=Out of the game
#$ next O(1) ; O(n)
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

def circle(n):
    ring = [Node(i + 1) for i in range(n)]
    for i in range(n):
        ring[i].next = ring[(i + 1) % n]
    return ring[0]  #: {n} children sit in a circle. The last points back to the first

def play(n, k):
    cur, out = circle(n), []
    while cur.next is not cur:  #: More than one child is left || Only child {cur.value} is left
        for _ in range(k - 2):
            cur = cur.next  #: Count on to child {cur.value}
        out.append(cur.next.value)
        cur.next = cur.next.next  #: Child {out[-1]} leaves the circle
        cur = cur.next  #: Continue with child {cur.value}
    return cur.value, out

children = 5  #? Children 2..10
step = 2  #? Every n-th leaves 2..5
winner, out = play(children, step)
print("out:", out)
print("remains:", winner)
