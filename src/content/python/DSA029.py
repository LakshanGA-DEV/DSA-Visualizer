#@ linked head; at=slow,fast,probe; also=nodes; title=Which arrow goes back?
#$ O(n) ; O(1)
class Node:
    def __init__(self, value):
        self.value, self.next = value, None

def find_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next  #: slow is at {slow.value}, fast is at {fast.value if fast else "the end"}
        if slow is fast:  #: They meet at {slow.value}: there is a cycle || Not the same node yet
            probe = head  #: Start a probe at the head to find the entrance
            while probe is not slow:
                probe, slow = probe.next, slow.next  #: One step each: probe at {probe.value}, slow at {slow.value}
            return probe  #: They meet at {probe.value}, where the cycle begins
    return None  #: fast reached the end, so there is no cycle

length = 5  #? Nodes 2..8
back_to = 3  #? Last node points to (0 = nowhere) 0..5
nodes = [Node(i + 1) for i in range(length)]
for a, b in zip(nodes, nodes[1:]):
    a.next = b
if 0 < back_to <= length:
    nodes[-1].next = nodes[back_to - 1]
start = find_cycle(nodes[0])
print("cycle starts at", start.value if start else None)
