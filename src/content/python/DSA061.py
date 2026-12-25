#@ array nums; range=lo,hi; at=mid; title=Current part
#@ calltree best_sum; show=lo,hi; title=best_sum(lo, hi)
#$ O(n log n) ; O(log n)
def best_sum(lo, hi):  #: Solve positions {lo} to {hi}
    if lo == hi:
        return nums[lo]  #: One number: the answer is {nums[lo]}
    mid = (lo + hi) // 2
    left, right = best_sum(lo, mid), best_sum(mid + 1, hi)
    total = to_left = to_right = 0
    to_left = to_right = float("-inf")
    for i in range(mid, lo - 1, -1):
        total += nums[i]
        to_left = max(to_left, total)
    total = 0
    for i in range(mid + 1, hi + 1):
        total += nums[i]
        to_right = max(to_right, total)
    crossing = to_left + to_right  #: Positions {lo} to {hi}: left best {left}, right best {right}, across the middle {crossing}
    return max(left, right, crossing)  #: The best of the three is {_}

nums = [2, -5, 4, -1, 3, -6]  #? Numbers
print("largest sum of neighbours:", best_sum(0, len(nums) - 1))

def power(x, n):
    if n == 0:
        return 1
    half = power(x, n // 2)
    return half * half * (x if n % 2 else 1)

print("3^13 =", power(3, 13))
