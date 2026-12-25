#@ array nums; at=i,j; title=Which pair is compared
#@ stat one loop:singles, nested loops:pairs
#$ O(n²) for the nested loops ; O(1)
def count_steps(nums):
    singles = pairs = 0
    for i in range(len(nums)):
        singles += 1  #: One loop: item {i} costs one step, {singles} so far
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            pairs += 1  #: Nested loops: compare item {i} with item {j}, {pairs} pairs so far
    return singles, pairs  #: {len(nums)} items cost {singles} single steps but {pairs} pairs

size = 6  #? Number of items 2..12
nums = list(range(size))
print("steps:", count_steps(nums))
for n in [10, 20, 40]:
    print(n, "items ->", n * (n - 1) // 2, "pairs")

def one_loop(nums):
    total = 0
    for x in nums:
        total += x
    return total

def all_pairs(nums):
    total = 0
    for x in nums:
        for y in nums:
            total += x * y
    return total
#% one loop ; n ; list(range(n)) | one_loop(x) ; 4,8,16,32,64
#% nested loops ; n^2 ; list(range(n)) | all_pairs(x) ; 4,8,16,32,64
