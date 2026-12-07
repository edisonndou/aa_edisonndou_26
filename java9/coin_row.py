def coinRow(c):
    n = len(c)
    F = [0] * (n + 1)
    if n > 0:
        F[1] = c[0]
    for i in range(2, n + 1):
        F[i] = max(c[i - 1] + F[i - 2], F[i - 1])

    picked = []
    i = n
    while i > 1:
        if F[i] > F[i - 1]:
            picked.append(i - 1)
            i -= 2
        else:
            i -= 1
    if i == 1:
        picked.append(0)
    picked.reverse()
    return {'value': F[n], 'picked': picked}
