#@ array nums; at=i,j; title=Input
#@ hbar profile; title=How often each line ran
#$ pairs O(n²), set O(n) ; O(1) and O(n)
def by_pairs(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            profile["pairs: compare"] += 1  #: Compare item {i} with item {j}
            if nums[i] == nums[j]:
                return True
    return False  #: No duplicate, after {profile["pairs: compare"]} comparisons

def by_set(nums):
    seen = set()
    for i in range(len(nums)):
        profile["set: look up"] += 1  #: Is {nums[i]} in the set? One look, no loop
        if nums[i] in seen:
            return True
        seen.add(nums[i])
    return False  #: No duplicate, after {profile["set: look up"]} look-ups

profile = {"pairs: compare": 0, "set: look up": 0}
size = 8  #? Number of items 2..40
nums = [7 * k % 101 for k in range(size)]
print(by_pairs(nums), by_set(nums))
print(profile)
#% all pairs ; n^2 ; list(range(n)) | by_pairs(x) ; 4,8,16,32,64
#% with a set ; n ; list(range(n)) | by_set(x) ; 4,8,16,32,64
