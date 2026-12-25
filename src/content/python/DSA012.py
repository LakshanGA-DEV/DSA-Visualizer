#@ grid m; at=(r, c); title=Matrix
#@ array flat; at=pos; title=The same numbers in memory
#@ grid t; at=(c, r); title=Transposed
#$ O(rows × cols) ; O(rows × cols)
rows, cols = 3, 4
flat = [r * 10 + c for r in range(rows) for c in range(cols)]
m = [flat[r * cols:(r + 1) * cols] for r in range(rows)]  #: Cut the flat memory into rows of {cols}
t = [[None] * rows for _ in range(cols)]
for r in range(rows):
    for c in range(cols):
        pos = r * cols + c
        t[c][r] = m[r][c]  #: Cell ({r}, {c}) is at position {r}×{cols}+{c} = {pos}. It moves to ({c}, {r})
print("cell (1, 2) sits at position", 1 * cols + 2, "and holds", flat[1 * cols + 2])
for row in t:
    print(row)

bad = [[0] * 3] * 2
bad[0][0] = 1  #: Careful: the two rows of bad are one and the same list: {bad}
print("shared rows:", bad)
