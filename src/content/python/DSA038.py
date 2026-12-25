#@ array nums; title=Numbers
#@ buckets piles; at=digit; title=Piles for this digit
#@ stat place:name, digit
#$ O(d × (n + 10)) ; O(n + 10)
def radix_sort(nums):
    place = 1
    while place <= max(nums):
        name = {1: "ones", 10: "tens", 100: "hundreds"}.get(place, place)
        piles = [[] for _ in range(10)]  #: Ten empty piles for the {name}
        for x in nums:
            digit = x // place % 10
            piles[digit].append(x)  #: {x} has the {name} digit {digit}
        nums = [x for pile in piles for x in pile]  #: Collect the piles from 0 to 9: {nums}
        place *= 10
    return nums

nums = [170, 45, 75, 90, 2, 24]  #? Whole numbers from 0
print("radix:   ", radix_sort(nums))

def counting_sort(grades, highest):
    counts = [0] * (highest + 1)
    for g in grades:
        counts[g] += 1
    return [g for g in range(highest + 1) for _ in range(counts[g])]

print("counting:", counting_sort([3, 1, 4, 1, 5, 2, 1], 6))
#% counting sort, keys 0 to 6 ; n ; [k % 7 for k in range(n)] | counting_sort(x, 6)
