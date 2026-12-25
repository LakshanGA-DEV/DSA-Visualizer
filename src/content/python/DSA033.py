#@ bars nums; at=i,j,smallest; done=i; title=Finished on the left
#@ stat comparisons, swaps
#$ O(n²) ; O(1)
def selection_sort(nums):
    comparisons = swaps = 0
    for i in range(len(nums) - 1):
        smallest = i  #: Look for the smallest number from position {i} on
        for j in range(i + 1, len(nums)):
            comparisons += 1
            if nums[j] < nums[smallest]:  #: {nums[j]} is smaller than {nums[smallest]} || {nums[j]} is not smaller than {nums[smallest]}
                smallest = j
        if smallest != i:
            nums[i], nums[smallest] = nums[smallest], nums[i]
            swaps += 1  #: Swap: {nums[i]} moves to its final place {i}
    return comparisons, swaps  #: Everything is in place

nums = [29, 10, 14, 37, 13]  #? Numbers
result = selection_sort(nums)
print(nums, "comparisons, swaps:", result)
#% random order ; n^2 ; [(k * 37) % 101 for k in range(n)] | selection_sort(x) ; 4,8,16,32,64
#% already sorted ; n^2 ; list(range(n)) | selection_sort(x) ; 4,8,16,32,64
