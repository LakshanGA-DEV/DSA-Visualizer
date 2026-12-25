#@ array list(text); at=i; done=i; title=Text
#@ hbar counts; at=ch; title=Counts
#$ O(n) ; O(different items)
from collections import Counter

text = "banana"  #? Text
counts = {}
for i in range(len(text)):
    ch = text[i]
    counts[ch] = counts.get(ch, 0) + 1  #: '{ch}' has now been seen {counts[ch]} time(s)
best = max(counts, key=counts.get)
print(counts)
print("most common:", best, "with", counts[best])
print("same as Counter:", counts == dict(Counter(text)))
print("listen / silent are anagrams:", Counter("listen") == Counter("silent"))

def by_counting(items):
    found = {}
    for x in items:
        found[x] = found.get(x, 0) + 1
    return found

def by_scanning(items):
    found = {}
    for x in items:
        total = 0
        for y in items:
            total += x == y
        found[x] = total
    return found
#% one pass ; n ; list(range(n)) | by_counting(x) ; 4,8,16,32,64
#% scan for each item ; n^2 ; list(range(n)) | by_scanning(x) ; 4,8,16,32,64
