#@ array nums; at=i; done=checked; title=Items
#@ chart costs; type=bar; title=Comparisons for each target; y=comparisons
#$ best O(1), average and worst O(n) ; O(1)
def search(nums, target):
    checked = 0
    for i in range(len(nums)):
        checked += 1
        if nums[i] == target:  #: Found {target} after {checked} comparison(s) || {nums[i]} is not {target}, go on
            return checked
    return checked  #: {target} is not here. All {checked} items were checked

nums = [5, 3, 8, 1, 9, 2, 7, 6]  #? Items
target = 9  #? Look for 0..10
costs = {}
print("this search:", search(nums, target), "comparisons")
for x in nums:
    costs[x] = search(nums, x)  #: Searching for {x} costs {costs[x]}
print("best", min(costs.values()), " worst", max(costs.values()), " average", sum(costs.values()) / len(costs))
