import type { Lesson } from "../../lib/types";

const GRID = [
  [-1, -2, -3],
  [-2, -3, -3],
  [-3, -3, -3],
];

export const maxNonNegativeProductInMatrix: Lesson = {
  question: 1594,
  statement:
    "You are given an `m × n` matrix `grid`. Starting at the top-left corner `(0, 0)` and moving only right or down, find the path to the bottom-right corner `(m − 1, n − 1)` whose product of visited cells is the maximum non-negative product. Return it modulo `10⁹ + 7`, or `-1` when the best product is still negative.",
  example: {
    input: "grid = [[-1,-2,-3],[-2,-3,-3],[-3,-3,-3]]",
    output: "-1",
    explanation:
      "Every path takes one cell from each anti-diagonal, so every product is (-1)(-2)(-3)(-3)(-3) = -54. The best product is negative, hence -1.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "dfs-all-paths",
      name: "DFS over every path",
      tagline: "Walk every right/down path to the end and keep the best product.",
      time: "O(2^(m+n))",
      space: "O(m + n)",
      pseudocode: [
        "best = -inf",
        "dfs(r, c, prod):",
        "    if (r, c) is the bottom-right cell:",
        "        best = max(best, prod)",
        "        return",
        "    if r + 1 < m: dfs(r + 1, c, prod * grid[r + 1][c])",
        "    if c + 1 < n: dfs(r, c + 1, prod * grid[r][c + 1])",
        "dfs(0, 0, grid[0][0])",
        "return best % MOD if best >= 0 else -1",
      ],
      code: `def max_product_path(grid):
    m, n = len(grid), len(grid[0])
    best = float("-inf")

    def dfs(r, c, prod):
        nonlocal best
        if r == m - 1 and c == n - 1:
            best = max(best, prod)
            return
        if r + 1 < m:
            dfs(r + 1, c, prod * grid[r + 1][c])
        if c + 1 < n:
            dfs(r, c + 1, prod * grid[r][c + 1])

    dfs(0, 0, grid[0][0])
    return best % (10**9 + 7) if best >= 0 else -1`,
      steps: [
        {
          title: "Walk every path from (0, 0)",
          body:
            "A path is just a sequence of right/down moves. In a 3 × 3 grid every path has 4 moves - 2 downs and 2 rights - so there are C(4, 2) = **6 paths**.\n\nThe DFS carries the running `prod` and records the best product at every leaf. It starts on the top-left cell with `prod = grid[0][0] = -1` and `best = -∞`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "the walk starts here",
            },
            {
              kind: "vars",
              items: [
                { name: "prod", value: "-1" },
                { name: "best", value: "-∞" },
                { name: "paths", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Right to (0, 1): -1 × -2",
          body:
            "Take the first right move. The product absorbs the new cell: `prod = (-1) × (-2) = 2`.\n\nA negative times a negative is positive - the running product just changed sign.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "calc", label: "prod", left: "(-1)", op: "×", right: "(-2)", result: "2" },
          ],
        },
        {
          title: "Right to (0, 2): 2 × -3",
          body:
            "Again right: `prod = 2 × (-3) = -6`. The top row is exhausted - from here the only move left is down.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active" },
            },
            { kind: "calc", label: "prod", left: "2", op: "×", right: "(-3)", result: "-6" },
          ],
        },
        {
          title: "Down to (1, 2): -6 × -3",
          body:
            "Down one row: `prod = (-6) × (-3) = 18`. Two negatives cancel once more, so the running product is positive again.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,2": "active" },
            },
            { kind: "calc", label: "prod", left: "(-6)", op: "×", right: "(-3)", result: "18" },
          ],
        },
        {
          title: "Down to (2, 2): 18 × -3",
          body:
            "The last move reaches the bottom-right corner: `prod = 18 × (-3) = -54`.\n\nThis is a leaf - there is nowhere else to go, so the path is complete.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "active",
              },
            },
            { kind: "calc", label: "prod", left: "18", op: "×", right: "(-3)", result: "-54" },
          ],
        },
        {
          title: "Leaf: best = -54",
          body:
            "At a leaf the DFS updates the answer: `best = max(-∞, -54) = -54`, then returns so the caller can try its other branch.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "prod", value: "-54" },
                { name: "best", value: "-54", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The other five paths",
          body:
            "Backtracking explores the rest. The down-first path `(0,0) → (1,0) → (2,0) → (2,1) → (2,2)` multiplies step by step: `2, -6, 18, -54`.\n\nIn this grid each path picks one cell from every anti-diagonal and all cells on an anti-diagonal are equal, so **all 6 products are -54** - no branch beats the first one.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "1,0": "compare",
                "2,0": "compare",
                "2,1": "compare",
                "2,2": "found",
              },
              caption: "down-first path: -1 → 2 → -6 → 18 → -54",
            },
            {
              kind: "vars",
              items: [
                { name: "paths explored", value: "6 / 6" },
                { name: "best", value: "-54" },
              ],
            },
          ],
        },
        {
          title: "Return -1",
          body:
            "`best = -54` is negative, so no path has a non-negative product: return `-1`.\n\nThe modulo is only applied once the product is non-negative - a negative answer is never wrapped around.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "-1", sub: "best = -54 < 0" }],
        },
      ],
    },
    {
      id: "min-max-dp",
      name: "Min/max DP table",
      tagline: "Store the largest and smallest product reaching each cell - a negative flips which one wins.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "maxp[0][0] = minp[0][0] = grid[0][0]",
        "for r in range(m):",
        "    for c in range(n):",
        "        if (r, c) == (0, 0): continue",
        "        hi = max of maxp over existing neighbours (up, left)",
        "        lo = min of minp over existing neighbours (up, left)",
        "        x = grid[r][c]",
        "        maxp[r][c] = max(hi * x, lo * x)",
        "        minp[r][c] = min(hi * x, lo * x)",
        "return maxp[m-1][n-1] % MOD if maxp[m-1][n-1] >= 0 else -1",
      ],
      code: `def max_product_path(grid):
    m, n = len(grid), len(grid[0])
    maxp = [[0] * n for _ in range(m)]
    minp = [[0] * n for _ in range(m)]
    maxp[0][0] = minp[0][0] = grid[0][0]
    for r in range(m):
        for c in range(n):
            if r == 0 and c == 0:
                continue
            hi = [maxp[i][j] for i, j in ((r - 1, c), (r, c - 1)) if i >= 0 and j >= 0]
            lo = [minp[i][j] for i, j in ((r - 1, c), (r, c - 1)) if i >= 0 and j >= 0]
            x = grid[r][c]
            maxp[r][c] = max(v * x for v in hi + lo)
            minp[r][c] = min(v * x for v in hi + lo)
    best = maxp[m - 1][n - 1]
    return best % (10**9 + 7) if best >= 0 else -1`,
      steps: [
        {
          title: "Seed the corner",
          body:
            "`maxp[r][c]` and `minp[r][c]` will hold the largest and smallest product of any path reaching `(r, c)`.\n\nThe start cell is its own best and worst: `maxp[0][0] = minp[0][0] = -1`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active" },
              caption: "each cell shows maxp / minp",
            },
            {
              kind: "vars",
              items: [
                { name: "max", value: "-1" },
                { name: "min", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "(0, 1): only the left neighbour",
          body:
            "For the top row the only predecessor is the cell on the left, so `hi = lo = -1`. With `x = -2`: `(-1) × (-2) = 2`, and both tables store 2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "2/2", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,1": "found" },
            },
            { kind: "calc", left: "(-1)", op: "×", right: "(-2)", result: "2" },
          ],
        },
        {
          title: "(0, 2): 2 × -3 flips the sign",
          body:
            "Same single predecessor: `hi = lo = 2`, so `2 × (-3) = -6` and the cell becomes `-6/-6`.\n\nMultiplying by a negative swaps the roles of max and min - the largest product so far just became the smallest.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active" },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "2/2", "-6/-6"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,2": "found" },
            },
            { kind: "calc", left: "2", op: "×", right: "(-3)", result: "-6" },
          ],
        },
        {
          title: "(1, 0): above only → 2",
          body:
            "First column: the only predecessor is the cell above. `hi = lo = -1`, and `(-1) × (-2) = 2`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active" },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "2/2", "-6/-6"],
                ["2/2", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "1,0": "found" },
            },
            { kind: "calc", left: "(-1)", op: "×", right: "(-2)", result: "2" },
          ],
        },
        {
          title: "(1, 1): two neighbours",
          body:
            "Now both predecessors exist: above is `2/2`, left is `2/2`. So `hi = 2` and `lo = 2`, and with `x = -3` the only candidate is `2 × (-3) = -6`.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why keep the minimum?",
            text: "Multiplying by a negative reverses order: the smallest product becomes the largest. Keeping both extremes makes one formula, max(hi * x, lo * x), correct whether x is positive or negative.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "active",
              },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "2/2", "-6/-6"],
                ["2/2", "-6/-6", "·"],
                ["·", "·", "·"],
              ],
              states: { "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "hi", value: "max(2, 2) = 2" },
                { name: "lo", value: "min(2, 2) = 2" },
                { name: "x", value: "-3" },
              ],
            },
          ],
        },
        {
          title: "(1, 2): -6 × -3 → 18",
          body:
            "Above is `-6/-6`, left is `-6/-6`, so again `hi = lo = -6`. But `x = -3` is negative: `(-6) × (-3) = 18`.\n\nThe cell that looked like the worst is now the best - with a negative `x` the smallest product can become the largest, which is exactly why both are tracked.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "active",
              },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "2/2", "-6/-6"],
                ["2/2", "-6/-6", "18/18"],
                ["·", "·", "·"],
              ],
              states: { "1,2": "found" },
            },
            { kind: "calc", left: "(-6)", op: "×", right: "(-3)", result: "18" },
          ],
        },
        {
          title: "(2, 0): above only → -6",
          body: "The corner of the last row copies from above: `2 × (-3) = -6`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "active",
              },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "2/2", "-6/-6"],
                ["2/2", "-6/-6", "18/18"],
                ["-6/-6", "·", "·"],
              ],
              states: { "2,0": "found" },
            },
            { kind: "calc", left: "2", op: "×", right: "(-3)", result: "-6" },
          ],
        },
        {
          title: "(2, 1): -6 × -3 → 18",
          body:
            "Above is `-6/-6` and left is `-6/-6`: `(-6) × (-3) = 18`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "active",
              },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "2/2", "-6/-6"],
                ["2/2", "-6/-6", "18/18"],
                ["-6/-6", "18/18", "·"],
              ],
              states: { "2,1": "found" },
            },
            { kind: "calc", left: "(-6)", op: "×", right: "(-3)", result: "18" },
          ],
        },
        {
          title: "(2, 2): 18 × -3 = -54",
          body:
            "The last cell sees `18/18` from above and `18/18` from the left: `18 × (-3) = -54`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "active",
              },
            },
            {
              kind: "matrix",
              label: "maxp / minp",
              rows: [
                ["-1/-1", "2/2", "-6/-6"],
                ["2/2", "-6/-6", "18/18"],
                ["-6/-6", "18/18", "-54/-54"],
              ],
              states: { "2,2": "found" },
            },
            { kind: "calc", left: "18", op: "×", right: "(-3)", result: "-54" },
          ],
        },
        {
          title: "Return -1",
          body:
            "`maxp[2][2] = -54` is negative, so there is no non-negative product: return `-1`.\n\nOtherwise the answer would be `maxp[m-1][n-1] % (10⁹ + 7)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "-1",
              sub: "maxp[2][2] = -54 < 0",
            },
          ],
        },
      ],
    },
    {
      id: "rolling-rows",
      name: "Rolling rows",
      tagline: "Same DP, but keep only the previous row - the table is never needed in full.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "max_prev = min_prev = [0] * n",
        "for r in range(m):",
        "    max_cur = min_cur = [0] * n",
        "    for c in range(n):",
        "        x = grid[r][c]",
        "        if (r, c) == (0, 0): max_cur[c] = min_cur[c] = x; continue",
        "        hi = max over max of available neighbours (above, left)",
        "        lo = min over min of available neighbours (above, left)",
        "        max_cur[c] = max(hi * x, lo * x)",
        "        min_cur[c] = min(hi * x, lo * x)",
        "    max_prev, min_prev = max_cur, min_cur",
        "return max_prev[-1] % MOD if max_prev[-1] >= 0 else -1",
      ],
      code: `def max_product_path(grid):
    m, n = len(grid), len(grid[0])
    max_prev, min_prev = [0] * n, [0] * n
    for r in range(m):
        max_cur, min_cur = [0] * n, [0] * n
        for c in range(n):
            x = grid[r][c]
            if r == 0 and c == 0:
                max_cur[c] = min_cur[c] = x
                continue
            hi = ([max_prev[c]] if r else []) + ([max_cur[c - 1]] if c else [])
            lo = ([min_prev[c]] if r else []) + ([min_cur[c - 1]] if c else [])
            max_cur[c] = max(v * x for v in hi + lo)
            min_cur[c] = min(v * x for v in hi + lo)
        max_prev, min_prev = max_cur, min_cur
    best = max_prev[-1]
    return best % (10**9 + 7) if best >= 0 else -1`,
      steps: [
        {
          title: "Two rows are enough",
          body:
            "Cell `(r, c)` only ever reads its **above** and **left** neighbours. Above lives in the previous row, left in the current one - so a pair of rows replaces the whole table.\n\n`max_prev` / `min_prev` start as zeros: row 0 has nothing above it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "max_prev", value: "[0, 0, 0]" },
                { name: "min_prev", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "Seed (0, 0) = -1",
          body:
            "The corner has no predecessor: `max_cur[0] = min_cur[0] = grid[0][0] = -1`, then the loop continues to the next column.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "max_cur", value: "[-1, -, -]", state: "new" }] },
          ],
        },
        {
          title: "Row 0: only left neighbours",
          body:
            "In row 0 the `r` check fails, so `hi` and `lo` only contain the left cell: `(0,1) = (-1) × (-2) = 2`, then `(0,2) = 2 × (-3) = -6`.\n\n`max_cur` is now `[-1, 2, -6]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active" },
            },
            { kind: "calc", left: "2", op: "×", right: "(-3)", result: "-6" },
            {
              kind: "vars",
              items: [
                { name: "max_cur", value: "[-1, 2, -6]", state: "new" },
                { name: "min_cur", value: "[-1, 2, -6]" },
              ],
            },
          ],
        },
        {
          title: "End of row 0: swap",
          body:
            "After the row finishes, the current row becomes the previous row: `max_prev, min_prev = max_cur, min_cur`. The old row is discarded - that is the whole memory saving.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "max_prev", value: "[-1, 2, -6]", state: "new" },
                { name: "min_prev", value: "[-1, 2, -6]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1, 0): above only → 2",
          body:
            "In column 0 the `c` check fails, so the only predecessor is above: `max_prev[0] = -1`, and `(-1) × (-2) = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active" },
            },
            { kind: "vars", items: [{ name: "max_cur", value: "[2, -, -]", state: "new" }] },
          ],
        },
        {
          title: "Row 1: above and left",
          body:
            "Now both neighbours exist: `(1,1)` sees above 2 and left 2 → `-6`; `(1,2)` sees above -6 and left -6 → `(-6) × (-3) = 18`.\n\n`max_cur = [2, -6, 18]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "active",
              },
            },
            { kind: "calc", left: "(-6)", op: "×", right: "(-3)", result: "18" },
            { kind: "vars", items: [{ name: "max_cur", value: "[2, -6, 18]", state: "new" }] },
          ],
        },
        {
          title: "End of row 1: swap",
          body: "The finished row replaces the previous one: `max_prev = [2, -6, 18]`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "max_prev", value: "[2, -6, 18]", state: "new" },
                { name: "min_prev", value: "[2, -6, 18]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Last row fills the rest",
          body:
            "Row 2: `(2,0) = 2 × (-3) = -6`, `(2,1) = (-6) × (-3) = 18`, `(2,2) = 18 × (-3) = -54`.\n\nThe final row is `[-6, 18, -54]` - the corner value is all we need.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "active",
              },
            },
            { kind: "calc", left: "18", op: "×", right: "(-3)", result: "-54" },
            { kind: "vars", items: [{ name: "max_cur", value: "[-6, 18, -54]", state: "new" }] },
          ],
        },
        {
          title: "Return -1",
          body:
            "`max_prev[-1] = -54 < 0`, so return `-1`. Same answer as the full table, with O(n) memory instead of O(m · n).",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "-1",
              sub: "O(m · n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
