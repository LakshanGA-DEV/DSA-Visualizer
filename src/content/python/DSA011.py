#@ array a; at=i,k; title=Array in memory
#@ stat moves
#$ index O(1), insert O(n) ; O(n)
def insert_at(a, i, x):
    moves = 0
    a.append(None)  #: Make room at the end
    k = len(a) - 1
    while k > i:  #: Is position {k} still behind {i}? || Position {i} is free now
        a[k] = a[k - 1]  #: Move {a[k]} one place to the right
        moves += 1
        k -= 1
    a[i] = x  #: Put {x} into position {i}
    return moves

a = [10, 20, 30, 40]  #? Items
where = 1  #? Insert at index 0..4
print("read a[2] directly:", a[2])
moves = insert_at(a, min(where, len(a)), 99)
print(a, "after", moves, "moves")
#% insert at the front ; n ; list(range(n)) | insert_at(x, 0, -1)
#% read one item ; 1 ; list(range(n)) | x[n // 2]
