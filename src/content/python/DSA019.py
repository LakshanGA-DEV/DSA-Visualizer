#@ array list(text); at=left,right; range=left,right; title=Text
#@ map last; at=ch; title=Last position of each letter
#@ stat window:window, best
#$ O(n) ; O(different letters)
def longest_unique(text):
    last, left, best = {}, 0, ""
    for right in range(len(text)):
        ch = text[right]
        if ch in last and last[ch] >= left:  #: '{ch}' is already in the window, at {last[ch]} || '{ch}' is new in the window
            left = last[ch] + 1  #: Shrink: the window now starts at {left}
        last[ch] = right
        window = text[left:right + 1]
        if len(window) > len(best):  #: '{window}' is the longest so far || '{window}' is not longer than '{best}'
            best = window
    return best

text = "abcabb"  #? Text
print("longest part without a repeat:", longest_unique(text))

def best_sum(nums, k):
    total = best = sum(nums[:k])
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        best = max(best, total)
    return best

print("best 3 neighbours:", best_sum([2, 9, 1, 7, 6, 3], 3))
#% sliding window ; n ; "ab" * (n // 2) | longest_unique(x)
