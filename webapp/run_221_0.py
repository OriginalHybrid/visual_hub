def maximal_square(matrix):
    m, n = len(matrix), len(matrix[0])
    best = 0
    for i in range(m):
        for j in range(n):
            if matrix[i][j] != '1':
                continue
            k = 1
            while i + k < m and j + k < n:
                row_ok = all(matrix[i + k][c] == '1' for c in range(j, j + k + 1))
                col_ok = all(matrix[r][j + k] == '1' for r in range(i, i + k))
                if not (row_ok and col_ok):
                    break
                k += 1
            best = max(best, k)
    return best * best

print(maximal_square([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]))
print(maximal_square([["1"]]))
print(maximal_square([["0"]]))
print(maximal_square([["1","1","1"],["1","1","1"],["1","1","1"]]))
