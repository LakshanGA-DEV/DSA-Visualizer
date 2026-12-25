#@ tree root; at=node; sub=height; title=AVL tree
#@ stat inserting:key, rotations
#$ O(log n) ; O(log n)
class Node:
    def __init__(self, key):
        self.key, self.left, self.right, self.height = key, None, None, 0

def h(node):
    return node.height if node else -1

def update(node):
    node.height = 1 + max(h(node.left), h(node.right))

def rotate(node, up, down):  #-
    global rotations
    rotations += 1
    child = getattr(node, up)
    setattr(node, up, getattr(child, down))
    setattr(child, down, node)
    update(node)
    update(child)
    return child

def insert(node, key):
    if node is None:
        return Node(key)
    side = "left" if key < node.key else "right"
    setattr(node, side, insert(getattr(node, side), key))
    update(node)
    lean = h(node.left) - h(node.right)
    if abs(lean) > 1:  #: Node {node.key} is out of balance by {abs(lean)}: rotate || Node {node.key} is balanced
        up, down = ("left", "right") if lean > 1 else ("right", "left")
        child = getattr(node, up)
        if h(getattr(child, down)) > h(getattr(child, up)):  #: Zigzag shape: rotate the child {child.key} first || Straight shape: one rotation is enough
            setattr(node, up, rotate(child, down, up))
        node = rotate(node, up, down)
    return node

root, rotations, node = None, 0, None
keys = [10, 20, 30, 40, 50, 25]  #? Keys in this order
for key in keys:
    root = insert(root, key)  #: {key} is in. The height is {root.height}, rotations so far: {rotations}
print("root:", root.key, " height:", root.height, " rotations:", rotations)
