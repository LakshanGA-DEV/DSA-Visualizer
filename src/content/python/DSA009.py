#@ array nums; at=write,read; done=write; title=Left of write: finished
#@ stat invariant holds:0 not in nums[:write] and all(x == 0 for x in nums[write:read])
#$ O(n) ; O(1)
def move_zeros(nums):
    write = 0  #: Before the loop, nothing is finished, so the invariant is true
    for read in range(len(nums)):
        if nums[read] != 0:  #: {nums[read]} belongs in front || {nums[read]} is a zero, leave it behind
            nums[write], nums[read] = nums[read], nums[write]  #: Swap it to position {write}
            write += 1
    return nums  #: The loop is over, so all {write} non-zero numbers are in front

nums = [0, 5, 0, 3, 8]  #? Numbers with zeros
print(move_zeros(nums))
#% move_zeros ; n ; [0, 1] * (n // 2) | move_zeros(x)
