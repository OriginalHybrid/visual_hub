import type { Lesson } from "../../lib/types";

export const maximalSquare: Lesson = {
  question: 221,
  statement:
    "Given an `m × n` binary `matrix` filled with `'0'`s and `'1'`s, find the largest square containing only `'1'`s and return its area.",
  example: {
    input:
      'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
    output: "4",
    explanation: "The largest all-1 square is 2×2 (rows 1-2, columns 2-3), so its area is 2 · 2 = 4.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "grow-from-corner",
      name: "Brute force",
      tagline: "Anchor a square at every 1 and grow it one ring at a time while the new border stays all ones.",
      time: "O(m·n·min(m,n)²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for each corner (i, j):",
        "    if matrix[i][j] != '1': skip",
        "    k = 1",
        "    while the square fits inside the matrix:",
        "        check the new bottom row and right column",
        "        if any cell is '0': stop growing",
        "        k += 1",
        "    best = max(best, k)",
        "return best * best",
      ],
      code: `def maximal_square(matrix):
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
    return best * best`,
      steps: [
        {
          title: "Every square has a top-left corner",
          body:
            "A square is fully described by its top-left corner `(i, j)` and its side `k`. The brute-force plan: try every corner, grow the square while it stays all `1`s, and keep the largest `k` seen.\n\nThe matrix is 4×5, so there are 20 corners - each one may or may not grow.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "0,0": "active" },
              caption: "starting at corner (0, 0)",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "corners left", value: "20" },
              ],
            },
          ],
        },
        {
          title: "(0,0): check the 2×2 border",
          body:
            "Corner `(0,0)` holds a `1`, so `k = 1` already works. The next candidate is 2×2: it needs the new bottom row `row 1, cols 0-1` = `1, 0` and the new right column `col 1, rows 0-0` = `0`.\n\nBoth are read straight from the matrix - nothing is decided yet.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "0,0": "found", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "new bottom row", value: "1 0" },
                { name: "new right column", value: "0" },
              ],
            },
          ],
        },
        {
          title: "A 0 on the border → stop at k = 1",
          body:
            "`row_ok` is False because `matrix[1][1] = 0`. The square cannot reach 2×2, so the loop breaks and `best` becomes 1.\n\nThen the scan simply moves to the next corner.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "0,0": "found", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,0): row is all 1s, column is not",
          body:
            "Corner `(1,0)` is another `1`. For 2×2 the bottom row is `row 2, cols 0-1` = `1, 1` - all ones. But the right column is `col 1, rows 1-1` = `0`.\n\nOne check passes, one fails: `row_ok and col_ok` is False.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,0": "found", "2,0": "compare", "2,1": "compare", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_ok", value: "True" },
                { name: "col_ok", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(1,2): the first real growth",
          body:
            "At `(1,2)` the 2×2 border is `row 2, cols 2-3` = `1, 1` and `col 3, rows 1-1` = `1`. Every new cell is a `1`, so the square grows: `k = 2`.\n\nThat is the largest square seen so far, so `best` also becomes 2.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,2": "found", "1,3": "compare", "2,2": "compare", "2,3": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2", state: "new" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,2): try 3×3 → row 3 says no",
          body:
            "Now `k = 2`, so the next check needs `row 3, cols 2-4` = `0, 1, 0` and `col 4, rows 1-2` = `1, 1`. The new bottom row contains a `0`, so growth stops at 2.\n\n`best` stays 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,2": "found", "1,4": "compare", "2,4": "compare", "3,2": "out", "3,3": "compare", "3,4": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(2,2): a 1 can still be tiny",
          body:
            "Corner `(2,2)` is a `1`, so `k` starts at 1 again. Its 2×2 candidate needs `row 3, cols 2-3` = `0, 1` - a `0` appears immediately, so the square never grows.\n\nEvery corner repeats this same tiny check.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "2,2": "found", "3,2": "out", "3,3": "compare" },
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "2" }],
            },
          ],
        },
        {
          title: "best = 2 → area 4",
          body:
            "Every corner was tried and none grew past `k = 2`. The largest square is 2×2, so the answer is `2 · 2 = 4`.\n\nBrute force is correct but re-checks the same cells over and over - the DP approaches remember what earlier cells already proved.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,2": "found", "1,3": "found", "2,2": "found", "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "largest side 2 · area 2² = 4" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "dp[i][j] = side of the biggest square ending at (i, j) = 1 + the min of its three neighbors.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "dp = grid of zeros · best = 0",
        "for i in rows:",
        "    for j in cols:",
        "        if matrix[i][j] == '1':",
        "            if i == 0 or j == 0:",
        "                dp[i][j] = 1",
        "            else:",
        "                dp[i][j] = 1 + min(left, up, diagonal)",
        "            best = max(best, dp[i][j])",
        "return best * best",
      ],
      code: `def maximal_square(matrix):
    m, n = len(matrix), len(matrix[0])
    dp = [[0] * n for _ in range(m)]
    best = 0
    for i in range(m):
        for j in range(n):
            if matrix[i][j] == '1':
                if i == 0 or j == 0:
                    dp[i][j] = 1
                else:
                    dp[i][j] = 1 + min(dp[i][j - 1], dp[i - 1][j], dp[i - 1][j - 1])
                best = max(best, dp[i][j])
    return best * best`,
      steps: [
        {
          title: "dp[i][j] = biggest square ending here",
          body:
            "Define `dp[i][j]` as the side of the largest all-`1` square whose **bottom-right corner** is `(i, j)`. Each cell is visited once, and the answer is the largest table entry, squared.\n\nStart from an all-zero table with `best = 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
            },
            {
              kind: "matrix",
              label: "dp (side lengths)",
              rows: [
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
              ],
              caption: "nothing written yet",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Border cells can only be 1×1",
          body:
            "A cell in row 0 has nothing above it; a cell in column 0 has nothing to its left. So the largest square ending there is just the cell itself: `dp[0][j] = matrix[0][j]` and `dp[i][0] = matrix[i][0]`.\n\nRow 0 becomes `1 0 1 0 0` and column 0 becomes `1 1 1 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found", "0,4": "found", "1,0": "found", "2,0": "found", "3,0": "found" },
            },
            {
              kind: "matrix",
              label: "dp (side lengths)",
              rows: [
                [1, 0, 1, 0, 0],
                [1, "·", "·", "·", "·"],
                [1, "·", "·", "·", "·"],
                [1, "·", "·", "·", "·"],
              ],
            },
          ],
        },
        {
          title: "(1,2): three neighbors, take the min",
          body:
            "The cell is a `1`, so a square can extend whatever all three neighbors agree on: `left = dp[1][1] = 0`, `up = dp[0][2] = 1`, `diag = dp[0][1] = 0`.\n\n`min(0, 1, 0) = 0`, so the side is `0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,2": "active", "1,1": "compare", "0,2": "compare", "0,1": "compare" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 1, 0, 0],
                [1, 0, "·", "·", "·"],
                [1, "·", "·", "·", "·"],
                [1, "·", "·", "·", "·"],
              ],
              states: { "1,2": "active", "1,1": "compare", "0,2": "compare", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "up", value: "1" },
                { name: "diag", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "side at (1,2)",
              left: "min(0, 1, 0)",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "smallest neighbor 0 → side 1",
            },
          ],
        },
        {
          title: "(1,3): min(1, 0, 1) = 0 → 1",
          body:
            "Left = `dp[1][2] = 1`, up = `dp[0][3] = 0`, diagonal = `dp[0][2] = 1`. The up neighbor is 0 - the cell above cannot support a 2×2, so neither can this one.\n\n`1 + min(1, 0, 1) = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,3": "active", "1,2": "compare", "0,3": "compare", "0,2": "compare" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 1, 0, 0],
                [1, 0, 1, "·", "·"],
                [1, "·", "·", "·", "·"],
                [1, "·", "·", "·", "·"],
              ],
              states: { "1,3": "active", "1,2": "compare", "0,3": "compare", "0,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "up", value: "0" },
                { name: "diag", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "side at (1,3)",
              left: "min(1, 0, 1)",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "up = 0 caps the side",
            },
          ],
        },
        {
          title: "(2,3): all three say 1 → side 2",
          body:
            "Now every neighbor supports a square: `left = dp[2][2] = 1`, `up = dp[1][3] = 1`, `diag = dp[1][2] = 1`.\n\n`1 + min(1, 1, 1) = 2` - the first square of side 2, so `best` jumps to 2. The 2×2 block sits at rows 1-2, columns 2-3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "2,3": "active", "2,2": "compare", "1,3": "compare", "1,2": "compare" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 1, 0, 0],
                [1, 0, 1, 1, 1],
                [1, 1, 1, "·", "·"],
                [1, "·", "·", "·", "·"],
              ],
              states: { "2,3": "active", "2,2": "compare", "1,3": "compare", "1,2": "compare" },
            },
            {
              kind: "calc",
              label: "side at (2,3)",
              left: "min(1, 1, 1)",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "all neighbors agree → side 2",
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "2", state: "new" }],
            },
          ],
        },
        {
          title: "(2,4): a big left neighbor is not enough",
          body:
            "`left = dp[2][3] = 2`, but `up = dp[1][4] = 1` and `diag = dp[1][3] = 1`. The min is 1, so `dp[2][4] = 2` - the left value 2 gets capped by the weaker neighbors.\n\nThe min is exactly the largest square that fits around the corner.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "2,4": "active", "2,3": "compare", "1,4": "compare", "1,3": "compare" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 1, 0, 0],
                [1, 0, 1, 1, 1],
                [1, 1, 1, 2, "·"],
                [1, "·", "·", "·", "·"],
              ],
              states: { "2,4": "active", "2,3": "compare", "1,4": "compare", "1,3": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "up", value: "1" },
                { name: "diag", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "side at (2,4)",
              left: "min(2, 1, 1)",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "left = 2 is capped by min = 1",
            },
          ],
        },
        {
          title: "(3,3): a 0 neighbor keeps it at 1",
          body:
            "`left = dp[3][2] = 0`, `up = dp[2][3] = 2`, `diag = dp[2][2] = 1`. Even though up is 2, the `0` on the left means no bigger square can end here: `1 + min(0, 2, 1) = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "3,3": "active", "3,2": "compare", "2,3": "compare", "2,2": "compare" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 1, 0, 0],
                [1, 0, 1, 1, 1],
                [1, 1, 1, 2, 2],
                [1, 0, 0, "·", "·"],
              ],
              states: { "3,3": "active", "3,2": "compare", "2,3": "compare", "2,2": "compare" },
            },
            {
              kind: "calc",
              label: "side at (3,3)",
              left: "min(0, 2, 1)",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "left = 0 wins the min",
            },
          ],
        },
        {
          title: "(3,4): matrix cell is 0 → dp stays 0",
          body:
            "A `0` cannot be the corner of an all-`1` square, so the code skips the min entirely and leaves `dp[3][4] = 0`.\n\nThe table is now complete.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "3,4": "out" },
            },
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [1, 0, 1, 0, 0],
                [1, 0, 1, 1, 1],
                [1, 1, 1, 2, 2],
                [1, 0, 0, 1, 0],
              ],
              states: { "3,4": "out" },
            },
          ],
        },
        {
          title: "best = 2 → return 2² = 4",
          body:
            "The whole table is filled and the largest entry is 2, at `dp[2][3]` and `dp[2][4]`. Area = `2 · 2 = 4`.\n\nEach cell did O(1) work, so the whole scan is O(m·n) - at the price of an O(m·n) table.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [1, 0, 1, 0, 0],
                [1, 0, 1, 1, 1],
                [1, 1, 1, 2, 2],
                [1, 0, 0, 1, 0],
              ],
              states: { "2,3": "found", "2,4": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Rolling row DP",
      tagline: "The recurrence only reads the current row and the row above - keep those two rows and drop the table.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "prev = zeros · best = 0",
        "for i in rows:",
        "    cur = zeros",
        "    for j in cols:",
        "        if matrix[i][j] == '1':",
        "            cur[j] = 1 if border else 1 + min(left, up, up-left)",
        "            best = max(best, cur[j])",
        "    prev = cur",
        "return best * best",
      ],
      code: `def maximal_square(matrix):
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
    return best * best`,
      steps: [
        {
          title: "Keep only the row above",
          body:
            "`dp[i][j]` only ever reads from the current row (left) and the previous row (up and diagonal). So the full table is unnecessary: keep `prev` = the finished row, build `cur` = the current row, then promote `prev = cur`.\n\n`prev` starts as a row of zeros - there is no row −1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
            },
            { kind: "array", label: "prev (row above)", values: [0, 0, 0, 0, 0] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Row 0 fills cur, then cur becomes prev",
          body:
            "For `i = 0` every cell is a border, so `cur[j] = 1` wherever the matrix has a `1`: `cur = 1 0 1 0 0`. At the end of the row `prev = cur` - the working row is promoted and `cur` will be rebuilt next row.\n\nOnly one row is ever kept.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix · row 0",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited" },
            },
            { kind: "array", label: "cur (row 0)", values: [1, 0, 1, 0, 0], states: { 0: "found", 2: "found" } },
            { kind: "array", label: "prev = cur", values: [1, 0, 1, 0, 0], states: { 0: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Row 1, j = 0: border again",
          body:
            "Column 0 is always a border, so `cur[0] = 1` because `matrix[1][0] = 1`. `prev[0]` also holds 1 from row 0, but the border rule never looks at it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,0": "active" },
            },
            { kind: "array", label: "prev (row 0)", values: [1, 0, 1, 0, 0], states: { 0: "visited" } },
            {
              kind: "array",
              label: "cur (row 1)",
              values: [1, "·", "·", "·", "·"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Row 1, j = 2: min(0, 1, 0) + 1",
          body:
            "Now all three neighbors exist: `left = cur[1] = 0`, `up = prev[2] = 1`, `up-left = prev[1] = 0`. `min(0, 1, 0) = 0`, so `cur[2] = 1`.\n\nExactly the value the full table produced - same recurrence, fewer cells kept.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,2": "active", "1,1": "compare", "0,2": "compare", "0,1": "compare" },
            },
            {
              kind: "array",
              label: "prev (row 0)",
              values: [1, 0, 1, 0, 0],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "up", index: 2 },
                { name: "diag", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "cur (row 1)",
              values: [1, 0, "·", "·", "·"],
              states: { 1: "compare" },
              pointers: [{ name: "left", index: 1 }],
            },
            {
              kind: "calc",
              left: "min(0, 1, 0)",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "up and left disagree → side 1",
            },
          ],
        },
        {
          title: "Row 1, j = 3: min(1, 0, 1) + 1 = 1",
          body:
            "`left = cur[2] = 1`, `up = prev[3] = 0`, `up-left = prev[2] = 1`. The up neighbor is 0, so the side stays 1 - the same cap we saw in the full table at `(1,3)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "1,3": "active", "1,2": "compare", "0,3": "compare", "0,2": "compare" },
            },
            {
              kind: "array",
              label: "prev (row 0)",
              values: [1, 0, 1, 0, 0],
              states: { 2: "compare", 3: "compare" },
              pointers: [
                { name: "up", index: 3 },
                { name: "diag", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "cur (row 1)",
              values: [1, 0, 1, "·", "·"],
              states: { 2: "compare" },
              pointers: [{ name: "left", index: 2 }],
            },
            {
              kind: "calc",
              left: "min(1, 0, 1)",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "up = 0 caps it",
            },
          ],
        },
        {
          title: "Row 2, j = 3: min(1, 1, 1) + 1 = 2",
          body:
            "Row 1 finished as `1 0 1 1 1`, so `prev` is now that row. At `(2,3)`: `left = cur[2] = 1`, `up = prev[3] = 1`, `up-left = prev[2] = 1`.\n\n`min = 1`, so `cur[3] = 2` and `best` becomes 2.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "2,3": "active", "2,2": "compare", "1,3": "compare", "1,2": "compare" },
            },
            {
              kind: "array",
              label: "prev (row 1)",
              values: [1, 0, 1, 1, 1],
              states: { 2: "compare", 3: "compare" },
              pointers: [
                { name: "up", index: 3 },
                { name: "diag", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "cur (row 2)",
              values: [1, 1, 1, "·", "·"],
              states: { 2: "compare" },
              pointers: [{ name: "left", index: 2 }],
            },
            {
              kind: "calc",
              left: "min(1, 1, 1)",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "side 2 → best = 2",
            },
          ],
        },
        {
          title: "Row 2, j = 4: left 2 is capped to 2",
          body:
            "`left = cur[3] = 2`, `up = prev[4] = 1`, `up-left = prev[3] = 1` → `1 + 1 = 2`. The weakest neighbor still limits the square, exactly as in the full table.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "2,4": "active", "2,3": "compare", "1,4": "compare", "1,3": "compare" },
            },
            {
              kind: "array",
              label: "prev (row 1)",
              values: [1, 0, 1, 1, 1],
              states: { 3: "compare", 4: "compare" },
              pointers: [
                { name: "up", index: 4 },
                { name: "diag", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "cur (row 2)",
              values: [1, 1, 1, 2, "·"],
              states: { 3: "compare" },
              pointers: [{ name: "left", index: 3 }],
            },
            {
              kind: "calc",
              left: "min(2, 1, 1)",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "left = 2 does not help",
            },
          ],
        },
        {
          title: "Row 3, j = 3: min(0, 2, 1) + 1 = 1",
          body:
            "`prev` is now row 2 = `1 1 1 2 2`. At `(3,3)`: `left = cur[2] = 0` (the matrix has a `0` there), `up = prev[3] = 2`, `up-left = prev[2] = 1`.\n\nThe `0` wins the min: `cur[3] = 1`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                ["1", "0", "1", "0", "0"],
                ["1", "0", "1", "1", "1"],
                ["1", "1", "1", "1", "1"],
                ["1", "0", "0", "1", "0"],
              ],
              states: { "3,3": "active", "3,2": "compare", "2,3": "compare", "2,2": "compare" },
            },
            {
              kind: "array",
              label: "prev (row 2)",
              values: [1, 1, 1, 2, 2],
              states: { 2: "compare", 3: "compare" },
              pointers: [
                { name: "up", index: 3 },
                { name: "diag", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "cur (row 3)",
              values: [1, 0, 0, "·", "·"],
              states: { 2: "compare" },
              pointers: [{ name: "left", index: 2 }],
            },
            {
              kind: "calc",
              left: "min(0, 2, 1)",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "left = 0 wins",
            },
          ],
        },
        {
          title: "best = 2 → return 4",
          body:
            "All rows are processed and `best` never exceeded 2. Two rows of `n` cells replace the whole table: O(m·n) time, O(n) space.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "prev (final row)",
              values: [1, 0, 0, 1, 0],
              states: { 3: "visited" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(m·n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
