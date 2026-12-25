#@ array recent; title=Last readings (maxlen 3); note=note
#@ array letters; title=Palindrome check from both ends
#$ both ends O(1), middle O(n) ; O(n)
from collections import deque

readings = [4, 8, 6, 10, 2]  #? Readings
recent = deque(maxlen=3)
averages = []
for x in readings:
    recent.append(x)
    averages.append(round(sum(recent) / len(recent), 2))  #: Reading {x} enters. Average of the last {len(recent)}: {averages[-1]}
print("moving average:", averages)

word = "level"  #? Word
letters = deque(word)
same = True
while len(letters) > 1 and same:
    a, b = letters.popleft(), letters.pop()
    same = a == b  #: Left '{a}' and right '{b}': equal is {same}
print(word, "is a palindrome:", same)
