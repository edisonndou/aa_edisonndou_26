def changeMaking(D, n):
    """Return the minimum count and coins used, or None if n is unreachable."""
    unreachable = n + 1
    counts = [unreachable] * (n + 1)
    last_coin = [0] * (n + 1)
    counts[0] = 0

    for amount in range(1, n + 1):
        for coin in D:
            if coin <= amount and counts[amount - coin] + 1 < counts[amount]:
                counts[amount] = counts[amount - coin] + 1
                last_coin[amount] = coin

    if counts[n] == unreachable:
        return None

    coins = []
    amount = n
    while amount > 0:
        coin = last_coin[amount]
        coins.append(coin)
        amount -= coin
    return {'count': counts[n], 'coins': coins}
