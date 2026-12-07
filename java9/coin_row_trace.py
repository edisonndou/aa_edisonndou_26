C = [5, 1, 2, 10, 6, 2]

_calls = 0
_shared_memo = {}


def resetCalls():
    global _calls
    _calls = 0


def getCalls():
    return _calls


def coinRowRec(c, n=None):
    global _calls
    _calls += 1
    if n is None:
        n = len(c)
    if n == 0:
        return 0
    if n == 1:
        return c[0]
    return max(c[n - 1] + coinRowRec(c, n - 2), coinRowRec(c, n - 1))


def _coin_row_memo(c, memo):
    def F(n):
        global _calls
        _calls += 1
        if n in memo:
            return memo[n]
        if n == 0:
            value = 0
        elif n == 1:
            value = c[0]
        else:
            value = max(c[n - 1] + F(n - 2), F(n - 1))
        memo[n] = value
        return value

    return F(len(c))


def coinRowMemo(c):
    return _coin_row_memo(c, {})


def coinRowMemo2(c):
    # The trace demonstrates what happens when different rows share this cache.
    return _coin_row_memo(c, _shared_memo)


def main():
    examples = [
        (coinRowRec, C),
        (coinRowRec, [1] * 20),
        (coinRowMemo, C),
        (coinRowMemo2, C),
        (coinRowMemo2, [1, 2, 3]),
        (coinRowMemo, [1, 2, 3]),
    ]
    for solve, coins in examples:
        resetCalls()
        value = solve(coins)
        print(f"{solve.__name__}: value={value}, calls={getCalls()}")


if __name__ == "__main__":
    main()
