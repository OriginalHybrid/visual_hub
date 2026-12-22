import type { Lesson } from "../../lib/types";

export const matrixBlockSum: Lesson = {
  question: 1314,
  statement:
    "Given an `m × n` matrix `mat` and an integer `k`, return a matrix `answer` where `answer[i][j]` is the sum of all elements `mat[r][c]` with `i − k <= r <= i + k` and `j − k <= c <= j + k`, using only positions that exist inside the matrix.",
  example: {
    input: "mat = [[1,2,3],[4,5,6],[7,8,9]], k = 1",
    output: "[[12,21,16],[27,45,33],[24,39,28]]",
    explanation:
      "answer[0][0] = 1 + 2 + 4 + 5 = 12, answer[1][1] = the sum of all nine cells = 45, and so on for every cell.",
  },
  tags: ["Array", "Matrix", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every cell, re-add its whole clipped window from scratch.",
      time: "O(m · n · k²)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = rows, cols",
        "answer = zeros(m, n)",
        "for i in range(m):",
        "    for j in range(n):",
        "        total = 0",
        "        for r in range(max(0, i-k), min(m, i+k+1)):",
        "            for c in range(max(0, j-k), min(n, j+k+1)):",
        "                total += mat[r][c]",
        "        answer[i][j] = total",
        "return answer",
      ],
      code: `def matrix_block_sum(mat, k):
    m, n = len(mat), len(mat[0])
    answer = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            total = 0
            for r in range(max(0, i - k), min(m, i + k + 1)):
                for c in range(max(0, j - k), min(n, j + k + 1)):
                    total += mat[r][c]
            answer[i][j] = total
    return answer`,
      steps: [
        {
          title: "One window per cell",
          body:
            "For every cell `(i, j)` we sum all neighbours within distance `k` in both directions - a `(2k+1) × (2k+1)` square. The only twist is clipping: the square may stick out of the matrix, so rows stay in `0..m-1` and columns in `0..n-1`.\n\nHere `m = n = 3`, `k = 1`, and `answer` starts as all zeros.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
            {
              kind: "matrix",
              label: "answer",
              rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
              caption: "allocated, nothing written yet",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Cell (0,0): clip the rows",
          body:
            "For `i = 0`, `k = 1` the row range is `-1..1`. `-1` is outside the matrix and `2` is past the last row, so the loop visits `r` in `0..1` only.\n\nThe two top rows are in play; the third row is out of reach.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "rows clipped to 0..1",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "k", value: "1" },
                { name: "r range", value: "0..1" },
              ],
            },
          ],
        },
        {
          title: "Clip the columns too",
          body:
            "The same clip for `j = 0` gives `c` in `0..1`. The window is now the 2×2 block in the corner.\n\nEvery window is the intersection of a row range and a column range, both clipped to the matrix.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "active",
                "0,1": "active",
                "1,0": "active",
                "1,1": "active",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "window rows 0..1, columns 0..1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "2" },
                { name: "c range", value: "0..1" },
              ],
            },
          ],
        },
        {
          title: "Row r = 0: 1 + 2",
          body:
            "The outer window loop fixes `r = 0` and the inner one walks `c = 0, 1`: add `mat[0][0] = 1`, then `mat[0][1] = 2`.\n\nRow contribution: `1 + 2 = 3`, so `total = 3` after this row.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "1,0": "active",
                "1,1": "active",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Row r = 1: 4 + 5 → total 12",
          body:
            "`r = 1` adds `mat[1][0] = 4` and `mat[1][1] = 5`, a row sum of 9.\n\nAdding it to the running total: `3 + 9 = 12`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "compare",
                "1,1": "compare",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            {
              kind: "calc",
              label: "running total",
              left: "3",
              op: "+",
              right: "9",
              result: "12",
            },
          ],
        },
        {
          title: "Write answer[0][0] = 12",
          body:
            "The window is exhausted, so the sum lands in `answer[0][0]`. Checking by hand: `1 + 2 + 4 + 5 = 12`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "answer",
              rows: [[12, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "found" },
            },
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
          ],
        },
        {
          title: "Cell (0,1): a wider window",
          body:
            "Now `i = 0, j = 1`: rows stay `0..1`, but columns are `0..2` - a 2×3 window. Row sums are `1+2+3 = 6` and `4+5+6 = 15`.\n\nTotal: `6 + 15 = 21`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "window rows 0..1, columns 0..2",
            },
            { kind: "calc", left: "6", op: "+", right: "15", result: "21" },
          ],
        },
        {
          title: "Center cell (1,1): full 3×3",
          body:
            "At the center the window is not clipped at all: rows `0..2`, columns `0..2`. Row sums are 6, 15 and 24.\n\n`6 + 15 = 21`, then `21 + 24 = 45` - the sum of every element.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            { kind: "calc", left: "6", op: "+", right: "15", result: "21" },
            { kind: "calc", left: "21", op: "+", right: "24", result: "45" },
          ],
        },
        {
          title: "All cells → return answer",
          body:
            "The same recipe fills the remaining cells: 16, 27, 33, 24, 39 and 28. Each cell costs up to `(2k+1)²` additions, so the total is `O(m·n·k²)`.\n\nThat is fine for small `k`, but every window is re-summed from scratch - and neighbouring windows share almost all their cells.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "answer",
              rows: [[12, 21, 16], [27, 45, 33], [24, 39, 28]],
              states: { "1,1": "found" },
              caption: "every cell filled",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[12,21,16],[27,45,33],[24,39,28]]",
              sub: "O(m · n · k²) time",
            },
          ],
        },
      ],
    },
    {
      id: "row-prefix",
      name: "Row prefix sums",
      tagline: "Prefix every row so any row range becomes one subtraction, then sum at most 2k+1 rows per cell.",
      time: "O(m · n · k)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = rows, cols",
        "prefix = m rows of n + 1 zeros",
        "for i in range(m):",
        "    for j in range(n):",
        "        prefix[i][j+1] = prefix[i][j] + mat[i][j]",
        "answer = zeros(m, n)",
        "for i in range(m):",
        "    for j in range(n):",
        "        total = 0",
        "        for r in range(max(0, i-k), min(m, i+k+1)):",
        "            left, right = max(0, j-k), min(n, j+k+1)",
        "            total += prefix[r][right] - prefix[r][left]",
        "        answer[i][j] = total",
        "return answer",
      ],
      code: `def matrix_block_sum(mat, k):
    m, n = len(mat), len(mat[0])
    prefix = [[0] * (n + 1) for _ in range(m)]
    for i in range(m):
        for j in range(n):
            prefix[i][j + 1] = prefix[i][j] + mat[i][j]
    answer = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            total = 0
            for r in range(max(0, i - k), min(m, i + k + 1)):
                left, right = max(0, j - k), min(n, j + k + 1)
                total += prefix[r][right] - prefix[r][left]
            answer[i][j] = total
    return answer`,
      steps: [
        {
          title: "Prefix sums per row",
          body:
            "Store `prefix[i][c] = mat[i][0] + ... + mat[i][c-1]`, the sum of the first `c` cells of row `i`. Then the sum of row `i` from column `left` to `right-1` is just `prefix[i][right] - prefix[i][left]`.\n\nOne subtraction replaces a whole row scan.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
            {
              kind: "matrix",
              label: "prefix",
              rows: [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
              caption: "m rows of n + 1 zeros - the extra leading 0 is the empty prefix",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Row 0: 0 → 1 → 3 → 6",
          body:
            "Walk the row and add each cell to the running sum: `0 + 1 = 1`, `1 + 2 = 3`, `3 + 3 = 6`.\n\nThe prefix row is `[0, 1, 3, 6]` - the leading 0 makes the formula work for `left = 0` too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "matrix",
              label: "prefix",
              rows: [[0, 1, 3, 6], [0, 0, 0, 0], [0, 0, 0, 0]],
              states: { "0,0": "visited", "0,1": "found", "0,2": "found", "0,3": "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Repeat for every row",
          body:
            "Rows 1 and 2 give `[0, 4, 9, 15]` and `[0, 7, 15, 24]`. The full table is ready - each row was built in one left-to-right pass, `O(m·n)` total.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [[0, 1, 3, 6], [0, 4, 9, 15], [0, 7, 15, 24]],
              states: { "1,2": "found", "1,3": "found", "2,2": "found", "2,3": "found" },
              caption: "prefix[i][c] = sum of row i up to column c",
            },
          ],
        },
        {
          title: "Cell (0,0): clip the rows",
          body:
            "For `i = 0`, `k = 1` the row loop runs over `0..1`: `-1` clips to 0 and `2` stops before the out-of-range row.\n\nAt most `2k+1` rows will be visited - here just two.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "rows", value: "0..1" }] },
          ],
        },
        {
          title: "Columns: left 0, right 2",
          body:
            "The same clip for `j = 0` gives `left = 0` and `right = 2`. Instead of scanning those columns, each row answers with one subtraction.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "active",
                "0,1": "active",
                "1,0": "active",
                "1,1": "active",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "window rows 0..1, columns 0..1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Row 0 range: 3 − 0",
          body:
            "`prefix[0][2] - prefix[0][0] = 3 - 0 = 3`, which is exactly `1 + 2`.\n\nTwo array reads replace two additions - and the gap grows with `k`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [[0, 1, 3, 6], [0, 4, 9, 15], [0, 7, 15, 24]],
              states: { "0,0": "compare", "0,2": "active" },
              caption: "prefix[0][2] − prefix[0][0]",
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "Row 1 range: 9 − 0 → total 12",
          body:
            "`prefix[1][2] - prefix[1][0] = 9 - 0 = 9` (that is `4 + 5`).\n\nTotal so far: `3 + 9 = 12`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [[0, 1, 3, 6], [0, 4, 9, 15], [0, 7, 15, 24]],
              states: { "1,0": "compare", "1,2": "active" },
            },
            { kind: "calc", left: "9", op: "−", right: "0", result: "9" },
            { kind: "calc", left: "3", op: "+", right: "9", result: "12" },
          ],
        },
        {
          title: "Write answer[0][0] = 12",
          body:
            "The two row ranges are summed and stored: `answer[0][0] = 12` - the same value as the brute force, but with only one subtraction per row.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "answer",
              rows: [[12, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "Center cell (1,1): 45",
          body:
            "At the center, rows `0..2` and columns `0..2` give `left = 0`, `right = 3`. Row ranges: 6, 15, 24.\n\n`6 + 15 = 21`, then `21 + 24 = 45`. Every cell costs `O(k)` row lookups instead of `O(k²)` additions: `O(m·n·k)` overall.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [[0, 1, 3, 6], [0, 4, 9, 15], [0, 7, 15, 24]],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare", "0,3": "active", "1,3": "active", "2,3": "active" },
            },
            { kind: "calc", left: "6", op: "+", right: "15", result: "21" },
            { kind: "calc", left: "21", op: "+", right: "24", result: "45" },
          ],
        },
        {
          title: "Return answer",
          body:
            "Return the completed matrix.\n\nThe prefix table is the reusable part: each row range became two array reads, no matter how wide the window is.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "answer",
              rows: [[12, 21, 16], [27, 45, 33], [24, 39, 28]],
              caption: "every cell filled",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[12,21,16],[27,45,33],[24,39,28]]",
              sub: "O(m · n · k) time",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-2d",
      name: "2D prefix sum",
      tagline: "One accumulated table turns any rectangle into four corner lookups.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = rows, cols",
        "accu = (m+1) x (n+1) zero grid",
        "for i in range(m):",
        "    for j in range(n):",
        "        accu[i+1][j+1] = accu[i+1][j] + accu[i][j+1] - accu[i][j] + mat[i][j]",
        "answer = m x n zero grid",
        "for i in range(m):",
        "    for j in range(n):",
        "        r1, c1 = max(i-k, 0), max(j-k, 0)",
        "        r2, c2 = min(i+k+1, m), min(j+k+1, n)",
        "        answer[i][j] = accu[r2][c2] - accu[r1][c2] - accu[r2][c1] + accu[r1][c1]",
        "return answer",
      ],
      code: `def matrix_block_sum(mat, k):
    m, n = len(mat), len(mat[0])
    accu = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for j in range(n):
            accu[i + 1][j + 1] = accu[i + 1][j] + accu[i][j + 1] - accu[i][j] + mat[i][j]
    answer = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            r1, c1 = max(i - k, 0), max(j - k, 0)
            r2, c2 = min(i + k + 1, m), min(j + k + 1, n)
            answer[i][j] = accu[r2][c2] - accu[r1][c2] - accu[r2][c1] + accu[r1][c1]
    return answer`,
      steps: [
        {
          title: "A sum for every corner",
          body:
            "`accu[i][j]` stores the sum of the rectangle `mat[0..i-1][0..j-1]`. The extra zero row and column act as a buffer, so a rectangle touching an edge needs no special clipping.\n\nWith that table, any rectangle sum becomes four lookups - that is the whole trick.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
            {
              kind: "matrix",
              label: "accu",
              rows: [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
              caption: "row 0 and column 0 stay zero - they are the empty rectangle",
            },
          ],
        },
        {
          title: "Fill accu[1][1]",
          body:
            "`accu[1][1] = accu[1][0] + accu[0][1] - accu[0][0] + mat[0][0]`.\n\nLeft plus above counts the top-left corner twice, so subtract it once, then add the cell itself: `0 + 0 - 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Inclusion-exclusion",
            text: "The same +left +above −corner pattern makes every cell O(1): two known rectangles are merged, their overlap removed, and the new cell added.",
          },
          visual: [
            {
              kind: "matrix",
              label: "accu",
              rows: [[0, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
              states: { "1,1": "found", "1,0": "compare", "0,1": "compare", "0,0": "out" },
            },
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "active" } },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Finish row 1 of accu",
          body:
            "The formula continues along the row: `accu[1][2] = 1 + 0 - 0 + 2 = 3`, then `accu[1][3] = 3 + 0 - 0 + 3 = 6`.\n\nRow 1 of `accu` is just the row prefix of `mat`: `[0, 1, 3, 6]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "accu",
              rows: [[0, 0, 0, 0], [0, 1, 3, 6], [0, 0, 0, 0], [0, 0, 0, 0]],
              states: { "1,1": "visited", "1,2": "found", "1,3": "found" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "The full accu table",
          body:
            "Row by row the table fills to:\n`[[0,0,0,0],[0,1,3,6],[0,5,12,21],[0,12,27,45]]`.\n\nSanity check: `accu[3][3] = 45` equals the sum of all nine cells. Every entry took constant time.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "accu",
              rows: [[0, 0, 0, 0], [0, 1, 3, 6], [0, 5, 12, 21], [0, 12, 27, 45]],
              states: { "3,3": "found" },
              caption: "accu[i][j] = sum of mat above and left of (i, j)",
            },
          ],
        },
        {
          title: "Query (0,0): four corners",
          body:
            "For `i = j = 0`, `k = 1`: `r1 = c1 = 0`, `r2 = c2 = 2`. The rectangle is `accu[2][2]` minus the strip above (`accu[0][2]`) minus the strip left (`accu[2][0]`) plus the corner counted twice (`accu[0][0]`).\n\nValues: `12 − 0 − 0 + 0 = 12`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "accu",
              rows: [[0, 0, 0, 0], [0, 1, 3, 6], [0, 5, 12, 21], [0, 12, 27, 45]],
              states: { "2,2": "active", "0,2": "out", "2,0": "out", "0,0": "compare" },
              caption: "accu[2][2] − accu[0][2] − accu[2][0] + accu[0][0]",
            },
            { kind: "calc", left: "12", op: "−", right: "0", result: "12" },
            { kind: "calc", left: "12", op: "+", right: "0", result: "12" },
            {
              kind: "matrix",
              label: "answer",
              rows: [[12, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "Query (0,2): subtraction matters",
          body:
            "`i = 0, j = 2` gives `r1 = 0, c1 = 1, r2 = 2, c2 = 3`. Now the subtracted corners are non-zero: `21 − 0 − 5 + 0 = 16`.\n\nThe strip left of column 1 (value 5) must go - otherwise it would be counted twice.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "accu",
              rows: [[0, 0, 0, 0], [0, 1, 3, 6], [0, 5, 12, 21], [0, 12, 27, 45]],
              states: { "2,3": "active", "0,3": "out", "2,1": "out", "0,1": "compare" },
            },
            { kind: "calc", left: "21", op: "−", right: "0", result: "21" },
            { kind: "calc", left: "21", op: "−", right: "5", result: "16" },
            {
              kind: "matrix",
              label: "answer",
              rows: [[12, 0, 16], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "visited", "0,2": "found" },
            },
          ],
        },
        {
          title: "Query (1,1): the whole matrix",
          body:
            "`i = j = 1` gives `r1 = c1 = 0`, `r2 = c2 = 3` - the entire matrix. `45 − 0 − 0 + 0 = 45`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "accu",
              rows: [[0, 0, 0, 0], [0, 1, 3, 6], [0, 5, 12, 21], [0, 12, 27, 45]],
              states: { "3,3": "active", "0,3": "out", "3,0": "out", "0,0": "compare" },
            },
            { kind: "calc", left: "45", op: "−", right: "0", result: "45" },
            {
              kind: "matrix",
              label: "answer",
              rows: [[12, 0, 16], [0, 45, 0], [0, 0, 0]],
              states: { "0,0": "visited", "0,2": "visited", "1,1": "found" },
            },
          ],
        },
        {
          title: "Return the answer",
          body:
            "Every query is four lookups no matter how big `k` is: `O(m·n)` to build the table plus `O(m·n)` for the queries.\n\nReturn `[[12,21,16],[27,45,33],[24,39,28]]`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "answer",
              rows: [[12, 21, 16], [27, 45, 33], [24, 39, 28]],
              caption: "every cell filled",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[12,21,16],[27,45,33],[24,39,28]]",
              sub: "O(m · n) time with a 2D prefix table",
            },
          ],
        },
      ],
    },
  ],
};
