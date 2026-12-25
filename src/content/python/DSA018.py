#@ array nums; at=left,right; range=left,right; title=Sorted numbers
#@ stat sum:total, target, looks
#$ O(n) ; O(1)
def pair_with_sum(nums, target):
    left, right, looks = 0, len(nums) - 1, 0
    while left < right:
        total = nums[left] + nums[right]
        looks += 1  #: {nums[left]} + {nums[right]} = {total}, wanted {target}
        if total == target:
            return nums[left], nums[right], looks  #: Found it after {looks} looks
        if total < target:  #: Too small, so {nums[left]} is too small for every partner || Too large, so {nums[right]} is too large for every partner
            left += 1
        else:
            right -= 1
    return None  #: The pointers met. There is no such pair

nums = [1, 3, 4, 6, 8, 11]  #? Sorted numbers
target = 10  #? Target 2..20
print(pair_with_sum(sorted(nums), target))
#% two pointers ; n ; list(range(n)) | pair_with_sum(x, 10 * n)
