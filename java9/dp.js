const C = [5, 1, 2, 10, 6, 2];

let calls = 0;
const sharedMemo = new Map();

function resetCalls() {
  calls = 0;
}

function getCalls() {
  return calls;
}

function coinRowRec(c, n = c.length) {
  calls++;
  if (n === 0) return 0;
  if (n === 1) return c[0];
  return Math.max(c[n - 1] + coinRowRec(c, n - 2), coinRowRec(c, n - 1));
}

function solveCoinRowMemo(c, memo) {
  function F(n) {
    calls++;
    if (memo.has(n)) return memo.get(n);

    let value;
    if (n === 0) value = 0;
    else if (n === 1) value = c[0];
    else value = Math.max(c[n - 1] + F(n - 2), F(n - 1));

    memo.set(n, value);
    return value;
  }

  return F(c.length);
}

function coinRowMemo(c) {
  return solveCoinRowMemo(c, new Map());
}

function coinRowMemo2(c) {
  // Sharing a cache keyed only by prefix length demonstrates stale results.
  return solveCoinRowMemo(c, sharedMemo);
}

function coinRow(c) {
  const n = c.length;
  const totals = new Float64Array(n + 1);
  if (n > 0) totals[1] = c[0];

  for (let i = 2; i <= n; i++) {
    totals[i] = Math.max(c[i - 1] + totals[i - 2], totals[i - 1]);
  }

  const picked = [];
  let i = n;
  while (i > 1) {
    if (totals[i] > totals[i - 1]) {
      picked.push(i - 1);
      i -= 2;
    } else {
      i--;
    }
  }
  if (i === 1) picked.push(0);
  picked.reverse();

  return { value: totals[n], picked };
}

function changeMaking(D, n) {
  const unreachable = n + 1;
  const counts = new Float64Array(n + 1).fill(unreachable);
  const lastCoin = new Float64Array(n + 1);
  counts[0] = 0;

  for (let amount = 1; amount <= n; amount++) {
    for (const coin of D) {
      if (coin <= amount && counts[amount - coin] + 1 < counts[amount]) {
        counts[amount] = counts[amount - coin] + 1;
        lastCoin[amount] = coin;
      }
    }
  }

  if (counts[n] === unreachable) return null;

  const coins = [];
  for (let amount = n; amount > 0; amount -= lastCoin[amount]) {
    coins.push(lastCoin[amount]);
  }
  return { count: counts[n], coins };
}

function countWays(D, n) {
  const ways = new Float64Array(n + 1);
  ways[0] = 1;

  for (const coin of D) {
    for (let amount = coin; amount <= n; amount++) {
      ways[amount] += ways[amount - coin];
    }
  }

  return ways[n];
}

function coinCollecting(board) {
  const rows = board.length;
  if (rows === 0 || board[0].length === 0) return null;

  const columns = board[0].length;
  const totals = Array.from({ length: rows }, () => new Float64Array(columns).fill(-Infinity));

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const square = board[row][column];
      if (square === '#') continue;

      const coin = Number(square === 'o');
      if (row === 0 && column === 0) {
        totals[row][column] = coin;
        continue;
      }

      const above = row > 0 ? totals[row - 1][column] : -Infinity;
      const left = column > 0 ? totals[row][column - 1] : -Infinity;
      totals[row][column] = Math.max(above, left) + coin;
    }
  }

  let row = rows - 1;
  let column = columns - 1;
  const max = totals[row][column];
  if (max === -Infinity) return null;

  const moves = [];
  while (row > 0 || column > 0) {
    if (row > 0 && (column === 0 || totals[row - 1][column] >= totals[row][column - 1])) {
      moves.push('D');
      row--;
    } else {
      moves.push('R');
      column--;
    }
  }

  return { max, path: moves.reverse().join('') };
}

module.exports = {
  coinRowRec, coinRowMemo, coinRowMemo2, coinRow, changeMaking,
  countWays, coinCollecting, resetCalls, getCalls,
};
