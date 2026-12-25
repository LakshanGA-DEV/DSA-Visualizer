#@ tree root; at=node; title=Binary tree
#@ calltree height; show=node; title=height
#$ O(n) ; O(height)
class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def height(node):
    if node is None:
        return -1  #: No node here, so the height is -1
    label = node.key
    below = max(height(node.left), height(node.right))
    return below + 1  #: Node {label}: the higher child tree has height {below}, plus 1 = {_}

def count(node):
    if node is None:
        return 0
    return 1 + count(node.left) + count(node.right)

root = Node(8, Node(3, Node(1), Node(6)), Node(10, None, Node(14)))  #: Root 8 has two children: 3 and 10
print("nodes:", count(root), " edges:", count(root) - 1)
print("height:", height(root))
