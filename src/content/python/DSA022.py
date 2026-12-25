#@ linked first; prev=prev; at=node; label=value; title=Doubly linked list with sentinels; head=first
#$ insert and remove O(1) ; O(n)
class Node:
    def __init__(self, value):
        self.value = value
        self.prev = self.next = None

first, last = Node("start"), Node("end")
first.next, last.prev = last, first  #: Two sentinels, coupled in both directions

def add_at_end(value):
    node = Node(value)
    node.prev, node.next = last.prev, last  #: {value} looks back at {node.prev.value} and forward to the end
    last.prev.next = node
    last.prev = node  #: Both neighbours now know {value}
    return node

def remove(node):  #: Remove {node.value}. We hold the node, so no search is needed
    node.prev.next = node.next  #: {node.prev.value} now points forward to {node.next.value}
    node.next.prev = node.prev  #: {node.next.value} now points back to {node.prev.value}

def walk(backwards=False):
    node = last.prev if backwards else first.next
    values = []
    while node not in (first, last):
        values.append(node.value)
        node = node.prev if backwards else node.next
    return values

nodes = {name: add_at_end(name) for name in "ABC"}
print("forwards: ", walk())
remove(nodes["B"])
print("backwards:", walk(backwards=True))
