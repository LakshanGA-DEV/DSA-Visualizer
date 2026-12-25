#@ array nums; at=i; title=Numbers
#@ calltree rec_sum; show=i; title=rec_sum
#@ stat frames alive:depth, most frames:deepest
#$ O(n) time ; O(1) loop, O(n) recursion
depth = deepest = 0

def loop_sum(nums):
    total = 0
    for i in range(len(nums)):
        total += nums[i]  #: The loop keeps only one number: total = {total}
    return total  #: The loop needed no extra memory that grows

def rec_sum(i):
    global depth, deepest
    depth += 1
    deepest = max(deepest, depth)  #: Call rec_sum({i}) opens a new frame. {depth} are waiting now
    if i == len(nums):  #: Nothing left to add
        result = 0
    else:
        result = nums[i] + rec_sum(i + 1)  #: Frame {i} can finish: it returns {result}
    depth -= 1
    return result

nums = [4, 1, 7, 2]  #? Numbers
print("loop:", loop_sum(nums))
print("recursion:", rec_sum(0), "with", deepest, "frames at once")
