#@ bars nums; at=i,j; done=i; title=Sorted on the left
#@ stat holding:x, moves
#$ best O(n), worst O(n²) ; O(1)
def insertion_sort(nums):
    moves = 0
    for i in range(1, len(nums)):
        x = nums[i]
        j = i  #: Take out {x} and look for its place on the left
        while j > 0 and nums[j - 1] > x:  #: {nums[j - 1]} is larger than {x}: it moves right || The gap at {j} is the right place
            nums[j] = nums[j - 1]
            j -= 1
            moves += 1
        nums[j] = x  #: Put {x} at position {j}
    return moves

nums = [7, 3, 5, 1]  #? Numbers
moves = insertion_sort(nums)
print(nums, "with", moves, "moves")
#% reversed ; n^2 ; list(range(n, 0, -1)) | insertion_sort(x) ; 4,8,16,32,64
#% already sorted ; n ; list(range(n)) | insertion_sort(x) ; 4,8,16,32,64
