#@ array slots; at=size; done=size; title=Memory of the list
#@ stat capacity, copied:copies, steps in total:cost, steps per append:average
#$ O(1) amortized per append ; O(n)
slots, size = [None], 0
copies = cost = 0
average = 0.0
appends = 10  #? Number of appends 1..20
for x in range(1, appends + 1):
    if size == len(slots):  #: Full! {size} items must move to a place with {2 * size} slots || There is a free slot
        bigger = [None] * (2 * len(slots))
        for k in range(size):
            bigger[k] = slots[k]
            copies += 1
            cost += 1
        slots = bigger  #: Copied {size} items. This append was expensive
    slots[size] = x
    size += 1
    cost += 1
    average = round(cost / x, 2)  #: Append {x} done. Average so far: {average} steps
capacity = len(slots)
print(f"{appends} appends, {copies} copies, {cost} steps, {average} per append")
