#@ calltree fib; title=fib
#@ map memo; at=n; title=Sticky notes (memo)
#@ array table; title=Table
#@ stat calls
#$ O(n) ; O(n)
def fib(n):  #: Ask for fib({n})
    global calls
    calls += 1
    if use_memo and n in memo:  #: fib({n}) is on a sticky note: {memo[n]}
        return memo[n]
    if n < 2:
        return n
    result = fib(n - 1) + fib(n - 2)
    memo[n] = result  #: Computed fib({n}) = {result}
    return result

def fib_table(n):
    table = [0, 1]
    for i in range(2, n + 1):
        table.append(table[i - 1] + table[i - 2])  #: table[{i}] = {table[i - 1]} + {table[i - 2]} = {table[i]}
    return table[n]

n = 5  #? n 2..7
use_memo = True  #? Use sticky notes: True|False
memo, calls = {}, 0
print("top-down: ", fib(n), "with", calls, "calls")
print("bottom-up:", fib_table(n))

def plain(n):
    return n if n < 2 else plain(n - 1) + plain(n - 2)
#% table ; n ; fib_table(n) ; 4,8,12,16,18
#% plain recursion ; 1.618^n ; plain(n) ; 4,8,12,16,18
