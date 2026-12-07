def countWays(D, n):
    ways = [0] * (n + 1)
    ways[0] = 1
    for coin in D:
        for amount in range(coin, n + 1):
            ways[amount] += ways[amount - coin]
    return ways[n]
