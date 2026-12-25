#@ calltree factorial; title=factorial
#$ O(n) ; O(n) for the call stack
def factorial(n):  #: Call factorial({n})
    if n <= 1:  #: Base case: the answer for {n} is known || {n} is not small enough yet
        return 1  #: Return 1 without another call
    smaller = factorial(n - 1)  #: factorial({n - 1}) came back with {smaller}
    return n * smaller  #: {n} × {smaller} = {_}

n = 4  #? n 0..10
print(f"factorial({n}) =", factorial(n))

def count_items(box):
    total = 0
    for thing in box:
        if isinstance(thing, list):
            total += count_items(thing)
        else:
            total += 1
    return total

print("items in nested lists:", count_items([1, [2, 3, [4]], [[5]]]))
#% factorial ; n ; factorial(n) ; 4,8,16,32,64
