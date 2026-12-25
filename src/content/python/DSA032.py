#@ array nums; at=lo,mid,hi; range=lo,hi; title=Sorted numbers
#$ O(log n) ; O(1)
def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:  #: {target} can only be between {lo} and {hi} || The range is empty: {target} is not here
        mid = (lo + hi) // 2  #: Look in the middle, at position {mid}: {nums[mid]}
        if nums[mid] == target:
            return mid  #: Found {target} at position {mid}
        if nums[mid] < target:  #: {nums[mid]} is too small. Forget the left half || {nums[mid]} is too large. Forget the right half
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

nums = [3, 8, 15, 23, 42, 57, 91]  #? Sorted numbers
target = 57  #? Target 0..100
print("position:", binary_search(sorted(nums), target))

def first_true(lo, hi, test):
    while lo < hi:
        mid = (lo + hi) // 2
        if test(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo

print("smallest n with n*n >= 200:", first_true(0, 200, lambda n: n * n >= 200))
#% binary search ; log n ; list(range(n)) | binary_search(x, -1) ; 8,16,32,64,128,256
