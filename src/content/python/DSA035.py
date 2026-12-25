#@ calltree merge_sort; title=merge_sort
#@ array left; at=i; done=i; title=Left half
#@ array right; at=j; done=j; title=Right half
#@ array merged; title=Merged
#$ O(n log n) ; O(n)
def merge(left, right):
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:  #: {left[i]} ≤ {right[j]}: take {left[i]} from the left || {left[i]} > {right[j]}: take {right[j]} from the right
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged += left[i:] + right[j:]  #: One half is empty. Append the rest: {merged}
    return merged

def merge_sort(nums):  #: Sort {nums}
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))

nums = [5, 2, 8, 1, 9, 3]  #? Numbers
print(merge_sort(nums))
#% merge sort ; n log n ; [(k * 37) % 101 for k in range(n)] | merge_sort(x)
