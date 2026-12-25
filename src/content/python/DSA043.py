#@ tree root; at=node; path=path; title=Binary search tree
#$ O(height): log n if balanced, n if not ; O(1)
class Node:
    def __init__(self, key):
        self.key, self.left, self.right = key, None, None

def insert(root, key):
    if root is None:
        return Node(key)
    node = root
    while True:
        side = "left" if key < node.key else "right"
        if getattr(node, side) is None:  #: {key} belongs {side} of {node.key}, and the place is free || {key} goes {side} at {node.key}
            setattr(node, side, Node(key))
            return root
        node = getattr(node, side)

def search(root, key):
    node, path = root, []
    while node:
        path.append(node)
        if key == node.key:  #: Found {key} after {len(path)} look(s) || {key} is not {node.key}
            break
        node = node.left if key < node.key else node.right
    return [n.key for n in path], node is not None  #: The path was {[n.key for n in path]}

root = None
keys = [50, 30, 70, 20, 40, 60]  #? Keys to insert
target = 60  #? Search for 10..90 by 10
for key in keys:
    root = insert(root, key)
node = None
print("search:", search(root, target))

def build(keys):
    root = None
    for k in keys:
        root = insert(root, k)
    return root
#% search in a balanced tree ; log n ; build(balanced(1, n - 1)) | search(x, 0) ; 7,15,31,63,127
#% search in a chain ; n ; build(range(n)) | search(x, n) ; 7,15,31,63,127

def balanced(lo, hi):
    if lo > hi:
        return []
    mid = (lo + hi) // 2
    return [mid] + balanced(lo, mid - 1) + balanced(mid + 1, hi)
