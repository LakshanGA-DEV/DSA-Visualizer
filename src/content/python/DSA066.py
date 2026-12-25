#@ grid best; at=(i, w); rows=labels; title=best value (columns: weight limit)
#@ grid d; at=(r, c); rows=" " + a; cols=" " + b; title=Edit distance
#$ O(n × limit) and O(len a × len b) ; same
items = [("pen", 1, 1), ("book", 3, 4), ("laptop", 4, 5)]
limit = 5  #? Weight limit 1..8
labels = ["none"] + [name for name, _, _ in items]
best = [[0] * (limit + 1) for _ in range(len(items) + 1)]
for i, (name, weight, value) in enumerate(items, 1):
    for w in range(1, limit + 1):
        best[i][w] = best[i - 1][w]
        if weight <= w:
            best[i][w] = max(best[i - 1][w], value + best[i - 1][w - weight])  #: Limit {w}: leave the {name} = {best[i - 1][w]}, take it = {value + best[i - 1][w - weight]}. Keep {best[i][w]}
print("best value:", best[-1][-1])

a = "cat"  #? First word
b = "cart"  #? Second word
d = [[r + c if r * c == 0 else None for c in range(len(b) + 1)] for r in range(len(a) + 1)]
for r in range(1, len(a) + 1):
    for c in range(1, len(b) + 1):
        if a[r - 1] == b[c - 1]:  #: '{a[r - 1]}' = '{b[c - 1]}': no cost, take the diagonal value || '{a[r - 1]}' ≠ '{b[c - 1]}': 1 + the smallest neighbour
            d[r][c] = d[r - 1][c - 1]
        else:
            d[r][c] = 1 + min(d[r - 1][c], d[r][c - 1], d[r - 1][c - 1])
print("edit distance:", d[-1][-1])
