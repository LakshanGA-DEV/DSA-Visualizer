#@ chart lines; title=f(n) between two straight lines; x=n; y=value
#@ stat n, lower line:low, f(n):f, upper line:high, holds:ok
#$ a way to compare growth ; none
lines = {"lower line": [], "f(n)": [], "upper line": []}
start = None
slope = 3  #? f(n) = slope * n + extra: slope 1..6
extra = 10  #? extra 0..24
for n in range(0, 25, 2):
    f = slope * n + extra
    low, high = slope * n, (slope + 1) * n
    lines["lower line"].append((n, low))
    lines["f(n)"].append((n, f))
    lines["upper line"].append((n, high))
    ok = low <= f <= high
    if ok and start is None:  #: From n = {n} on, f(n) stays between the two lines || n = {n}: {low} ≤ {f} ≤ {high} is {ok}
        start = n
print(f"f(n) = {slope}n + {extra} is Theta(n): constants {slope} and {slope + 1}, first checked size n = {start}")
