import type { Lesson } from "../../lib/types";

export const uniquePaths: Lesson = {
  question: 62,
  statement:
    "There is a robot on an `m × n` grid, standing at the top-left corner `(0, 0)`. It can only move **down** or **right**, and it wants to reach the bottom-right corner `(m − 1, n − 1)`. Return the number of distinct paths it can take.",
  example: {
    input: "m = 3, n = 7",
    output: "28",
    explanation: "Every path is 2 downs and 6 rights in some order, so there are C(8, 2) = 28 of them.",
  },
  tags: ["Math", "Dynamic Programming", "Combinatorics"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Try both moves at every cell and add up the branches that reach the finish.",
      time: "O(2^(m+n))",
      space: "O(m+n)",
      pseudocode: [
        "count(r, c): paths from (r, c) to the finish",
        "if (r, c) is the finish: return 1",
        "if (r, c) is outside the grid: return 0",
        "return count(r+1, c) + count(r, c+1)    # down + right",
        "return count(0, 0)",
      ],
      code: `def unique_paths(m, n):
    def count(r, c):
        if r == m - 1 and c == n - 1:
            return 1
        if r >= m or c >= n:
            return 0
        return count(r + 1, c) + count(r, c + 1)
    return count(0, 0)`,
      steps: [
        {
          title: "Every cell forks two ways",
          body:
            "Standing on `(r, c)`, a path either steps down to `(r+1, c)` or right to `(r, c+1)` - so the number of paths from a cell is the sum of the two branches. The recursion stops at two edges: the finish `(2, 6)` returns 1 (a path was completed), and any cell outside the grid returns 0.\n\nWe trace the canonical 3×7 grid.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "0,0": "active" },
              caption: "rows 0-2 · columns 0-6 · finish is (2, 6)",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Dive down the first column",
          body:
            "Python evaluates `count(r + 1, c)` first, so the very first dive goes down: `(0,0)` → `(1,0)` → `(2,0)`. Each call waits for the one below it - the frames stack up.\n\nAt `(2,0)` the down branch is tried again before anything else.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active" },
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
          title: "(2,0): down leaves the grid → 0",
          body:
            "The next down step would be `(r+1, c) = (3, 0)`, and 3 is not a valid row of a 3-row grid. Compare before going further: `3 ≥ m = 3`, so this branch contributes **0 paths**.\n\nThe call returns 0 and its parent tries the right branch instead.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "compare" },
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
          title: "Right branch: (2,1)",
          body:
            "Back at `(2,0)`, the second half of the sum runs: `count(r, c + 1)` = `count(2, 1)`. The stack now waits on this new call.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "2,1": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 1)", args: "r = 2 · c = 1", state: "active" },
                { name: "count(2, 0)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(1, 0)", args: "waiting on the down branch", state: "waiting" },
                { name: "count(0, 0)", args: "waiting on the down branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "March right to the finish",
          body:
            "From `(2,1)` the down branch is `(3,1)` → 0, then right is `(2,2)`, and on it goes: `(2,3)`, `(2,4)`, `(2,5)`, `(2,6)`. At `(2,6)` the finish check fires - `r == m-1` and `c == n-1` are both true - so the call returns **1** without moving anywhere.\n\nThat 1 is one completed path.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: {
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "2,5": "visited",
                "2,6": "found",
              },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 6)", args: "finish → returns 1", state: "active" },
                { name: "count(2, 5)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 4)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 3)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 2)", args: "waiting on the right branch", state: "waiting" },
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
            "`count(2,5)` receives the two branch results: down gave 0, right gave 1. It returns `0 + 1 = 1` - exactly one path from `(2,5)`.\n\nThe same happens for every cell of the bottom row: `(2,4)` gets `0 + 1 = 1`, then `(2,3)`, and so on - they all return 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", 1, 1],
              ],
              states: { "2,5": "found", "2,6": "found" },
            },
            {
              kind: "calc",
              label: "count(2, 5) = down + right",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Row above: 1 + 0 = 1, then 1 + 1 = 2",
          body:
            "`count(1,6)` has no right neighbor (`(1,7)` is outside → 0), so it returns `count(2,6) + 0 = 1 + 0 = 1`.\n\nThen `count(1,5) = count(2,5) + count(1,6) = 1 + 1 = 2`. The recursion is quietly rebuilding the DP table from the bottom-right corner.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", 2, 1],
                ["·", "·", "·", "·", "·", 1, 1],
              ],
              states: { "1,5": "found", "1,6": "found", "2,5": "found", "2,6": "found" },
            },
            {
              kind: "calc",
              label: "count(1, 6)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "calc",
              label: "count(1, 5)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "The same cell, many times",
          body:
            "Nothing is remembered, so a cell is recomputed once for **every path** that reaches it. `(1,1)` is reached 2 ways, `(2,5)` is reached 21 ways, and `(2,6)` is called 28 times.\n\nThe work explodes combinatorially: the answer is small, the call tree is not.",
          pseudoLine: 4,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Exponential calls",
            text: "For a 20×20 grid the number of calls is in the hundreds of billions, even though the answer fits in 64 bits.",
          },
          visual: [
            {
              kind: "hash",
              label: "times each cell is called",
              entries: [
                { key: "(1,1)", value: "2×" },
                { key: "(2,5)", value: "21×" },
                { key: "(2,6)", value: "28×" },
              ],
            },
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "compare", "2,5": "compare", "2,6": "compare" },
            },
          ],
        },
        {
          title: "Return 28",
          body:
            "The top call finally adds its two halves and returns 28 - the correct answer, computed the hard way: every path was walked individually.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "2,6": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "28",
              sub: "O(2^(m+n)) calls · O(m+n) stack",
            },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Recursion + memo",
      tagline: "Same recursion, but every cell's answer is cached - the second visit is free.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "memo = {}",
        "count(r, c):",
        "    if (r, c) is the finish: return 1",
        "    if (r, c) is outside the grid: return 0",
        "    if (r, c) in memo: return memo[(r, c)]",
        "    memo[(r, c)] = count(r+1, c) + count(r, c+1)",
        "    return memo[(r, c)]",
        "return count(0, 0)",
      ],
      code: `def unique_paths(m, n):
    memo = {}
    def count(r, c):
        if r == m - 1 and c == n - 1:
            return 1
        if r >= m or c >= n:
            return 0
        if (r, c) in memo:
            return memo[(r, c)]
        memo[(r, c)] = count(r + 1, c) + count(r, c + 1)
        return memo[(r, c)]
    return count(0, 0)`,
      steps: [
        {
          title: "Cache every answer",
          body:
            "The recursion recomputes the same cells. A dictionary `memo` keyed by `(r, c)` fixes that: before doing any work, check whether this cell was already solved and return the stored value.\n\nEach entry holds *paths from this cell to the finish*.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "0,0": "active" },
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
          title: "The first dive still goes deep",
          body:
            "The memo starts empty, so the first descent behaves exactly like the brute force: down the first column, along the bottom row, until `count(2,6)` hits the finish and returns 1.\n\nOn the way back up, each call can finally add its two branches and store the result.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: {
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "2,5": "visited",
                "2,6": "found",
              },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 6)", args: "finish → returns 1", state: "active" },
                { name: "count(2, 5)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 4)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 3)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 2)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 1)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(2, 0)", args: "waiting on the right branch", state: "waiting" },
                { name: "count(1, 0)", args: "waiting on the down branch", state: "waiting" },
                { name: "count(0, 0)", args: "waiting on the down branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind and store: 0 + 1 = 1",
          body:
            "`count(2,5)`: down is outside → 0, right is `count(2,6)` → 1, so the sum is 1 and it is written to `memo[(2,5)]`. The next time anyone asks for `(2,5)`, the answer is instant.\n\nThe rest of the bottom row stores the same 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "count(2, 5)",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,5)", value: "1", state: "new" },
                { key: "(2,4)", value: "1", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", 1, 1],
              ],
              states: { "2,5": "found", "2,6": "found" },
            },
          ],
        },
        {
          title: "(1,5) = 1 + 1 = 2",
          body:
            "One row up: `count(1,5)` = `count(2,5)` + `count(1,6)` = `1 + 1 = 2`. The children return quickly and 2 is stored too.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "count(1, 5)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,5)", value: "1" },
                { key: "(1,6)", value: "1", state: "new" },
                { key: "(1,5)", value: "2", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "returned values",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", 2, 1],
                ["·", "·", "·", "·", "·", 1, 1],
              ],
              states: { "1,5": "found", "1,6": "found", "2,5": "found", "2,6": "found" },
            },
          ],
        },
        {
          title: "(1,1) = 1 + 5 = 6",
          body:
            "Continuing the unwind: down from `(1,1)` is `count(2,1) = 1`, right is `count(1,2) = 5`. The sum `1 + 5 = 6` is stored for `(1,1)`.\n\nThis cell is the perfect test case - it has **two parents**, `(0,1)` and `(1,0)`, so it will be asked twice.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "count(1, 1)",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,1)", value: "1" },
                { key: "(1,2)", value: "5" },
                { key: "(1,1)", value: "6", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found", "2,1": "found", "1,2": "found" },
            },
          ],
        },
        {
          title: "Asked again → memo hit",
          body:
            "Later, `count(0,1)` asks its down neighbor for `(1,1)`. This time the lookup finds the key and returns 6 immediately - the entire subtree under `(1,1)` is skipped.\n\nThat is the whole trick: the second visit costs O(1) instead of a full recursion.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,1)", value: "1" },
                { key: "(1,2)", value: "5" },
                { key: "(1,1)", value: "6", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1, 1)", args: "memo hit → 6", state: "returning" },
                { name: "count(0, 1)", args: "r = 0 · c = 1", state: "active" },
                { name: "count(0, 0)", args: "waiting on the right branch", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "grid (r, c)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "0,1": "active", "1,1": "found" },
            },
          ],
        },
        {
          title: "Return 28",
          body:
            "Every cell is solved at most once, so the whole grid costs O(m·n) work instead of a walk per path. The top call returns 28.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "28",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Flip the recursion: fill a table of paths-to-each-cell, row by row, each cell = above + left.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "dp = m x n table of zeros",
        "for r in 0..m-1:",
        "    for c in 0..n-1:",
        "        if r == 0 or c == 0:",
        "            dp[r][c] = 1",
        "        else:",
        "            dp[r][c] = dp[r-1][c] + dp[r][c-1]",
        "return dp[m-1][n-1]",
      ],
      code: `def unique_paths(m, n):
    dp = [[0] * n for _ in range(m)]
    for r in range(m):
        for c in range(n):
            if r == 0 or c == 0:
                dp[r][c] = 1
            else:
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[m - 1][n - 1]`,
      steps: [
        {
          title: "dp[r][c] = paths to (r, c)",
          body:
            "Flip the recursion around: instead of paths *from* a cell to the finish, count paths *from the start to* each cell. `dp[r][c]` = how many ways to arrive at `(r, c)`, filled row by row.\n\nWhen a cell is computed, both of its inputs are already final - no call ever repeats.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,0": "active" },
              caption: "3 rows × 7 columns",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "7" },
              ],
            },
          ],
        },
        {
          title: "First row and column: exactly 1",
          body:
            "To reach any cell in row 0 you can only move right - one single path. The same holds for column 0 with only downs. Both edges are set to 1.\n\nEverything else starts at 0 and gets its real value in the loops.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1, 1, 1],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,0": "found",
                "2,0": "found",
              },
            },
          ],
        },
        {
          title: "Cell (1,1): add above and left",
          body:
            "Now the recurrence. Paths into `(1,1)` come either from above `(0,1)` or from the left `(1,0)`. Add the two values first: `1 + 1 = 2`.\n\nBoth source cells are highlighted - nothing is written yet.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[1][1] = dp[0][1] + dp[1][0]",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1, 1, 1],
                [1, 0, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: {
                "0,1": "compare",
                "1,0": "compare",
                "1,1": "active",
                "0,0": "found",
                "0,2": "found",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "2,0": "found",
              },
            },
          ],
        },
        {
          title: "Write dp[1][1] = 2",
          body:
            "The two paths are right-then-down and down-then-right, so 2 is correct. `(1,1)` becomes 2 and the scan moves on.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1, 1, 1],
                [1, 2, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "found" },
            },
          ],
        },
        {
          title: "Row 1 completes: 1 + 6 = 7",
          body:
            "The same rule repeats across the row: `dp[1][2] = dp[0][2] + dp[1][1] = 1 + 2 = 3`, then `1 + 3 = 4`, `1 + 4 = 5`, `1 + 5 = 6`, and finally `dp[1][6] = 1 + 6 = 7`.\n\nEach row is just the row above plus a running sum of itself.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[1][6]",
              left: "1",
              op: "+",
              right: "6",
              result: "7",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1, 1, 1],
                [1, 2, 3, 4, 5, 6, 7],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,6": "compare", "1,5": "compare", "1,6": "found" },
            },
          ],
        },
        {
          title: "Row 2, c = 1: 2 + 1 = 3",
          body:
            "Row 2 starts: `dp[2][1] = dp[1][1] + dp[2][0] = 2 + 1 = 3`.\n\nAbove is 2, left is 1 - both already final.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[2][1]",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1, 1, 1],
                [1, 2, 3, 4, 5, 6, 7],
                [1, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "compare", "2,0": "compare", "2,1": "active" },
            },
          ],
        },
        {
          title: "Write 3, then 3 + 3 = 6",
          body:
            "`dp[2][1] = 3`. The next cell adds above and left again: `dp[2][2] = dp[1][2] + dp[2][1] = 3 + 3 = 6`.\n\nAnd it keeps going: `4 + 6 = 10`, `5 + 10 = 15`, `6 + 15 = 21`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[2][2]",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1, 1, 1],
                [1, 2, 3, 4, 5, 6, 7],
                [1, 3, 6, 10, 15, 21, 0],
              ],
              states: { "2,1": "found", "2,2": "found", "2,6": "active" },
              caption: "the whole row is filled by the same rule",
            },
          ],
        },
        {
          title: "Final cell: 7 + 21 = 28",
          body:
            "The last cell `(2,6)` adds its two neighbors: above is `dp[1][6] = 7`, left is `dp[2][5] = 21`. Compute `7 + 21 = 28` - that is the answer.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[2][6]",
              left: "7",
              op: "+",
              right: "21",
              result: "28",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1, 1, 1],
                [1, 2, 3, 4, 5, 6, 7],
                [1, 3, 6, 10, 15, 21, 0],
              ],
              states: { "1,6": "compare", "2,5": "compare", "2,6": "active" },
            },
          ],
        },
        {
          title: "Return dp[2][6] = 28",
          body:
            "Fill the last cell and return it: 28. Every cell was computed exactly once - O(m·n) time - but the whole table costs O(m·n) memory. The next approach shrinks that to a single row.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1, 1, 1],
                [1, 2, 3, 4, 5, 6, 7],
                [1, 3, 6, 10, 15, 21, 28],
              ],
              states: { "2,6": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "28",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row",
      tagline: "A cell only needs the value above and the value to its left - so keep one row and overwrite it.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "dp = [1] * n                  # first row",
        "for r in 1..m-1:",
        "    for c in 1..n-1:",
        "        dp[c] = dp[c] + dp[c-1]   # above + left",
        "return dp[n-1]",
      ],
      code: `def unique_paths(m, n):
    dp = [1] * n
    for r in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[n - 1]`,
      steps: [
        {
          title: "One row is enough",
          body:
            "Look at what a cell reads: the value above and the value to its left. A single array `dp` can hold the previous row - and be overwritten left to right as the current row is built.\n\nStart with row 0: exactly one way to every column, so `dp = [1, 1, 1, 1, 1, 1, 1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1, 1, 1, 1],
              caption: "row 0 lives here",
            },
          ],
        },
        {
          title: "r = 1, c = 1: above 1 + left 1",
          body:
            "For `(1,1)`: `dp[1]` still holds the value from above (1), and `dp[0]` is the left neighbor (1). Compute `1 + 1 = 2` and overwrite `dp[1]` with it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 1, 1, 1, 1],
              states: { 1: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "c", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1 above",
              op: "+",
              right: "1 left",
              result: "2",
            },
          ],
        },
        {
          title: "c = 2: above 1 + left 2 = 3",
          body:
            "The in-place trick in action: `dp[2]` is still 1 (from above), while `dp[1]` is already 2 (from the left, just written). Add the two: `1 + 2 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 1, 1, 1, 1],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "c", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1 above",
              op: "+",
              right: "2 left",
              result: "3",
            },
          ],
        },
        {
          title: "Row 1 done: 1, 2, 3, 4, 5, 6, 7",
          body:
            "Repeating `dp[c] += dp[c-1]` across the row gives the running sum `1, 2, 3, 4, 5, 6, 7` - exactly the second row of the 2D table. The last one: `1 + 6 = 7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 6: "found" },
              pointers: [
                { name: "left", index: 5 },
                { name: "c", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "c = 6",
              left: "1 above",
              op: "+",
              right: "6 left",
              result: "7",
            },
          ],
        },
        {
          title: "r = 2, c = 1: 2 + 1 = 3",
          body:
            "A new row starts. `dp[1]` holds 2 (row 1 - the value above) and `dp[0]` holds 1 (the left). Compute `2 + 1 = 3` and overwrite.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 3, 3, 4, 5, 6, 7],
              states: { 1: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "c", index: 1, tone: "mint" },
              ],
              caption: "cells right of c still hold row 1 until their turn",
            },
            {
              kind: "calc",
              left: "2 above",
              op: "+",
              right: "1 left",
              result: "3",
            },
          ],
        },
        {
          title: "r = 2, c = 2: 3 + 3 = 6",
          body:
            "Now `dp[2]` is the 3 from above and `dp[1]` is the 3 from the left - add them: `3 + 3 = 6`.\n\nEvery cell is updated exactly once, in place.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 3, 6, 4, 5, 6, 7],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "c", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3 above",
              op: "+",
              right: "3 left",
              result: "6",
            },
          ],
        },
        {
          title: "r = 2, c = 6: 7 + 21 = 28",
          body:
            "The row finishes with `4 + 6 = 10`, `5 + 10 = 15`, `6 + 15 = 21`, and finally `7 + 21 = 28` at the last column.\n\n`dp[6]` now holds the bottom-right corner: 28.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 3, 6, 10, 15, 21, 28],
              states: { 6: "found" },
              pointers: [
                { name: "left", index: 5 },
                { name: "c", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "7 above",
              op: "+",
              right: "21 left",
              result: "28",
            },
          ],
        },
        {
          title: "Return dp[6] = 28",
          body:
            "The last entry is the answer: 28. Same O(m·n) time as the table, but only O(n) memory - one row is all the recurrence ever reads.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 3, 6, 10, 15, 21, 28],
              states: { 6: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "28",
              sub: "O(m·n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
