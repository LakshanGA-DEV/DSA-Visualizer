#@ table rows; cols=name|score|city; title=Students; at=changed
#@ stat sorted by:by
#$ O(n log n) ; O(n)
by = "input order"
rows = [("Bo", 80, "Chennai"), ("Al", 90, "Madurai"), ("Cy", 80, "Salem"), ("Di", 90, "Chennai")]
changed = None  #: The students in the order they registered

rows = sorted(rows, key=lambda s: -s[1])
by = "score, highest first"  #: Al stays before Di, and Bo before Cy: equal scores keep their order

rows = sorted(rows, key=lambda s: s[0])
by = "name"  #: Now by name

rows = sorted(rows, key=lambda s: s[2])
by = "city (names stay ordered)"  #: Sorting by city keeps the order of names inside Chennai

rows = sorted(rows, key=lambda s: (-s[1], s[0]))
by = "score, then name, in one sort"  #: A tuple as key does both at once
for row in rows:
    print(row)

from functools import cmp_to_key

def largest_first(a, b):
    return -1 if a + b > b + a else 1

digits = sorted(["3", "30", "34", "5", "9"], key=cmp_to_key(largest_first))
print("largest number:", "".join(digits))  #: A comparator can express rules between two items: {"".join(digits)}
print("text order:", sorted(["10", "9", "2"]), " number order:", sorted(["10", "9", "2"], key=int))
