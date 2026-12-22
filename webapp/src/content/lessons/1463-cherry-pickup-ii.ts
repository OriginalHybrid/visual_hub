import type { Lesson } from "../../lib/types";

export const cherryPickupII: Lesson = {
  question: 1463,
  statement:
    "You are given a `rows × cols` grid where `grid[r][c]` is the number of cherries in that cell. Two robots start at `(0, 0)` and `(0, cols - 1)`. Each second both move one row down, changing column by `-1`, `0` or `1`, and must stay inside the grid. A robot collects the cherries of every cell it passes through; if both robots are in the same cell, the cherries are counted only once. Return the maximum cherries the two robots can collect.",
  example: {
    input: "grid = [[3,1,1],[2,5,1],[1,5,5],[2,1,1]]",
    output: "24",
    explanation:
      "Robot A: 3 → 2 → 5 → 2 and robot B: 1 → 5 → 5 → 1 - each collects 12, 24 together.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "Try every legal move pair for both robots, row by row, and keep the best total.",
      time: "O(9ᵐ)",
      space: "O(m)",
      pseudocode: [
        "def walk(r, c1, c2):",
        "    if r == m: return 0",
        "    gain = grid[r][c1] + (grid[r][c2] if c2 != c1 else 0)",
        "    best = 0",
        "    for d1 in (-1, 0, 1):",
        "        for d2 in (-1, 0, 1):",
        "            n1, n2 = c1 + d1, c2 + d2",
        "            if 0 <= n1 < n and 0 <= n2 < n:",
        "                best = max(best, walk(r + 1, n1, n2))",
        "    return gain + best",
        "return walk(0, 0, n - 1)",
      ],
      code: `def cherry_pickup(grid):
    m, n = len(grid), len(grid[0])
    def walk(r, c1, c2):
        if r == m:
            return 0
        gain = grid[r][c1] + (grid[r][c2] if c2 != c1 else 0)
        best = 0
        for d1 in (-1, 0, 1):
            for d2 in (-1, 0, 1):
                n1, n2 = c1 + d1, c2 + d2
                if 0 <= n1 < n and 0 <= n2 < n:
                    best = max(best, walk(r + 1, n1, n2))
        return gain + best
    return walk(0, 0, n - 1)`,
      steps: [
        {
          title: "Two robots, one row at a time",
          body:
            "Both robots are always on the same row, so the state is just `(r, c1, c2)` - one column per robot. From each state we try all move pairs and recurse one row down.\n\nThe cherries of a row are collected immediately: `grid[r][c1] + grid[r][c2]`, except when both robots stand on the same cell.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "0,0": "active", "0,2": "active" },
              caption: "start: robot A at (0, 0), robot B at (0, 2)",
            },
            { kind: "calc", label: "gain on row 0", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Nine move pairs, four valid",
          body:
            "Each robot has three choices `d ∈ {-1, 0, 1}`, so there are 3 × 3 = 9 combinations. From columns 0 and 2 only four stay inside the grid: `(0, 1)`, `(0, 2)`, `(1, 1)` and `(1, 2)`.\n\nThe bounds check decides which ones are followed.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "1,0": "compare", "1,1": "compare", "1,2": "compare" },
              caption: "row 1: only these columns are in range",
            },
            {
              kind: "array",
              label: "valid (c1, c2) pairs",
              values: ["(0, 1)", "(0, 2)", "(1, 1)", "(1, 2)"],
              caption: "4 of the 9 combinations survive the bounds check",
            },
          ],
        },
        {
          title: "Shared cell counts once",
          body:
            "Take the pair `(1, 1)`: both robots land on the same cell, so the second term is 0 - the cherries are collected once, not twice.\n\n`gain = 5 + 0 = 5`, and with the start's 4 that branch holds 9.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "1,1": "active" },
              caption: "both robots on (1, 1)",
            },
            { kind: "calc", label: "gain at (1, 1)", left: "5", op: "+", right: "0", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "collected so far", value: "4 + 5 = 9", state: "muted" },
                { name: "vs counting twice", value: "10", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Branch (0, 1): gain 7",
          body:
            "The pair `(0, 1)` is the one on the optimal path: robots at (1, 0) and (1, 1).\n\n`2 + 5 = 7`, so this branch holds `4 + 7 = 11`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "gain at (0, 1)", left: "2", op: "+", right: "5", result: "7" },
            { kind: "vars", items: [{ name: "collected so far", value: "4 + 7 = 11", state: "found" }] },
          ],
        },
        {
          title: "Row 2: best is (1, 2)",
          body:
            "From `(0, 1)` the next row allows columns `p1 ∈ {0, 1}` and `p2 ∈ {0, 1, 2}`. The row-2 gains are 1, 6, 6, 6, 5 and 10 - the pair `(1, 2)` wins with `5 + 5 = 10`.\n\nRunning total: `11 + 10 = 21`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "2,0": "compare", "2,1": "active", "2,2": "active" },
            },
            { kind: "vars", items: [{ name: "row-2 gains", value: "1, 6, 6, 6, 5, 10 → best 10" }] },
            { kind: "calc", label: "running total", left: "11", op: "+", right: "10", result: "21" },
          ],
        },
        {
          title: "Row 3: best is (0, 1)",
          body:
            "From `(1, 2)` the last row allows `p1 ∈ {0, 1, 2}` and `p2 ∈ {1, 2}` with gains 3, 3, 1, 2, 2, 1 - the maximum is 3.\n\nFinal total: `21 + 3 = 24`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "3,0": "compare", "3,1": "active", "3,2": "compare" },
            },
            { kind: "vars", items: [{ name: "row-3 gains", value: "3, 3, 1, 2, 2, 1 → best 3" }] },
            { kind: "calc", label: "final total", left: "21", op: "+", right: "3", result: "24", verdict: "match" },
          ],
        },
        {
          title: "Return 24 after every path",
          body:
            "The recursion tries every legal pair of paths and returns the best total, `24`.\n\nWhy this is the easy approach: each row multiplies the work by up to 9, so with m rows there are about 9ᵐ calls - fine for 4 rows, hopeless for 70. Notice also that `walk(2, 1, 2)` is recomputed from many different parents.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "24", sub: "exponential search · O(9ᵐ)" }],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized DFS",
      tagline: "The same recursion, but each (row, column A, column B) state is solved once and cached.",
      time: "O(m · n²)",
      space: "O(m · n²)",
      pseudocode: [
        "@lru_cache(None)",
        "def walk(r, c1, c2):",
        "    if r == m: return 0",
        "    gain = grid[r][c1] + (grid[r][c2] if c2 != c1 else 0)",
        "    best = 0",
        "    for d1 in (-1, 0, 1):",
        "        for d2 in (-1, 0, 1):",
        "            n1, n2 = c1 + d1, c2 + d2",
        "            if 0 <= n1 < n and 0 <= n2 < n:",
        "                best = max(best, walk(r + 1, n1, n2))",
        "    return gain + best",
        "return walk(0, 0, n - 1)",
      ],
      code: `from functools import lru_cache
def cherry_pickup(grid):
    m, n = len(grid), len(grid[0])
    @lru_cache(None)
    def walk(r, c1, c2):
        if r == m:
            return 0
        gain = grid[r][c1] + (grid[r][c2] if c2 != c1 else 0)
        best = 0
        for d1 in (-1, 0, 1):
            for d2 in (-1, 0, 1):
                n1, n2 = c1 + d1, c2 + d2
                if 0 <= n1 < n and 0 <= n2 < n:
                    best = max(best, walk(r + 1, n1, n2))
        return gain + best
    return walk(0, 0, n - 1)`,
      steps: [
        {
          title: "Same recursion, plus a cache",
          body:
            "Different paths of the two robots often lead to the same state `(r, c1, c2)` - for example both pairs `(1, 0, 1)` and `(1, 1, 2)` eventually need `(2, 1, 2)`. `@lru_cache` remembers each state's answer, so the second caller gets it for free.\n\nThere are at most `m · n²` states instead of 9ᵐ paths.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "cache", entries: [], emptyHint: "no states stored yet" },
            {
              kind: "vars",
              items: [
                { name: "states", value: "m · n² = 36 max" },
                { name: "path calls without cache", value: "≈ 9ᵐ" },
              ],
            },
          ],
        },
        {
          title: "walk(0, 0, 2): gain 4",
          body: "The first call is the start state. Its gain is `3 + 1 = 4`, and it then tries its children.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "0,0": "active", "0,2": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk", args: "r=0 · c1=0 · c2=2", state: "active" }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Descend into walk(1, 0, 1)",
          body:
            "The first legal move pair is `(0, 1)` on row 1. The recursion calls `walk(1, 0, 1)` and waits for it - a new frame goes on the stack.\n\nThe cache is still empty: nothing has returned yet.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "r=1 · c1=0 · c2=1", state: "active" },
                { name: "walk", args: "r=0 · c1=0 · c2=2", state: "waiting" },
              ],
            },
            { kind: "hash", label: "cache", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "walk(1, 0, 1): gain 7",
          body: "On row 1 the robots are at columns 0 and 1, different cells: `gain = 2 + 5 = 7`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7" },
          ],
        },
        {
          title: "walk(2, 1, 2): gain 10",
          body:
            "Following the best-looking child again: `walk(2, 1, 2)`. On row 2 the robots sit at columns 1 and 2, so `gain = 5 + 5 = 10`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "2,1": "active", "2,2": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "r=2 · c1=1 · c2=2", state: "active" },
                { name: "walk", args: "r=1 · c1=0 · c2=1", state: "waiting" },
                { name: "walk", args: "r=0 · c1=0 · c2=2", state: "waiting" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "5", result: "10" },
          ],
        },
        {
          title: "Row 3: best child gain 3",
          body:
            "From `(1, 2)` the last row offers six cells: gains 3, 3, 1, 2, 2, 1. The recursion takes the maximum, 3.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: {
                "3,0": "compare",
                "3,1": "compare",
                "3,2": "compare",
              },
            },
            { kind: "vars", items: [{ name: "child gains", value: "3, 3, 1, 2, 2, 1 → max 3", state: "found" }] },
          ],
        },
        {
          title: "walk(2, 1, 2) returns 13",
          body:
            "The bottom call finishes: `10 + 3 = 13`. Because of the cache, this result is stored under the key `(2, 1, 2)` - the frame pops and every future caller can reuse it.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "3", result: "13", verdict: "match" },
            {
              kind: "hash",
              label: "cache",
              entries: [{ key: "(2, 1, 2)", value: "13", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "r=2 · c1=1 · c2=2 → 13", state: "returning" },
                { name: "walk", args: "r=1 · c1=0 · c2=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "A repeat call hits the cache",
          body:
            "Later, `walk(1, 1, 2)` also needs the state `(2, 1, 2)`. The decorator checks the key before running any code: found 13, return it immediately.\n\nWithout the cache this whole subtree would be recomputed.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [{ key: "(2, 1, 2)", value: "13", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "r=2 · c1=1 · c2=2 → cache hit 13", state: "done" },
                { name: "walk", args: "r=1 · c1=1 · c2=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(1, 0, 1) returns 20",
          body:
            "Back in `walk(1, 0, 1)`: its gain 7 plus the best child 13 gives `7 + 13 = 20`. That value is cached too, and the frame returns.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "7", op: "+", right: "13", result: "20", verdict: "match" },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(2, 1, 2)", value: "13" },
                { key: "(1, 0, 1)", value: "20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return: 4 + 20 = 24",
          body:
            "The start's other children return 16, 18 and 19 - all smaller than 20. So `walk(0, 0, 2) = 4 + 20 = 24`.\n\nEach of the `m · n²` states is solved once with 9 transitions: `O(m · n²)` time, `O(m · n²)` space for the cache.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "20", result: "24", verdict: "match" },
            { kind: "answer", label: "return", value: "24", sub: "O(m · n²) time · O(m · n²) space" },
          ],
        },
      ],
    },
    {
      id: "two-robot-dp",
      name: "Two-robot DP (rolling rows)",
      tagline: "Fill dp[c1][c2] row by row: each pair of columns inherits the best of its 3 × 3 predecessor pairs.",
      time: "O(m · n²)",
      space: "O(n²)",
      pseudocode: [
        "dp = [[-1] * n for _ in range(n)]",
        "dp[0][n-1] = grid[0][0] + (grid[0][n-1] if n > 1 else 0)",
        "for r in 1..m-1:",
        "    nxt = [[-1] * n for _ in range(n)]",
        "    for c1 in 0..n-1:",
        "        for c2 in 0..n-1:",
        "            best = max(dp[p1][p2]) over valid p1 in c1±1, p2 in c2±1",
        "            if best < 0: continue",
        "            gain = grid[r][c1] + (grid[r][c2] if c2 != c1 else 0)",
        "            nxt[c1][c2] = best + gain",
        "    dp = nxt",
        "return max(max(row) for row in dp)",
      ],
      code: `def cherry_pickup(grid):
    m, n = len(grid), len(grid[0])
    dp = [[-1] * n for _ in range(n)]
    dp[0][n - 1] = grid[0][0] + (grid[0][n - 1] if n > 1 else 0)
    for r in range(1, m):
        nxt = [[-1] * n for _ in range(n)]
        for c1 in range(n):
            for c2 in range(n):
                best = -1
                for p1 in (c1 - 1, c1, c1 + 1):
                    for p2 in (c2 - 1, c2, c2 + 1):
                        if 0 <= p1 < n and 0 <= p2 < n:
                            best = max(best, dp[p1][p2])
                if best < 0:
                    continue
                gain = grid[r][c1] + (grid[r][c2] if c2 != c1 else 0)
                nxt[c1][c2] = best + gain
        dp = nxt
    return max(max(row) for row in dp)`,
      steps: [
        {
          title: "State: one column per robot",
          body:
            "`dp[c1][c2]` = the best total cherries when robot A is in column `c1` and robot B in column `c2` on the current row. `-1` means the pair is unreachable.\n\nOn row 0 the robots are at columns 0 and 2: `dp[0][2] = 3 + 1 = 4`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "0,0": "active", "0,2": "active" },
              caption: "row 0 seeds the DP",
            },
            {
              kind: "matrix",
              label: "dp (row 0)",
              rows: [
                [-1, -1, 4],
                [-1, -1, -1],
                [-1, -1, -1],
              ],
              states: { "0,2": "active" },
              caption: "row = robot A's column · column = robot B's column",
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "r = 1, (0, 1): read dp",
          body:
            "For each pair `(c1, c2)` on row 1 we look at the 3 × 3 block of predecessors `p1 ∈ c1±1`, `p2 ∈ c2±1`. For `(0, 1)` that is `p1 = 0` and `p2 ∈ {0, 1, 2}`.\n\nOnly `dp[0][2] = 4` is reachable - the maximum is 4.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp (row above)",
              rows: [
                [-1, -1, 4],
                [-1, -1, -1],
                [-1, -1, -1],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "found" },
              caption: "predecessors of (c1, c2) = (0, 1)",
            },
            {
              kind: "vars",
              items: [
                { name: "candidates", value: "-1, -1, 4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(0, 1): 4 + 7 = 11",
          body: "Row 1's gain for this pair is `grid[1][0] + grid[1][1] = 2 + 5 = 7`.\n\n`nxt[0][1] = 4 + 7 = 11`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "nxt[0][1]", left: "4", op: "+", right: "7", result: "11" },
          ],
        },
        {
          title: "(1, 1): shared cell → 5",
          body:
            "The same best predecessor 4 applies here. But both robots land on `(1, 1)`, so the gain is just 5 - the cherries of that cell count once.\n\n`nxt[1][1] = 4 + 5 = 9`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "1,1": "active" },
              caption: "both robots on the same cell",
            },
            { kind: "calc", label: "nxt[1][1]", left: "4", op: "+", right: "5", result: "9" },
          ],
        },
        {
          title: "(1, 2): 4 + 6 = 10",
          body: "Columns 1 and 2 are different cells: `gain = 5 + 1 = 6`, so `nxt[1][2] = 4 + 6 = 10`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 1, 1],
                [2, 5, 1],
                [1, 5, 5],
                [2, 1, 1],
              ],
              states: { "1,1": "active", "1,2": "active" },
            },
            { kind: "calc", label: "nxt[1][2]", left: "4", op: "+", right: "6", result: "10" },
          ],
        },
        {
          title: "Row 1 done: dp = nxt",
          body:
            "The full row-1 table is `(0,1) = 11`, `(0,2) = 7`, `(1,1) = 9`, `(1,2) = 10` - `(0,2)` comes from gain `2 + 1 = 3` - everything else stays unreachable. `dp = nxt` replaces the row above.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp (row 1)",
              rows: [
                [-1, 11, 7],
                [-1, 9, 10],
                [-1, -1, -1],
              ],
              states: { "0,1": "found", "0,2": "found", "1,1": "found", "1,2": "found" },
              caption: "one row of the table replaces the previous one",
            },
          ],
        },
        {
          title: "r = 2: (1, 2) → 21",
          body:
            "Predecessors of `(1, 2)` are `p1 ∈ {0, 1}`, `p2 ∈ {1, 2}`: values 11, 7, 9, 10 - the maximum is 11.\n\nGain on row 2: `5 + 5 = 10`, so `nxt[1][2] = 11 + 10 = 21`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dp (row above)",
              rows: [
                [-1, 11, 7],
                [-1, 9, 10],
                [-1, -1, -1],
              ],
              states: { "0,1": "compare", "0,2": "compare", "1,1": "compare", "1,2": "found" },
            },
            { kind: "vars", items: [{ name: "max(11, 7, 9, 10)", value: "11", state: "found" }] },
            { kind: "calc", label: "nxt[1][2]", left: "11", op: "+", right: "10", result: "21" },
          ],
        },
        {
          title: "r = 2: (2, 1) → 20",
          body:
            "Predecessors of `(2, 1)`: `p1 ∈ {1, 2}`, `p2 ∈ {0, 1, 2}` - only 9 and 10 are reachable, so the best is 10.\n\nGain `5 + 5 = 10` → `nxt[2][1] = 10 + 10 = 20`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp (row above)",
              rows: [
                [-1, 11, 7],
                [-1, 9, 10],
                [-1, -1, -1],
              ],
              states: { "1,1": "compare", "1,2": "compare" },
              caption: "only these two predecessors are reachable",
            },
            { kind: "calc", label: "nxt[2][1]", left: "10", op: "+", right: "10", result: "20" },
          ],
        },
        {
          title: "Row 2 done: dp = nxt",
          body:
            "After row 2 the table holds `(0,1) = 17`, `(0,2) = 17`, `(1,1) = 16`, `(1,2) = 21`, `(2,1) = 20`, `(2,2) = 15`. The best is 21 at `(1, 2)`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp (row 2)",
              rows: [
                [-1, 17, 17],
                [-1, 16, 21],
                [-1, 20, 15],
              ],
              states: { "1,2": "found" },
              caption: "21 is the best pair so far",
            },
          ],
        },
        {
          title: "r = 3: (0, 1) → 24",
          body:
            "Last row. Predecessors of `(0, 1)` are `p1 ∈ {0, 1}`, `p2 ∈ {0, 1, 2}`: 17, 17, 16, 21 - maximum 21.\n\nGain `2 + 1 = 3`, so `nxt[0][1] = 21 + 3 = 24`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dp (row above)",
              rows: [
                [-1, 17, 17],
                [-1, 16, 21],
                [-1, 20, 15],
              ],
              states: { "0,1": "compare", "0,2": "compare", "1,1": "compare", "1,2": "found" },
            },
            {
              kind: "matrix",
              label: "grid (row 3)",
              rows: [[2, 1, 1]],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "calc", label: "nxt[0][1]", left: "21", op: "+", right: "3", result: "24", verdict: "match" },
          ],
        },
        {
          title: "Return the best cell: 24",
          body:
            "The robots may finish in any columns, so the answer is the largest entry of the final table: `24`.\n\nEach row fills `n²` pairs from 9 predecessors: `O(m · n²)` time, and only two rows of the table are ever alive - `O(n²)` space.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dp (row 3)",
              rows: [
                [-1, 24, 24],
                [23, 22, 23],
                [23, 23, 22],
              ],
              states: { "0,1": "found", "0,2": "found" },
              caption: "two pairs tie at 24 - either one is optimal",
            },
            { kind: "answer", label: "return", value: "24", sub: "O(m · n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
