import type { Lesson } from "../../lib/types";

export const minimumPathSum: Lesson = {
  question: 64,
  statement:
    "Given an `m × n` grid filled with non-negative numbers, find a path from the top-left corner to the bottom-right corner that minimizes the sum of all numbers along it. Each move goes either one step right or one step down.",
  example: {
    input: "grid = [[1,3,1],[1,5,1],[4,2,1]]",
    output: "7",
    explanation: "The path 1 → 3 → 1 → 1 → 1 has the smallest sum, 7.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "Try every right/down path from the corner and keep the smallest total.",
      time: "O(2^(m+n))",
      space: "O(m+n)",
      pseudocode: [
        "walk(i, j):",
        "    if (i, j) is the bottom-right: return grid[i][j]",
        "    if i is the last row: return grid[i][j] + walk(i, j+1)",
        "    if j is the last column: return grid[i][j] + walk(i+1, j)",
        "    down = walk(i+1, j)",
        "    right = walk(i, j+1)",
        "    return grid[i][j] + min(down, right)",
        "return walk(0, 0)",
      ],
      code: `def min_path_sum(grid):
    m, n = len(grid), len(grid[0])

    def walk(i, j):
        if i == m - 1 and j == n - 1:
            return grid[i][j]
        if i == m - 1:
            return grid[i][j] + walk(i, j + 1)
        if j == n - 1:
            return grid[i][j] + walk(i + 1, j)
        return grid[i][j] + min(walk(i + 1, j), walk(i, j + 1))

    return walk(0, 0)`,
      steps: [
        {
          title: "Only two moves: right or down",
          body:
            "Every path from the top-left to the bottom-right has exactly `m + n - 2` moves: `m - 1` downs and `n - 1` rights. For a 3×3 grid that is 4 moves with 2 downs, so there are C(4,2) = **6 different paths**.\n\nThe brute force explores all of them: `walk(i, j)` recurses into the moves that stay inside the grid.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "0,0": "active", "2,2": "compare" },
              caption: "start (0,0) → end (2,2), only → and ↓ allowed",
            },
            {
              kind: "vars",
              items: [
                { name: "m × n", value: "3 × 3" },
                { name: "paths", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Base case: the corner returns 1",
          body:
            "When `walk` reaches the bottom-right cell there are no moves left, so it returns that cell's own value: `grid[2][2] = 1`.\n\nEvery path ends here, so every branch of the recursion eventually adds this 1.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "2,2": "active" },
              caption: "no moves left at the corner",
            },
            { kind: "vars", items: [{ name: "walk(2, 2)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "At the center: 5 + min(3, 2)",
          body:
            "From the center `(1,1)` the recursion tries both moves. Down: `walk(2,1) = 2 + walk(2,2) = 2 + 1 = 3`. Right: `walk(1,2) = 1 + walk(2,2) = 1 + 1 = 2`.\n\nIt keeps the cheaper branch: `5 + min(3, 2) = 5 + 2 = 7`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "1,1": "active", "2,1": "compare", "1,2": "compare" },
              caption: "down branch (2,1) vs right branch (1,2)",
            },
            { kind: "calc", label: "walk(1, 1)", left: "5", op: "+", right: "min(3, 2)", result: "7" },
          ],
        },
        {
          title: "Top row: 3 + min(7, 3) = 6",
          body:
            "From `(0,1)` the branches are down into the center (`walk(1,1) = 7`, just computed) and right to `(0,2)`, where `walk(0,2) = 1 + walk(1,2) = 1 + 2 = 3`.\n\nSo `walk(0,1) = 3 + min(7, 3) = 6`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "0,1": "active", "1,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "walk(0, 1)", left: "3", op: "+", right: "min(7, 3)", result: "6" },
          ],
        },
        {
          title: "The start merges both branches",
          body:
            "`walk(0,0) = grid[0][0] + min(walk(1,0), walk(0,1))`. The down branch costs `1 + min(7, 7) = 8`; the right branch costs 6, just computed.\n\n`1 + min(8, 6) = 1 + 6 = 7`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "0,0": "active", "1,0": "compare", "0,1": "compare" },
            },
            {
              kind: "calc",
              label: "walk(0, 0)",
              left: "1",
              op: "+",
              right: "min(8, 6)",
              result: "7",
              verdict: "match",
              verdictText: "the minimum total is 7",
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "The cheapest path is `1 → 3 → 1 → 1 → 1`, total 7. The recursion is correct, but it re-solves the same suffix cells once per path that reaches them.\n\nThat is why the cost is exponential - the next approaches keep those results instead of recomputing them.",
          pseudoLine: 8,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Exponential blow-up",
            text: "A 20×20 grid has C(38,19) ≈ 35 billion paths. The corner cell alone is visited once per path.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "found",
              },
              caption: "the winning path",
            },
            { kind: "answer", label: "return", value: "7", sub: "1 → 3 → 1 → 1 → 1" },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized recursion",
      tagline: "Same recursion, but every cell's answer is cached after its first visit.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "walk(i, j):",
        "    if (i, j) is the bottom-right: return grid[i][j]",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    if i is the last row: best = grid[i][j] + walk(i, j+1)",
        "    elif j is the last column: best = grid[i][j] + walk(i+1, j)",
        "    else: best = grid[i][j] + min(walk(i+1, j), walk(i, j+1))",
        "    memo[(i, j)] = best",
        "    return best",
        "return walk(0, 0)",
      ],
      code: `def min_path_sum(grid):
    m, n = len(grid), len(grid[0])
    memo = {}
    def walk(i, j):
        if i == m - 1 and j == n - 1:
            return grid[i][j]
        if (i, j) in memo:
            return memo[(i, j)]
        if i == m - 1:
            best = grid[i][j] + walk(i, j + 1)
        elif j == n - 1:
            best = grid[i][j] + walk(i + 1, j)
        else:
            best = grid[i][j] + min(walk(i + 1, j), walk(i, j + 1))
        memo[(i, j)] = best
        return best
    return walk(0, 0)`,
      steps: [
        {
          title: "Same recursion, plus a cache",
          body:
            "The brute force solves the same cell many times. Add a dictionary `memo`: before computing a cell, look it up; after computing it, store it.\n\n`memo` starts empty - nothing has been paid for yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "0,0": "active" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no cell computed yet" },
          ],
        },
        {
          title: "Center computed once: 7",
          body:
            "The first time `(1,1)` is reached it does the real work: `5 + min(3, 2) = 7`. The result is written into the cache before returning.\n\nFrom now on any branch that needs `(1,1)` gets 7 instantly.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "1,1": "active", "2,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "walk(1, 1)", left: "5", op: "+", right: "min(3, 2)", result: "7" },
            { kind: "hash", label: "memo", entries: [{ key: "(1,1)", value: "7", state: "new" }] },
          ],
        },
        {
          title: "Asked again: cache hit",
          body:
            "A different path also passes through `(1,1)`. This time the lookup `(1, 1) in memo` succeeds and returns 7 without touching the grid below.\n\nOne dictionary check prunes an entire subtree.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "1,1": "found", "2,1": "muted", "1,2": "muted", "2,2": "muted" },
              caption: "the cells below (1,1) are never recomputed",
            },
            { kind: "hash", label: "memo", entries: [{ key: "(1,1)", value: "7", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "calls", value: "2" },
                { name: "computations", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Every cell cached once",
          body:
            "After the full run the cache holds one entry per cell, and the values are exactly the cheapest cost from each cell to the corner - a DP table in disguise.\n\nTime drops from exponential to `O(m · n)`; the price is `O(m · n)` memory.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "memo values",
              rows: [
                [7, 6, 3],
                [8, 7, 2],
                [7, 3, 1],
              ],
              states: { "0,0": "active" },
              caption: "cheapest cost from each cell to the bottom-right corner",
            },
          ],
        },
        {
          title: "Root: 1 + min(8, 6) = 7",
          body:
            "The start combines its two cached children: down is 8, right is 6.\n\n`1 + min(8, 6) = 7`, and every one of the 9 cells was computed only once.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "walk(0, 0)",
              left: "1",
              op: "+",
              right: "min(8, 6)",
              result: "7",
              verdict: "match",
              verdictText: "9 cells, 9 computations",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "2D DP table",
      tagline: "Fill a table where each cell is grid value plus the cheaper of its top and left neighbours.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dp = m × n table of zeros",
        "dp[0][0] = grid[0][0]",
        "for i in 1..m-1: dp[i][0] = dp[i-1][0] + grid[i][0]",
        "for j in 1..n-1: dp[0][j] = dp[0][j-1] + grid[0][j]",
        "for i in 1..m-1:",
        "    for j in 1..n-1:",
        "        top, left = dp[i-1][j], dp[i][j-1]",
        "        dp[i][j] = grid[i][j] + min(top, left)",
        "return dp[m-1][n-1]",
      ],
      code: `def min_path_sum(grid):
    m, n = len(grid), len(grid[0])
    dp = [[0] * n for _ in range(m)]
    dp[0][0] = grid[0][0]
    for i in range(1, m):
        dp[i][0] = dp[i - 1][0] + grid[i][0]
    for j in range(1, n):
        dp[0][j] = dp[0][j - 1] + grid[0][j]
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = grid[i][j] + min(dp[i - 1][j], dp[i][j - 1])
    return dp[m - 1][n - 1]`,
      steps: [
        {
          title: "A table of cheapest costs",
          body:
            "`dp[i][j]` will store the cheapest cost to reach `(i, j)` from the start. Every cell is reached either from above or from the left, so each answer is built from two neighbours.\n\nThe table starts empty - only `dp[0][0]` has nothing to depend on.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active" },
              caption: "dp[i][j] = cheapest cost to reach (i, j)",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Seed: dp[0][0] = 1",
          body: "The start costs exactly its own value: `dp[0][0] = grid[0][0] = 1`. Every other cell grows from this seed.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "Top row: only from the left",
          body:
            "`dp[0][1] = 1 + 3 = 4` and then `dp[0][2] = 4 + 1 = 5`. Along the top edge there is no cell above, so the running sum is the only option.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 4, 5],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,2": "active" },
            },
            { kind: "calc", label: "dp[0][1]", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", label: "dp[0][2]", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Left column: only from above",
          body:
            "`dp[1][0] = 1 + 1 = 2` and `dp[2][0] = 2 + 4 = 6`. Same story down the left edge - only the cell above contributes.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 4, 5],
                [2, "·", "·"],
                [6, "·", "·"],
              ],
              states: { "2,0": "active" },
            },
            { kind: "calc", label: "dp[1][0]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "dp[2][0]", left: "2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "Center: 5 + min(4, 2) = 7",
          body:
            "The first real choice. Top is `dp[0][1] = 4`, left is `dp[1][0] = 2`. Take the cheaper: `min(4, 2) = 2`, then add the cell's own value 5.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 4, 5],
                [2, "·", "·"],
                [6, "·", "·"],
              ],
              states: { "1,1": "active", "0,1": "compare", "1,0": "compare" },
            },
            { kind: "calc", label: "dp[1][1]", left: "5", op: "+", right: "min(4, 2)", result: "7" },
          ],
        },
        {
          title: "dp[1][2] = 1 + min(5, 7) = 6",
          body:
            "Top is `dp[0][2] = 5`, left is `dp[1][1] = 7`. The top neighbour is cheaper, so `1 + 5 = 6`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 4, 5],
                [2, 7, "·"],
                [6, "·", "·"],
              ],
              states: { "1,2": "active", "0,2": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "dp[1][2]", left: "1", op: "+", right: "min(5, 7)", result: "6" },
          ],
        },
        {
          title: "dp[2][1] = 2 + min(7, 6) = 8",
          body:
            "Top is `dp[1][1] = 7`, left is `dp[2][0] = 6`. Here the left neighbour wins: `2 + 6 = 8`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 4, 5],
                [2, 7, 6],
                [6, "·", "·"],
              ],
              states: { "2,1": "active", "1,1": "compare", "2,0": "compare" },
            },
            { kind: "calc", label: "dp[2][1]", left: "2", op: "+", right: "min(7, 6)", result: "8" },
          ],
        },
        {
          title: "Bottom-right: 1 + min(6, 8) = 7",
          body:
            "The last cell sees top = 6 and left = 8, so it takes 6 and adds its own 1. `dp[2][2] = 7` is the answer - the cheapest cost to the corner.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 4, 5],
                [2, 7, 6],
                [6, 8, 7],
              ],
              states: { "2,2": "active", "1,2": "compare", "2,1": "compare" },
            },
            {
              kind: "calc",
              label: "dp[2][2]",
              left: "1",
              op: "+",
              right: "min(6, 8)",
              result: "7",
              verdict: "match",
              verdictText: "bottom-right cell = answer",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row DP",
      tagline: "Keep only one row of the table and overwrite it in place - O(n) memory.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "dp = first row of grid",
        "for j in 1..n-1: dp[j] += dp[j-1]",
        "for i in 1..m-1:",
        "    dp[0] += grid[i][0]",
        "    for j in 1..n-1:",
        "        dp[j] = min(dp[j-1], dp[j]) + grid[i][j]",
        "return dp[-1]",
      ],
      code: `def min_path_sum(grid):
    m, n = len(grid), len(grid[0])
    dp = list(grid[0])
    for j in range(1, n):
        dp[j] += dp[j - 1]
    for i in range(1, m):
        dp[0] += grid[i][0]
        for j in range(1, n):
            dp[j] = min(dp[j - 1], dp[j]) + grid[i][j]
    return dp[-1]`,
      steps: [
        {
          title: "One row is enough",
          body:
            "The 2D table only ever reads the current row and the row above. So keep a single array `dp`: before it is overwritten, `dp[j]` is the value from above, and `dp[j-1]` is the value from the left, already updated.\n\nStart with `dp = grid[0] = [1, 3, 1]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "dp starts as the first row",
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Prefix sums for row 0",
          body:
            "Along the top edge the only way in is from the left: `dp[1] = 3 + 1 = 4`, then `dp[2] = 1 + 4 = 5`.\n\nThe array now holds the same top row as the 2D table.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 4, 5],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "dp[1]", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", label: "dp[2]", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "Row 1: dp[0] = 1 + 1 = 2",
          body:
            "For the first column of each new row there is no left neighbour, so just add the grid value: `dp[0] = dp[0] + grid[1][0] = 1 + 1 = 2`.\n\nThe 1 still shown at `dp[0]` is the top value - it is about to be overwritten by 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "1,0": "active" },
            },
            {
              kind: "array",
              label: "dp (before the write)",
              values: [1, 4, 5],
              states: { 0: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "j = 1: 5 + min(2, 4) = 7",
          body:
            "Now `dp[0] = 2` is the left neighbour and `dp[1] = 4` is still the value from above. Add the grid cell 5: `5 + min(2, 4) = 7`.\n\nWriting 7 over `dp[1]` loses the old 4 - but that top value is no longer needed.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "1,1": "active", "1,0": "compare", "0,1": "compare" },
            },
            {
              kind: "array",
              label: "dp (before the write)",
              values: [2, 4, 5],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "5", op: "+", right: "min(2, 4)", result: "7" },
          ],
        },
        {
          title: "j = 2: 1 + min(7, 5) = 6",
          body:
            "Left is the freshly written `dp[1] = 7`; above is the not-yet-overwritten `dp[2] = 5`. `1 + min(7, 5) = 6`.\n\nThis is exactly `dp[1][2]` from the 2D table - the row is now `[2, 7, 6]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "1,2": "active", "1,1": "compare", "0,2": "compare" },
            },
            {
              kind: "array",
              label: "dp (before the write)",
              values: [2, 7, 5],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "min(7, 5)", result: "6" },
          ],
        },
        {
          title: "Row 2: dp[0] = 2 + 4 = 6",
          body:
            "The last row starts the same way: add the grid value to the accumulated cost above.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "2,0": "active" },
            },
            {
              kind: "array",
              label: "dp (before the write)",
              values: [2, 7, 6],
              states: { 0: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "j = 1: 2 + min(6, 7) = 8",
          body:
            "Left is `dp[0] = 6`, above is the old `dp[1] = 7`. `2 + min(6, 7) = 8`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "2,1": "active", "2,0": "compare", "1,1": "compare" },
            },
            {
              kind: "array",
              label: "dp (before the write)",
              values: [6, 7, 6],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "2", op: "+", right: "min(6, 7)", result: "8" },
          ],
        },
        {
          title: "Last cell: 1 + min(8, 6) = 7",
          body:
            "Left is `dp[1] = 8`, above is `dp[2] = 6`. `1 + min(8, 6) = 7`, and `dp[-1]` is the answer.\n\nThe whole table was reduced to one array of three numbers.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ],
              states: { "2,2": "active", "2,1": "compare", "1,2": "compare" },
            },
            {
              kind: "array",
              label: "dp (before the write)",
              values: [6, 8, 6],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "min(8, 6)",
              result: "7",
              verdict: "match",
              verdictText: "dp[-1] is the answer",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(m·n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
