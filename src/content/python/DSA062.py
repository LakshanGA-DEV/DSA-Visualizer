#@ lanes plan; title=Meetings (green = taken, red = overlap); unit=o'clock
#@ stat room free from:free, taken:len(taken)
#@ table coins_used; cols=method|coins; title=Pay 6 with coins 1, 3 and 4
#$ O(n log n) ; O(n)
def choose(meetings):
    global free
    for start, end, name in sorted(meetings, key=lambda m: m[1]):
        if start >= free:  #: {name} ({start}–{end}) ends first among the rest and fits: take it || {name} ({start}–{end}) starts before {free}: skip it
            taken.append(name)
            free = end
            plan.append((name, start, end, "yes", "done"))
        else:
            plan.append((name, start, end, "no", "bad"))
    return taken

free, taken, plan, coins_used = 0, [], [], []
meetings = [(1, 4, "A"), (3, 5, "B"), (0, 6, "C"), (5, 7, "D"), (8, 9, "E"), (6, 10, "F")]
print("meetings:", choose(meetings))

def greedy_coins(amount, coins):
    used = []
    for c in sorted(coins, reverse=True):
        while amount >= c:
            amount -= c
            used.append(c)
    return used

coins_used.append(("greedy", greedy_coins(6, [1, 3, 4])))  #: Greedy takes the largest coin first and needs 3 coins
coins_used.append(("best", [3, 3]))  #: Two coins would do. For these coins greedy is wrong
print("greedy for 6:", greedy_coins(6, [1, 3, 4]), "but [3, 3] is better")
print("greedy for 48:", greedy_coins(48, [1, 2, 5, 10, 20]))
