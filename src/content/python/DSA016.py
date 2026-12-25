#@ array items; at=i; done=i; title=Items
#@ map seen; at=x; title=Set of items seen
#@ array duplicates; title=Duplicates
#$ O(n) ; O(n)
items = [3, 7, 3, 9, 7]  #? Items
seen, duplicates = set(), []
for i in range(len(items)):
    x = items[i]
    if x in seen:  #: {x} is in the set, so it is a duplicate || {x} is new
        duplicates.append(x)
    seen.add(x)  #: The set now has {len(seen)} different items
print("different:", sorted(seen), " duplicates:", duplicates)

train, test = {"doc1", "doc2", "doc3"}, {"doc3", "doc4"}
print("in both:", sorted(train & test))
print("only in train:", sorted(train - test))
print("all:", sorted(train | test))

def in_list(items, target):
    for x in items:
        if x == target:
            return True
    return False
#% search a list ; n ; list(range(n)) | in_list(x, -1)
#% search a set ; 1 ; set(range(n)) | -1 in x
