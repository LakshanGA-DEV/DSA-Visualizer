#@ heap nums; at=i; size=size; title=Heap (dim = sorted part)
#@ array nums; at=i; done=tail; title=The same data as an array
#$ O(n log n) ; O(1)
def sink(nums, i, size):
    while True:
        big = i
        for child in (2 * i + 1, 2 * i + 2):
            if child < size and nums[child] > nums[big]:
                big = child
        if big == i:  #: {nums[i]} is at least as large as its children. It stays || {nums[big]} below is larger than {nums[i]}: swap them
            return
        nums[i], nums[big] = nums[big], nums[i]
        i = big

def heap_sort(nums):
    size, tail = len(nums), []
    for i in range(size // 2 - 1, -1, -1):
        sink(nums, i, size)  #: The part below position {i} is a heap now
    while size > 1:
        size -= 1
        nums[0], nums[size] = nums[size], nums[0]
        tail.append(size)  #: The largest, {nums[size]}, goes to its final place {size}
        i = 0
        sink(nums, 0, size)

nums = [4, 10, 3, 5, 1, 8]  #? Numbers
heap_sort(nums)
print(nums)
#% heap sort ; n log n ; [(k * 37) % 101 for k in range(n)] | heap_sort(x)
