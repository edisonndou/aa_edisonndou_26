# Week 6 dynamic programming

## Task 1 · Coin-row trace

Run the trace from the repository root with `python java9/coin_row_trace.py`. It runs the six calls in the order shown and resets the call counter before each call. The second memoized variant keeps its cache when the counter is reset.

| Call | Predicted value | Predicted calls | Real value | Real calls |
| --- | ---: | ---: | ---: | ---: |
| `coinRowRec(C)` | 17 | 25 | | |
| `coinRowRec([1] * 20)` | 10 | 21891 | | |
| `coinRowMemo(C)` | 17 | 11 | | |
| `coinRowMemo2(C)` | 17 | — | | — |
| `coinRowMemo2([1, 2, 3])` | 7 | — | | — |
| `coinRowMemo([1, 2, 3])` | 4 | 5 | | |

The shared cache uses only the prefix length as its key. After processing `C`, it returns the cached value for `[5, 1, 2]` when asked about `[1, 2, 3]`.

## Task 2 · Bottom-up algorithms

- [Coin row](coin_row.py) returns the maximum value and the selected zero-based indices.
- [Change making](change_making.py) returns the minimum number of coins and the coins used, or `None` for an unreachable amount. The pasted assignment skips this slide, so the implementation follows the contract in the original `dp.py`.
- [Count ways](count_ways.py) counts combinations with order ignored.
- [Coin collecting](coin_collecting.py) returns the maximum coin count and a path, or `None` when the destination is unreachable.

The nine public functions are available through [dp.py](dp.py).
