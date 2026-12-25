#@ array items; at=i; done=i; title=Items
#$ O(n) ; O(1)
def linear_search(items, target):
    for i in range(len(items)):
        if items[i] == target:  #: Position {i} holds {items[i]}. Found it! || Position {i} holds {items[i]}, not {target}
            return i
    return -1  #: All {len(items)} items checked. {target} is not there

items = [4, 7, 1, 9, 3]  #? Items
target = 9  #? Target 0..10
print("position:", linear_search(items, target))
print("missing:", linear_search(items, 100))
#% linear search ; n ; list(range(n)) | linear_search(x, -1)
