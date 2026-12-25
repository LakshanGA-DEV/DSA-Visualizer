#@ array nums; title=Numbers (positions 1, 2, 3 …)
#@ array tree; at=i; title=Fenwick tree
#@ bits i:i, block i & -i:i & -i; width=5; title=Position and block length
#$ O(log n) per change or question ; O(n)
def add(tree, i, amount):
    while i < len(tree):
        tree[i] += amount  #: Block {i} covers {i & -i} number(s) and contains the change: now {tree[i]}
        i += i & -i

def prefix(tree, i):
    total = 0
    while i > 0:
        total += tree[i]  #: Take block {i} with {tree[i]}. Total: {total}
        i -= i & -i
    return total

nums = [2, 1, 5, 3, 4, 7]  #? Numbers
tree = [0] * (len(nums) + 1)
for pos, x in enumerate(nums, 1):
    add(tree, pos, x)
print("tree:", tree)
print("sum of the first 5:", prefix(tree, min(5, len(nums))))
print("sum of 3 to 5:", prefix(tree, min(5, len(nums))) - prefix(tree, 2))
nums[1] += 10
add(tree, 2, 10)  #: Number 2 grew by 10. Only a few blocks changed
print("after the change, first 5:", prefix(tree, min(5, len(nums))))
#% one change ; log n ; [0] * (n + 1) | add(x, 1, 5) ; 8,16,32,64,128,256
