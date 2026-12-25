#@ array nums; at=i; title=Numbers
#@ stat best, broken
#$ O(n) ; O(1)
def find_max(nums):
    best = nums[0]  #: Start with a number that is really in the list: {best}
    for i in range(1, len(nums)):
        if nums[i] > best:  #: {nums[i]} is larger than the best so far || {nums[i]} is not larger than {best}
            best = nums[i]  #: New best: {best}
    return best  #: Every number was compared, so {best} is the maximum

def careless_max(nums):
    broken = 0  #: The careless version starts at 0
    for i in range(len(nums)):
        if nums[i] > broken:  #: {nums[i]} beats {broken} || {nums[i]} does not beat {broken}
            broken = nums[i]
    return broken  #: It answers {broken}. Is that number in the list?

nums = [-4, -9, -2, -7]  #? Numbers
print("correct: ", find_max(nums))
print("careless:", careless_max(nums))
#% find_max ; n ; list(range(n)) | find_max(x)
