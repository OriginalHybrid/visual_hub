import type { Lesson } from "../../lib/types";

export const uniquePathsII: Lesson = {
  question: 63,
  statement:
    "A robot starts at the top-left corner of an `m × n` grid and can only move **down** or **right**. Some cells contain obstacles (`1`), the rest are free (`0`). Return the number of unique paths from `(0, 0)` to `(m − 1, n − 1)` that never step on an obstacle.",
  example: {
    input: "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]",
    output: "2",
    explanation:
      "The center cell is blocked, so the two paths hug the edges: right-right-down-down and down-down-right-right.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Walk down or right from the start; an obstacle or the border ends the branch.",
      time: "O(2^(m+n))",
      space: "O(m+n)",
      pseudocode: [
        "count(r, c):",
        "    if (r, c) is outside or an obstacle: return 0",
        "    if (r, c) is the finish: return 1",
        "    return count(r+1, c) + count(r, c+1)",
        "return count(0, 0)",
      ],
      code: `def unique_paths_with_obstacles(grid):
    m, n = len(grid), len(grid[0])
    def count(r, c):
        if r >= m or c >= n or grid[r][c] == 1:
            return 0
        if r == m - 1 and c == n - 1:
            return 1
        return count(r + 1, c) + count(r, c + 1)
    return count(0, 0)`,
      steps: [
        {
          title: "One extra check: obstacles",
          body:
            "Same walk as plain Unique Paths - down or right - but a cell can now be forbidden. The guard `grid[r][c] == 1` returns 0 immediately: an obstacle has no paths through it, and its whole subtree is never explored.\n\nThe finish `(2,2)` still returns 1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "1,1": "out" },
              caption: "1 = obstacle · 0 = free",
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
          title: "Dive down column 0",
          body:
            "Down first, as always: `count(0,0)` → `count(1,0)` → `count(2,0)`. All free so far, so the chain keeps going.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active", "1,1": "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 0)", args: "r = 2 · c = 0", state: "active" },
                { name: "count(1, 0)", args: "waiting on the down branch", state: "waiting" },
                { name: "count(0, 0)", args: "waiting on the down branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(2,0): down is outside → 0",
          body:
            "`r + 1 = 3` is not a valid row of a 3-row grid. Compare before deciding: `3 ≥ m = 3`, so the down branch returns 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "compare", "1,1": "out" },
            },
            {
              kind: "calc",
              label: "down from (2, 0)",
              left: "r + 1 = 3",
              op: "≥",
              right: "m = 3",
              result: "0 paths",
            },
          ],
        },
        {
          title: "Right: (2,1) → finish (2,2)",
          body:
            "The right branch enters `(2,1)` (free), whose right neighbor is the finish `(2,2)` → returns 1.\n\nOne complete path so far: down, down, right, right.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "out",
                "2,1": "visited",
                "2,2": "found",
              },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 2)", args: "finish → returns 1", state: "active" },
                { name: "count(2, 1)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 0)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(1, 0)", args: "waiting on the down branch", state: "waiting" },
                { name: "count(0, 0)", args: "waiting on the down branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 0 + 1 = 1",
          body:
            "`count(2,1)` adds its branches: down `(3,1)` is outside → 0, right → 1. It returns 1.\n\nThen `count(2,0)` returns `0 + 1 = 1` as well.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "count(2, 1)",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", 1, 1],
              ],
              states: { "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "(1,1) is an obstacle → 0",
          body:
            "`count(1,0)`'s right branch asks for `(1,1)`. The guard fires: `grid[1][1] = 1`, so return 0 without calling any children.\n\nA single blocked cell can cut off an enormous number of paths.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "1,0": "active", "1,1": "compare", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              label: "guard at (1, 1)",
              left: "grid[1][1]",
              op: "=",
              right: "1",
              result: "0 paths",
            },
          ],
        },
        {
          title: "Left half adds up to 1",
          body:
            "`count(1,0) = count(2,0) + count(1,1) = 1 + 0 = 1`.\n\nThe top call still needs its right half: `count(0,1)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "count(1, 0)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", "·", "·"],
                [1, 0, "·"],
                [1, 1, 1],
              ],
              states: { "1,0": "found", "1,1": "out" },
            },
          ],
        },
        {
          title: "Right half: blocked 0, then 1 + 0 = 1",
          body:
            "`count(0,1)` first goes down into the obstacle `(1,1)` → 0, then right along the top: `(0,2)` → `(1,2)` → finish, one path. Unwinding: `count(1,2) = 1 + 0 = 1`, `count(0,2) = 1 + 0 = 1`, and `count(0,1) = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "count(0, 1)",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", 1, 1],
                ["·", 0, 1],
                ["·", 1, 1],
              ],
              states: { "0,1": "found", "0,2": "found", "1,2": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "`count(0,0) = count(1,0) + count(0,1) = 1 + 1 = 2`. The two paths are the ones hugging each side of the obstacle.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "count(0, 0)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "two paths around the obstacle",
            },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Recursion + memo",
      tagline: "Cache every cell - obstacles included - so no subtree is ever explored twice.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "memo = {}",
        "count(r, c):",
        "    if (r, c) is outside: return 0",
        "    if (r, c) in memo: return memo[(r, c)]",
        "    if (r, c) is an obstacle:",
        "        memo[(r, c)] = 0",
        "        return 0",
        "    if (r, c) is the finish: return 1",
        "    memo[(r, c)] = count(r+1, c) + count(r, c+1)",
        "    return memo[(r, c)]",
        "return count(0, 0)",
      ],
      code: `def unique_paths_with_obstacles(grid):
    m, n = len(grid), len(grid[0])
    memo = {}
    def count(r, c):
        if r >= m or c >= n:
            return 0
        if (r, c) in memo:
            return memo[(r, c)]
        if grid[r][c] == 1:
            memo[(r, c)] = 0
            return 0
        if r == m - 1 and c == n - 1:
            return 1
        memo[(r, c)] = count(r + 1, c) + count(r, c + 1)
        return memo[(r, c)]
    return count(0, 0)`,
      steps: [
        {
          title: "Memoize all results",
          body:
            "`memo[(r, c)]` stores paths from `(r, c)`. The lookup happens before any recursion, so a repeated cell costs one dictionary probe.\n\nNote the order: even obstacles get stored as 0, because `(1,1)` will be asked from both of its parents.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "1,1": "out" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "(r, c) → paths" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(0, 0)", args: "r = 0 · c = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Dive to the finish",
          body:
            "The first descent runs to `(2,2)`: the finish returns 1 without touching the memo. On the way back every call stores its value.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "2,2": "found", "2,1": "visited", "1,1": "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 2)", args: "finish → returns 1", state: "active" },
                { name: "count(2, 1)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 0)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(1, 0)", args: "waiting on the down branch", state: "waiting" },
                { name: "count(0, 0)", args: "waiting on the down branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(2,1): 0 + 1 = 1 stored",
          body:
            "`count(2,1)` adds down (outside → 0) and right (finish → 1): `0 + 1 = 1`, stored as `memo[(2,1)]`.\n\n`count(2,0)` then stores 1 too.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "count(2, 1)",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,1)", value: "1", state: "new" },
                { key: "(2,0)", value: "1", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", 1, 1],
              ],
              states: { "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Obstacle cached: memo[(1,1)] = 0",
          body:
            "At `(1,1)` the guard fires: it is an obstacle. Instead of just returning, the code stores 0 first - so the second visit will be free.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,1)", value: "1" },
                { key: "(2,0)", value: "1" },
                { key: "(1,1)", value: "0", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "1,0": "active", "1,1": "compare", "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "(1,0) = 1 + 0 = 1",
          body:
            "`count(1,0)` adds down `count(2,0) = 1` and right `count(1,1) = 0`: `1 + 0 = 1`, stored.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "count(1, 0)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,1)", value: "1" },
                { key: "(2,0)", value: "1" },
                { key: "(1,1)", value: "0" },
                { key: "(1,0)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,1) asked again → memo hit",
          body:
            "`count(0,1)` goes down to `(1,1)` - and this time the lookup finds the key. It returns 0 instantly: no obstacle check, no children, no subtree.\n\nThis is exactly why caching blocked cells pays off.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,1)", value: "1" },
                { key: "(2,0)", value: "1" },
                { key: "(1,1)", value: "0", state: "found" },
                { key: "(1,0)", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1, 1)", args: "memo hit → 0", state: "returning" },
                { name: "count(0, 1)", args: "r = 0 · c = 1", state: "active" },
                { name: "count(0, 0)", args: "waiting on the right branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right side fills in: 1 + 0 = 1",
          body:
            "`count(1,2) = count(2,2) + count(1,3) = 1 + 0 = 1` is stored, then `count(0,2) = 1 + 0 = 1`, and finally `count(0,1) = 0 + 1 = 1`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "count(1, 2)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1,2)", value: "1", state: "new" },
                { key: "(0,2)", value: "1", state: "new" },
                { key: "(0,1)", value: "1", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", 1, 1],
                ["·", 0, 1],
                ["·", 1, 1],
              ],
              states: { "0,1": "found", "0,2": "found", "1,2": "found" },
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "`count(0,0) = count(1,0) + count(0,1) = 1 + 1 = 2`. Each cell was evaluated at most once - O(m·n) time, O(m·n) memo.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Fill the table row by row: an obstacle is 0, every other cell is above + left.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "dp = m x n table of zeros",
        "for r in 0..m-1:",
        "    for c in 0..n-1:",
        "        if grid[r][c] is an obstacle:",
        "            dp[r][c] = 0",
        "        elif (r, c) == (0, 0):",
        "            dp[r][c] = 1",
        "        else:",
        "            dp[r][c] = dp[r-1][c] + dp[r][c-1]   # 0 outside",
        "return dp[m-1][n-1]",
      ],
      code: `def unique_paths_with_obstacles(grid):
    m, n = len(grid), len(grid[0])
    dp = [[0] * n for _ in range(m)]
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 1:
                dp[r][c] = 0
            elif r == 0 and c == 0:
                dp[r][c] = 1
            else:
                up = dp[r - 1][c] if r > 0 else 0
                left = dp[r][c - 1] if c > 0 else 0
                dp[r][c] = up + left
    return dp[m - 1][n - 1]`,
      steps: [
        {
          title: "dp[r][c] = paths to (r, c)",
          body:
            "Same table idea, now with holes: a cell that holds an obstacle gets `dp = 0`, no matter how many ways lead into it.\n\nAll other cells add their top and left neighbors, exactly as in Unique Paths.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "1,1": "out" },
              caption: "1 = obstacle",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active" },
            },
          ],
        },
        {
          title: "Start: dp[0][0] = 1",
          body:
            "The robot begins at `(0,0)`, so there is exactly one way to be there. Note this is checked *after* the obstacle test - if the start were blocked, the answer would be 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "Edges: 0 + 1 = 1",
          body:
            "For `(0,1)`: up is outside → 0, left is `dp[0][0] = 1`, so `0 + 1 = 1`. Same for `(0,2)`. Down column 0: `(1,0)` gets `dp[0][0] + 0 = 1` and `(2,0)` gets `dp[1][0] + 0 = 1`.\n\nWith no obstacle on the edges, every edge cell is 1.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "dp[0][1]",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1],
                [1, 0, 0],
                [1, 0, 0],
              ],
              states: { "0,1": "found", "0,2": "found", "1,0": "found", "2,0": "found" },
            },
          ],
        },
        {
          title: "Obstacle at (1,1) → 0",
          body:
            "`grid[1][1] = 1`, so the obstacle branch is taken and `dp[1][1] = 0`. No path may end on an obstacle - and any path that would need to pass through it dies here.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "1,1": "compare" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1],
                [1, 0, 0],
                [1, 0, 0],
              ],
              states: { "1,1": "out" },
            },
          ],
        },
        {
          title: "(1,2): 1 + 0 = 1",
          body:
            "Above is `dp[0][2] = 1`, left is `dp[1][1] = 0` (the obstacle). Compute `1 + 0 = 1` - the obstacle eats one of the two incoming ways.\n\nBoth sources are highlighted; the target is not written yet.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "dp[1][2]",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1],
                [1, 0, 0],
                [1, 0, 0],
              ],
              states: { "0,2": "compare", "1,1": "compare", "1,2": "active" },
            },
          ],
        },
        {
          title: "Write dp[1][2] = 1",
          body:
            "The value is stored. Row 1 is done: `[1, 0, 1]` - the middle is a wall, the right edge still has one way in from the top.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,2": "found" },
            },
          ],
        },
        {
          title: "(2,1): 0 + 1 = 1",
          body:
            "Above is the obstacle `dp[1][1] = 0`, left is `dp[2][0] = 1`: `0 + 1 = 1`.\n\nThe mirrored story - the obstacle blocks the top route, the left edge keeps one way.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "dp[2][1]",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,1": "compare", "2,0": "compare", "2,1": "active" },
            },
          ],
        },
        {
          title: "Final cell: 1 + 1 = 2",
          body:
            "`dp[2][2]` adds above `dp[1][2] = 1` and left `dp[2][1] = 1`: `1 + 1 = 2`.\n\nTwo ways in - exactly the two paths that go around the obstacle.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "dp[2][2]",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 0],
              ],
              states: { "1,2": "compare", "2,1": "compare", "2,2": "active" },
            },
          ],
        },
        {
          title: "Return dp[2][2] = 2",
          body:
            "Fill and return the corner: 2. Every cell was visited once - O(m·n) time and O(m·n) extra table.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 2],
              ],
              states: { "2,2": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row",
      tagline: "Keep one row of counts: add the left neighbor, reset to 0 whenever an obstacle appears.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "ways = [0] * n;  ways[0] = 1",
        "for i in 0..m-1:",
        "    if grid[i][0] is an obstacle: ways[0] = 0",
        "    for j in 0..n-1:",
        "        if grid[i][j] is an obstacle: ways[j] = 0",
        "        elif j > 0: ways[j] += ways[j-1]    # above + left",
        "return ways[-1]",
      ],
      code: `def unique_paths_with_obstacles(grid):
    m, n = len(grid), len(grid[0])
    ways = [0] * n
    ways[0] = 1
    for i in range(m):
        if grid[i][0] == 1:
            ways[0] = 0
        for j in range(n):
            if grid[i][j] == 1:
                ways[j] = 0
            elif j > 0:
                ways[j] += ways[j - 1]
    return ways[-1]`,
      steps: [
        {
          title: "One row of ways",
          body:
            "`ways[j]` = paths to column `j` of the current row. Start with `ways[0] = 1` (the start) and everything else 0.\n\nThe first column is special: `ways[0]` carries down from row to row unless an obstacle resets it.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: [1, 0, 0],
              pointers: [{ name: "start", index: 0 }],
              caption: "before row 0",
            },
          ],
        },
        {
          title: "Row 0: 0 + 1 = 1, twice",
          body:
            "In row 0 there is no cell above, but `ways[j]` starts at 0 and `ways[j-1]` already holds 1 - so `ways[j] += ways[j-1]` gives `0 + 1 = 1` for `j = 1`, then again for `j = 2`.\n\nAfter row 0: `ways = [1, 1, 1]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 1],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "j = 2", left: "0 above", op: "+", right: "1 left", result: "1" },
          ],
        },
        {
          title: "Row 1: the obstacle resets ways[1]",
          body:
            "Enter row 1. `grid[1][0] = 0`, so `ways[0]` stays 1. At `j = 1` the obstacle branch fires: `ways[1] = 0`.\n\nThe row now reads `[1, 0, 1]` - the 1 at the end is still row 0's value, not yet updated.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "obstacleGrid",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "1,1": "compare" },
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 0, 1],
              states: { 1: "out" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
              caption: "ways[2] still holds row 0",
            },
          ],
        },
        {
          title: "j = 2: 1 + 0 = 1",
          body:
            "For `j = 2`: `ways[2] += ways[1]` = `1 + 0 = 1`. The obstacle at `(1,1)` contributes nothing, so the right column keeps only the path that came from above.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: [1, 0, 1],
              pointers: [
                { name: "left", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "j = 2", left: "1 above", op: "+", right: "0 left", result: "1" },
          ],
        },
        {
          title: "Row 2: 0 + 1 = 1",
          body:
            "New row. At `j = 1`: `ways[1]` held 0 (from the obstacle's row) and `ways[0] = 1`: `0 + 1 = 1`.\n\nThis is the cell that had no path from above and now gets one from the left.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 1],
              states: { 1: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0 above", op: "+", right: "1 left", result: "1" },
          ],
        },
        {
          title: "j = 2: 1 + 1 = 2",
          body:
            "Final cell: `ways[2] += ways[1]` = `1 + 1 = 2`. Both the route from above and the route from the left now exist - that is the answer.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 2],
              states: { 2: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1 above", op: "+", right: "1 left", result: "2" },
          ],
        },
        {
          title: "Return ways[-1] = 2",
          body:
            "The last entry of the last row is the bottom-right corner: 2 paths. Time O(m·n), space only O(n) - one row.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 2],
              states: { 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(m·n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
