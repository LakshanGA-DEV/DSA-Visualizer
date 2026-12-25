#@ array s.items; title=ArrayStack inside
#@ linked s.top; at=; title=LinkedStack inside
#$ O(1) per operation ; O(n)
class ArrayStack:
    def __init__(self):
        self.items = []
    def push(self, x):
        self.items.append(x)  #: The array stack puts {x} at the end of its list
    def pop(self):
        return self.items.pop()  #: The array stack takes {_} from the end

class Node:
    def __init__(self, value, next):
        self.value, self.next = value, next

class LinkedStack:
    def __init__(self):
        self.top = None
    def push(self, x):
        self.top = Node(x, self.top)  #: The linked stack puts a new node {x} in front
    def pop(self):
        x = self.top.value
        self.top = self.top.next  #: The linked stack unhooks {x} from the front
        return x

def use(s):  #: use() sees only push and pop. It cannot tell which stack this is
    for x in letters:
        s.push(x)
    return [s.pop(), s.pop()]  #: Both stacks give back the newest items first: {_}

letters = ["a", "b", "c"]  #? Items to push
print("array: ", use(ArrayStack()))
print("linked:", use(LinkedStack()))
