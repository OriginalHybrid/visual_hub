def maximal_square(matrix):
    m, n = len(matrix), len(matrix[0])
    prev = [0] * n
    best = 0
    for i in range(m):
        cur = [0] * n
        for j in range(n):
            if matrix[i][j] == '1':
                if i == 0 or j == 0:
                    cur[j] = 1
                else:
                    cur[j] = 1 + min(cur[j - 1], prev[j], prev[j - 1])
                best = max(best, cur[j])
        prev = cur
    return best * best

print(maximal_square([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]))
print(maximal_square([["1"]]))
print(maximal_square([["0"]]))
print(maximal_square([["1","1","1"],["1","1","1"],["1","1","1"]]))
