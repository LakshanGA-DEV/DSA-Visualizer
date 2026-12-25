#@ array nums; at=k; range=lo,hi; title=Numbers
#@ array prefix; at=lo:left_stone,hi + 1:right_stone; title=Prefix sums
#$ O(n) once, O(1) per question ; O(n)
def build(nums):
    prefix = [0]  #: The first stone is 0: nothing added yet
    for k in range(len(nums)):
        prefix.append(prefix[-1] + nums[k])  #: Stone {k + 1}: {prefix[-2]} + {nums[k]} = {prefix[-1]}
    return prefix

def range_sum(prefix, lo, hi):
    left_stone, right_stone = lo, hi + 1  #: Sum from {lo} to {hi}: look at two stones only
    return prefix[right_stone] - prefix[left_stone]  #: {prefix[right_stone]} − {prefix[left_stone]} = {_}

nums = [3, 1, 4, 1, 5]  #? Numbers
start = 1  #? From position 0..4
end = 3  #? To position 0..4
prefix = build(nums)
print("prefix:", prefix)
print(f"sum of {start}..{end}:", range_sum(prefix, min(start, end), min(max(start, end), len(nums) - 1)))
#% build ; n ; list(range(n)) | build(x)
#% one question ; 1 ; build(list(range(n))) | range_sum(x, 1, n - 2)
