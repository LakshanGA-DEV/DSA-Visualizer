#@ bars nums; at=k,wall; range=lo,hi; title=Only the bright part is still searched
#$ average O(n), worst O(n²) ; O(1)
def quickselect(nums, k):
    lo, hi = 0, len(nums) - 1
    while True:
        pivot, wall = nums[hi], lo  #: Search positions {lo} to {hi} with pivot {pivot}
        for i in range(lo, hi):
            if nums[i] < pivot:
                nums[wall], nums[i] = nums[i], nums[wall]
                wall += 1
        nums[wall], nums[hi] = nums[hi], nums[wall]  #: The pivot {pivot} belongs at position {wall}
        if wall == k:  #: Position {wall} is the one we want || We want position {k}, not {wall}
            return nums[k]
        if k < wall:  #: Continue on the left only || Continue on the right only
            hi = wall - 1
        else:
            lo = wall + 1

nums = [7, 2, 9, 4, 1, 6]  #? Numbers
rank = 3  #? Which smallest 1..6
k = min(rank, len(nums)) - 1
print(f"number {k + 1} in sorted order:", quickselect(nums, k))
#% quickselect ; n ; [(k * 37) % 101 for k in range(n)] | quickselect(x, n // 2) ; 8,16,32,64,96
#% sort first ; n log n ; [(k * 37) % 101 for k in range(n)] | full_sort(x) ; 8,16,32,64,96

def full_sort(nums):
    if len(nums) <= 1:
        return nums
    pivot = nums[len(nums) // 2]
    small, same, large = [], [], []
    for x in nums:
        (small if x < pivot else large if x > pivot else same).append(x)
    return full_sort(small) + same + full_sort(large)
