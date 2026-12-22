import type { Lesson } from "../../lib/types";

export const minimumFallingPathSum: Lesson = {
  question: 931,
  statement:
    "Given an `n × n` matrix, return the minimum sum of a falling path from the top row to the bottom row. From `(i, j)` you may move to `(i+1, j-1)`, `(i+1, j)` or `(i+1, j+1)`, staying inside the matrix.",
  example: {
    input: "matrix = [[2,1,3],[6,5,4],[7,8,9]]",
    output: "13",
    explanation: "The path 1 → 5 → 7 (column 1 all the way down) sums to 13, the smallest possible.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute",
      name: "Brute force recursion",
      tagline: "From every top-row cell, try all three children per row and keep the cheapest path.",
      time: "O(3ⁿ)",
      space: "O(n)",
      pseudocode: [
        "walk(i, j):",
        "    if i == n-1: return matrix[i][j]",
        "    best = walk(i+1, j)",
        "    if j > 0: best = min(best, walk(i+1, j-1))",
        "    if j < n-1: best = min(best, walk(i+1, j+1))",
        "    return matrix[i][j] + best",
        "return min(walk(0, j) for j in 0..n-1)",
      ],
      code: `def min_falling_path_sum(matrix):
    n = len(matrix)

    def walk(i, j):
        if i == n - 1:
            return matrix[i][j]
        best = walk(i + 1, j)
        if j > 0:
            best = min(best, walk(i + 1, j - 1))
        if j < n - 1:
            best = min(best, walk(i + 1, j + 1))
        return matrix[i][j] + best

    return min(walk(0, j) for j in range(n))`,
      steps: [
        {
          title: "Start anywhere in the top row",
          body:
            "A falling path picks one cell per row, and each step shifts the column by at most 1. So from `(i, j)` the recursion tries up to three children: `(i+1, j-1)`, `(i+1, j)`, `(i+1, j+1)`.\n\nEvery top-row cell is a possible start and every path is explored to the bottom - the work grows like `3ⁿ`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "three possible starting cells",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "paths", value: "≈ 3ⁿ" },
              ],
            },
          ],
        },
        {
          title: "Base case: the bottom row returns itself",
          body:
            "When `i` is the last row there is nowhere left to fall, so `walk` returns that cell's own value: `walk(2, 1) = 8`.\n\nEvery path that reaches this cell adds exactly this 8.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "2,1": "active" },
              caption: "no children below the last row",
            },
            { kind: "vars", items: [{ name: "walk(2, 1)", value: "8", state: "found" }] },
          ],
        },
        {
          title: "walk(1, 1) = 5 + min(7, 8, 9)",
          body:
            "From the center of row 1 all three children lie on the bottom row and return 7, 8 and 9.\n\n`5 + min(7, 8, 9) = 5 + 7 = 12` - the cheapest way down from here.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "1,1": "active", "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", label: "walk(1, 1)", left: "5", op: "+", right: "min(7, 8, 9)", result: "12" },
          ],
        },
        {
          title: "walk(1, 0) = 6 + min(7, 8) = 13",
          body:
            "At the left edge there is no `j - 1` child, so only 7 and 8 are available.\n\n`6 + min(7, 8) = 6 + 7 = 13`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "1,0": "active", "2,0": "compare", "2,1": "compare" },
            },
            { kind: "calc", label: "walk(1, 0)", left: "6", op: "+", right: "min(7, 8)", result: "13" },
          ],
        },
        {
          title: "walk(1, 2) = 4 + min(8, 9) = 12",
          body:
            "The mirror image at the right edge: children 8 and 9.\n\n`4 + min(8, 9) = 4 + 8 = 12`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "1,2": "active", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", label: "walk(1, 2)", left: "4", op: "+", right: "min(8, 9)", result: "12" },
          ],
        },
        {
          title: "walk(0, 0) = 2 + min(13, 12)",
          body:
            "Back on the top row: `(0,0)` can go down to `(1,0)` (cost 13) or down-right to `(1,1)` (cost 12).\n\n`2 + min(13, 12) = 2 + 12 = 14`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "walk(0, 0)", left: "2", op: "+", right: "min(13, 12)", result: "14" },
          ],
        },
        {
          title: "walk(0, 1) = 1 + min(13, 12, 12)",
          body:
            "The middle top cell reaches all three row-1 cells: 13, 12 and 12.\n\n`1 + min(13, 12, 12) = 1 + 12 = 13` - the best start so far.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "0,1": "active", "1,0": "compare", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "walk(0, 1)", left: "1", op: "+", right: "min(13, 12, 12)", result: "13" },
          ],
        },
        {
          title: "walk(0, 2) = 3 + min(12, 12) = 15",
          body:
            "The right corner has two children: `(1,1)` and `(1,2)`, both costing 12.\n\n`3 + min(12, 12) = 15`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "0,2": "active", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "walk(0, 2)", left: "3", op: "+", right: "min(12, 12)", result: "15" },
          ],
        },
        {
          title: "Return min(14, 13, 15) = 13",
          body:
            "The best falling path is `1 → 5 → 7`, all in column 1, with total 13.\n\nBut look at the waste: `walk(1, 1)` was computed once for each top cell - three times - and `walk(1, 0)`, `walk(1, 2)` twice each. Dynamic programming computes each cell once.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
              caption: "the winning path",
            },
            {
              kind: "vars",
              items: [
                { name: "walk(0, 0)", value: "14" },
                { name: "walk(0, 1)", value: "13", state: "found" },
                { name: "walk(0, 2)", value: "15" },
              ],
            },
            { kind: "answer", label: "return", value: "13", sub: "1 → 5 → 7" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "2D DP table",
      tagline: "Fill the grid top-down: each cell becomes its value plus the cheapest of the three cells above it.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "dp = copy of matrix",
        "for i in 1..n-1:",
        "    for j in 0..n-1:",
        "        best = dp[i-1][j]",
        "        if j > 0: best = min(best, dp[i-1][j-1])",
        "        if j < n-1: best = min(best, dp[i-1][j+1])",
        "        dp[i][j] = matrix[i][j] + best",
        "return min(dp[n-1])",
      ],
      code: `def min_falling_path_sum(matrix):
    n = len(matrix)
    dp = [row[:] for row in matrix]
    for i in range(1, n):
        for j in range(n):
            best = dp[i - 1][j]
            if j > 0:
                best = min(best, dp[i - 1][j - 1])
            if j < n - 1:
                best = min(best, dp[i - 1][j + 1])
            dp[i][j] = matrix[i][j] + best
    return min(dp[-1])`,
      steps: [
        {
          title: "Cheapest cost to every cell",
          body:
            "`dp[i][j]` = the cheapest falling-path sum from the top row down to `(i, j)`. Row 0 needs no work - a path ending there is just the cell - so start from a copy of the matrix.\n\nFill the rest top to bottom: each cell is its own value plus the cheapest of the up-to-three cells above it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "dp starts as a copy of matrix",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "dp[1][0] = 6 + min(2, 1) = 7",
          body:
            "For `(1,0)` the parents are `(0,0) = 2` and `(0,1) = 1` - there is no column to the left.\n\n`6 + min(2, 1) = 6 + 1 = 7`: the best path into this cell came from the top-middle.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 1, 3],
                [7, 5, 4],
                [7, 8, 9],
              ],
              states: { "1,0": "active", "0,0": "compare", "0,1": "compare" },
            },
            { kind: "calc", label: "dp[1][0]", left: "6", op: "+", right: "min(2, 1)", result: "7" },
          ],
        },
        {
          title: "dp[1][1] = 5 + min(2, 1, 3) = 6",
          body:
            "The center has all three parents: 2, 1 and 3. The minimum is 1.\n\n`5 + 1 = 6`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 1, 3],
                [7, 6, 4],
                [7, 8, 9],
              ],
              states: { "1,1": "active", "0,0": "compare", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "dp[1][1]", left: "5", op: "+", right: "min(2, 1, 3)", result: "6" },
          ],
        },
        {
          title: "dp[1][2] = 4 + min(1, 3) = 5",
          body:
            "The right edge has two parents: 1 and 3.\n\n`4 + min(1, 3) = 4 + 1 = 5`. Row 1 is done: `[7, 6, 5]` - the cheapest cost to reach each cell of that row.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 1, 3],
                [7, 6, 5],
                [7, 8, 9],
              ],
              states: { "1,2": "active", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "dp[1][2]", left: "4", op: "+", right: "min(1, 3)", result: "5" },
          ],
        },
        {
          title: "dp[2][0] = 7 + min(7, 6) = 13",
          body:
            "Row 2 reads row 1. For `(2,0)` the parents are 7 and 6.\n\n`7 + min(7, 6) = 7 + 6 = 13`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 1, 3],
                [7, 6, 5],
                [13, 8, 9],
              ],
              states: { "2,0": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "dp[2][0]", left: "7", op: "+", right: "min(7, 6)", result: "13" },
          ],
        },
        {
          title: "dp[2][1] = 8 + min(7, 6, 5) = 13",
          body:
            "All three parents exist here: 7, 6 and 5. The minimum is 5.\n\n`8 + 5 = 13`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 1, 3],
                [7, 6, 5],
                [13, 13, 9],
              ],
              states: { "2,1": "active", "1,0": "compare", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "dp[2][1]", left: "8", op: "+", right: "min(7, 6, 5)", result: "13" },
          ],
        },
        {
          title: "dp[2][2] = 9 + min(6, 5) = 14",
          body:
            "The right edge of the last row: parents 6 and 5.\n\n`9 + min(6, 5) = 9 + 5 = 14`. The last row is `[13, 13, 14]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 1, 3],
                [7, 6, 5],
                [13, 13, 14],
              ],
              states: { "2,2": "active", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "dp[2][2]", left: "9", op: "+", right: "min(6, 5)", result: "14" },
          ],
        },
        {
          title: "Return min(13, 13, 14) = 13",
          body:
            "A falling path may end at any column, so the answer is the smallest entry of the last row.\n\nEvery cell was computed exactly once: `O(n²)` time instead of exponential.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [2, 1, 3],
                [7, 6, 5],
                [13, 13, 14],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found", "2,0": "visited", "2,2": "visited" },
              caption: "the answer is the cheapest cell of the last row",
            },
            { kind: "answer", label: "return", value: "13", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row DP",
      tagline: "Keep only the previous row and build the next one - the same DP in O(n) memory.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = matrix[0]           # cost of a path ending in each column",
        "for i in 1..n-1:",
        "    nxt = [0] * n",
        "    for j in 0..n-1:",
        "        best = dp[j]",
        "        if j > 0: best = min(best, dp[j-1])",
        "        if j < n-1: best = min(best, dp[j+1])",
        "        nxt[j] = matrix[i][j] + best",
        "    dp = nxt",
        "return min(dp)",
      ],
      code: `def min_falling_path_sum(matrix):
    n = len(matrix)
    dp = matrix[0][:]
    for i in range(1, n):
        nxt = [0] * n
        for j in range(n):
            best = dp[j]
            if j > 0:
                best = min(best, dp[j - 1])
            if j < n - 1:
                best = min(best, dp[j + 1])
            nxt[j] = matrix[i][j] + best
        dp = nxt
    return min(dp)`,
      steps: [
        {
          title: "Only the previous row matters",
          body:
            "When filling row `i`, the DP reads row `i - 1` only. So keep one array `dp` for the row above and build `nxt` for the current row: `O(n)` memory instead of `O(n²)`.\n\n`dp` starts as `matrix[0] = [2, 1, 3]` - the cost of a path ending in each column of row 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0 seeds dp",
            },
            { kind: "array", label: "dp (row above)", values: [2, 1, 3] },
          ],
        },
        {
          title: "i = 1, j = 0: 6 + min(2, 1) = 7",
          body:
            "For each column take the cheapest of `dp[j-1]`, `dp[j]`, `dp[j+1]`, then add the matrix value.\n\nAt the left edge only 2 and 1 exist: `6 + min(2, 1) = 7`, written into `nxt[0]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "1,0": "active", "0,0": "compare", "0,1": "compare" },
            },
            {
              kind: "array",
              label: "dp (row above)",
              values: [2, 1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "6", op: "+", right: "min(2, 1)", result: "7" },
            { kind: "vars", items: [{ name: "nxt[0]", value: "7", state: "new" }] },
          ],
        },
        {
          title: "j = 1: 5 + min(2, 1, 3) = 6",
          body:
            "In the middle all three neighbours exist: `min(2, 1, 3) = 1`.\n\n`nxt[1] = 5 + 1 = 6`. Because `nxt` is a fresh array, `dp[1]` still holds 1 - there is no risk of reading a half-updated row.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "1,1": "active", "0,0": "compare", "0,1": "compare", "0,2": "compare" },
            },
            {
              kind: "array",
              label: "dp (row above)",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "5", op: "+", right: "min(2, 1, 3)", result: "6" },
            { kind: "vars", items: [{ name: "nxt[1]", value: "6", state: "new" }] },
          ],
        },
        {
          title: "j = 2: 4 + min(1, 3) = 5 → swap",
          body:
            "At the right edge: `4 + min(1, 3) = 4 + 1 = 5`.\n\n`nxt = [7, 6, 5]` is complete, so `dp = nxt` replaces the old row - `[2, 1, 3]` is never needed again.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "1,2": "active", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", left: "4", op: "+", right: "min(1, 3)", result: "5" },
            { kind: "array", label: "dp (new row 1)", values: [7, 6, 5], states: { 0: "visited", 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "i = 2, j = 0: 7 + min(7, 6) = 13",
          body: "The last row reads the new `dp = [7, 6, 5]`. At the left edge: `7 + min(7, 6) = 13`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "2,0": "active", "1,0": "compare", "1,1": "compare" },
            },
            {
              kind: "array",
              label: "dp (row above)",
              values: [7, 6, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "7", op: "+", right: "min(7, 6)", result: "13" },
            { kind: "vars", items: [{ name: "nxt[0]", value: "13", state: "new" }] },
          ],
        },
        {
          title: "j = 1: 8 + min(7, 6, 5) = 13",
          body: "All three neighbours: `min(7, 6, 5) = 5`, so `8 + 5 = 13`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "2,1": "active", "1,0": "compare", "1,1": "compare", "1,2": "compare" },
            },
            {
              kind: "array",
              label: "dp (row above)",
              values: [7, 6, 5],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "8", op: "+", right: "min(7, 6, 5)", result: "13" },
            { kind: "vars", items: [{ name: "nxt[1]", value: "13", state: "new" }] },
          ],
        },
        {
          title: "j = 2: 9 + min(6, 5) = 14",
          body: "Right edge: `9 + min(6, 5) = 9 + 5 = 14`. The new row is `[13, 13, 14]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [2, 1, 3],
                [6, 5, 4],
                [7, 8, 9],
              ],
              states: { "2,2": "active", "1,1": "compare", "1,2": "compare" },
            },
            {
              kind: "array",
              label: "dp (row above)",
              values: [7, 6, 5],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "9", op: "+", right: "min(6, 5)", result: "14" },
            { kind: "vars", items: [{ name: "nxt[2]", value: "14", state: "new" }] },
          ],
        },
        {
          title: "Return min(13, 13, 14) = 13",
          body:
            "Same answer as the full table, but only one row of numbers is kept around: `O(n²)` time, `O(n)` space.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [13, 13, 14],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "13", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
