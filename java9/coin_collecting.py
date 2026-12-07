def coinCollecting(board):
    if not board or not board[0]:
        return None

    rows, columns = len(board), len(board[0])
    unreachable = float('-inf')
    totals = [[unreachable] * columns for _ in range(rows)]

    for row in range(rows):
        for column in range(columns):
            square = board[row][column]
            if square == '#':
                continue
            coin = int(square == 'o')
            if row == 0 and column == 0:
                totals[row][column] = coin
                continue
            above = totals[row - 1][column] if row > 0 else unreachable
            left = totals[row][column - 1] if column > 0 else unreachable
            totals[row][column] = max(above, left) + coin

    if totals[-1][-1] == unreachable:
        return None

    row, column = rows - 1, columns - 1
    moves = []
    while row > 0 or column > 0:
        if row > 0 and (column == 0 or totals[row - 1][column] >= totals[row][column - 1]):
            moves.append('D')
            row -= 1
        else:
            moves.append('R')
            column -= 1

    return {'max': totals[-1][-1], 'path': ''.join(reversed(moves))}
