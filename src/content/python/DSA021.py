#@ linked head; at=prev,node,cur; title=Linked list
#$ insert O(1), search O(n) ; O(n)
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

def insert_after(prev, value):
    node = Node(value)  #: Create a node {value}. It is not connected yet
    node.next = prev.next  #: First: {value} points at what comes after {prev.value}
    prev.next = node  #: Then: {prev.value} points at {value}. Nothing was moved

def reverse(head):
    prev, cur = None, head
    while cur:
        after = cur.next
        cur.next = prev  #: Turn the arrow of {cur.value} around
        prev, cur = cur, after
    return prev  #: The old last node {prev.value} is the new head

def show(head):
    values = []
    while head:
        values.append(head.value)
        head = head.next
    return values

head = Node(10)
head.next = Node(20)
head.next.next = Node(40)
insert_after(head.next, 30)
print(show(head))
head = reverse(head)
print(show(head))
