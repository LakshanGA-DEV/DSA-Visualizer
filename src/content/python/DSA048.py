#@ tree root; at=node; title=B-tree (at most 3 keys per node)
#@ stat inserting:key, splits
#$ O(log n), few page reads ; O(n)
class Page:
    def __init__(self, keys, children=None):
        self.keys, self.children = keys, children or []

MAX_KEYS = 3

def split_child(parent, i):  #-
    global splits
    splits += 1
    full = parent.children[i]
    mid = len(full.keys) // 2
    right = Page(full.keys[mid + 1:], full.children[mid + 1:])
    parent.keys.insert(i, full.keys[mid])
    parent.children.insert(i + 1, right)
    full.keys, full.children = full.keys[:mid], full.children[:mid + 1]

def insert(root, key):
    if len(root.keys) == MAX_KEYS:  #: The root is full: it splits, and the tree grows by one level || The root has room
        root = Page([], [root])
        split_child(root, 0)
    node = root
    while node.children:
        i = sum(key > k for k in node.keys)
        if len(node.children[i].keys) == MAX_KEYS:  #: Page {node.children[i].keys} is full: split it first || Go down to page {node.children[i].keys}
            split_child(node, i)
            i += key > node.keys[i]
        node = node.children[i]
    node.keys = sorted(node.keys + [key])
    return root

def search(root, key):
    node, pages = root, 0
    while True:
        pages += 1
        if key in node.keys or not node.children:  #: Page {node.keys}: found {key} is {key in node.keys} || {key} is not in {node.keys}: read the child page
            return key in node.keys, pages
        node = node.children[sum(key > k for k in node.keys)]

root, node, splits = Page([]), None, 0
keys = [10, 20, 5, 6, 12, 30, 7, 17, 3]  #? Keys
for key in keys:
    root = insert(root, key)  #: {key} is stored. Splits so far: {splits}
print("root:", root.keys, " pages below:", [p.keys for p in root.children])
print("search 17 (found, pages read):", search(root, 17))
