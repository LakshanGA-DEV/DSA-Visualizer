#@ tree root; at=node; done=visited; title=Tree
#@ array order; title=Order of visits
#@ queue [n.key for n in line]; title=Queue (level order only)
#$ O(n) ; O(height) or O(width)
from collections import deque

class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def visit(node):
    order.append(node.key)
    visited.append(node)  #: {how}: visit {node.key}

def dfs(node):
    if node is None:
        return
    if how == "preorder":
        visit(node)
    dfs(node.left)
    if how == "inorder":
        visit(node)
    dfs(node.right)
    if how == "postorder":
        visit(node)

def level_order(root):
    global line
    line = deque([root])
    while line:
        node = line.popleft()
        visit(node)
        line.extend(child for child in (node.left, node.right) if child)  #: Its children go to the back of the queue

root = Node(4, Node(2, Node(1), Node(3)), Node(6, Node(5), Node(7)))
how = "inorder"  #? Order: "preorder"|"inorder"|"postorder"|"level order"
order, visited, line = [], [], deque()
level_order(root) if how == "level order" else dfs(root)
print(how, order)
