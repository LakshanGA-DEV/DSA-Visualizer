#@ grid board; at=(row, col); done=placed; title=Board
#@ stat row, tries, undone
#$ O(n!) worst case ; O(n)
def safe(row, col):
    return all(c != col and abs(c - col) != row - r for r, c in placed)

def solve(row):
    global tries, undone
    if row == n:  #: All {n} queens are placed || Find a place in row {row}
        return True
    for col in range(n):
        tries += 1
        if safe(row, col):  #: Row {row}, column {col} is safe || Row {row}, column {col} is attacked
            placed.append((row, col))
            board[row][col] = "Q"
            if solve(row + 1):
                return True
            placed.pop()
            board[row][col] = "."
            undone += 1  #: Dead end below. Take back the queen at row {row}, column {col}
    return False

n = 4  #? Board size 4..6
board = [["."] * n for _ in range(n)]
placed = []
tries = undone = 0
row = col = None
solve(0)
for line in board:
    print(" ".join(line))
print("tries:", tries, " undone:", undone)

def subsets(items):
    found, path = [], []
    def go(i):
        if i == len(items):
            found.append(path[:])
            return
        path.append(items[i])
        go(i + 1)
        path.pop()
        go(i + 1)
    go(0)
    return found

print(subsets([1, 2, 3]))
