# Week 6 dynamic programming

Submit [dp.js](dp.js) as the single JavaScript file for the assignment.

## Task 1 · Coin-row trace

The observed results below come from one Node.js run of the six calls against `dp.js`, with the counter reset before each call. The second memoized variant keeps its cache when the counter is reset.

| Call | Predicted value | Predicted calls | Real value | Real calls |
| --- | ---: | ---: | ---: | ---: |
| `coinRowRec(C)` | 17 | 25 | 17 | 25 |
| `coinRowRec(Array(20).fill(1))` | 10 | 21891 | 10 | 21891 |
| `coinRowMemo(C)` | 17 | 11 | 17 | 11 |
| `coinRowMemo2(C)` | 17 | — | 17 | — |
| `coinRowMemo2([1, 2, 3])` | 7 | — | 7 | — |
| `coinRowMemo([1, 2, 3])` | 4 | 5 | 4 | 5 |

The shared cache uses only the prefix length as its key. After processing `C`, it returns the cached value for `[5, 1, 2]` when asked about `[1, 2, 3]`.

## Task 2 · Bottom-up algorithms

- [Coin row](coin_row.py) returns the maximum value and the selected zero-based indices.
- Change making returns `{ count, coins }` with the minimum number of coins and the coins used, or `null` for an unreachable amount. The pasted assignment skips slide 7, so the JavaScript version uses the existing [Python implementation](change_making.py) as its reference.
- [Count ways](count_ways.py) counts combinations with order ignored.
- [Coin collecting](coin_collecting.py) returns the maximum coin count and a path, or `None` when the destination is unreachable.

The nine public functions are exported by [dp.js](dp.js). The earlier Python version is available through [dp.py](dp.py).
