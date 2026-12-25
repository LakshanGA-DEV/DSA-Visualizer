#@ bars nums; at=wall,i,pivot:hi; range=lo,hi; done=fixed; title=Numbers
#$ average O(n log n), worst O(n²) ; O(log n)
def partition(nums, lo, hi):
    pivot, wall = nums[hi], lo  #: Pivot is {pivot}. Everything left of the wall will be smaller
    for i in range(lo, hi):
        if nums[i] < pivot:  #: {nums[i]} < {pivot}: move it in front of the wall || {nums[i]} is not smaller than {pivot}: leave it
            nums[wall], nums[i] = nums[i], nums[wall]
            wall += 1
    nums[wall], nums[hi] = nums[hi], nums[wall]
    fixed.append(wall)  #: The pivot {pivot} goes to the wall. Position {wall} is final
    return wall

def quicksort(nums, lo, hi):
    if lo >= hi:
        if lo == hi:
            fixed.append(lo)
        return
    p = partition(nums, lo, hi)
    quicksort(nums, lo, p - 1)
    quicksort(nums, p + 1, hi)

nums = [6, 3, 8, 2, 7, 5]  #? Numbers
fixed = []
quicksort(nums, 0, len(nums) - 1)
print(nums)
#% mixed order ; n log n ; [(k * 37) % 101 for k in range(n)] | quicksort(x, 0, len(x) - 1) ; 8,16,32,64,96
#% already sorted (worst case) ; n^2 ; list(range(n)) | quicksort(x, 0, len(x) - 1) ; 8,16,32,64,96
