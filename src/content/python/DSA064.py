#@ array best; at=amount; mark=[amount - c for c in coins if amount >= c]; done=[]; title=best[a] = fewest coins for a
#@ stat amount, coin:coin, candidate
#$ O(amount × coins) ; O(amount)
def fewest_coins(coins, target):
    best = [0] + [float("inf")] * target
    last = [None] * (target + 1)
    for amount in range(1, target + 1):
        for coin in coins:
            if coin <= amount:
                candidate = best[amount - coin] + 1
                if candidate < best[amount]:  #: Amount {amount}: coin {coin} plus best[{amount - coin}] = {candidate} coin(s), better || Amount {amount}: coin {coin} would need {candidate}, not better than {best[amount]}
                    best[amount], last[amount] = candidate, coin
    used, left = [], target
    while left and last[left]:
        used.append(last[left])
        left -= last[left]
    return best[target], used  #: Walk back through the choices: {used}

coins = [1, 3, 4]  #? Coins
target = 6  #? Amount 1..15
print(fewest_coins(coins, target))

def climb(n):
    ways = [1, 1]
    for i in range(2, n + 1):
        ways.append(ways[i - 1] + ways[i - 2])
    return ways[n]

print("ways to climb 10 steps:", climb(10))
#% three coins ; n ; fewest_coins([1, 3, 4], n)
