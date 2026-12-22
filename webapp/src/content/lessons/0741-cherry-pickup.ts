import type { Lesson } from "../../lib/types";

export const cherryPickup: Lesson = {
  question: 741,
  statement:
    "You are given an `n × n` grid where each cell is `0` (empty), `1` (a cherry) or `-1` (a thorn you cannot enter). Starting at `(0, 0)` you must walk to `(n-1, n-1)` moving only right or down, picking every cherry you step on (the cell then becomes empty), then walk back to `(0, 0)` moving only left or up, picking cherries again. Return the maximum number of cherries you can collect on the round trip, or 0 if no full round trip exists.",
  example: {
    input: "grid = [[0,1,-1],[1,0,-1],[1,1,1]]",
    output: "5",
    explanation: "Down-down-right-right collects 4 cherries; the way back picks (0,1) for a 5th.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "round-trip-dfs",
      name: "Round-trip brute force",
      tagline: "Walk forward, clear the cherries, walk back - trying every combination of the two paths.",
      time: "Exponential",
      space: "O(n)",
      pseudocode: [
        "walk(r, c, dr, dc, phase):",
        "    if out of grid or grid[r][c] == -1: return -1",
        "    picked = grid[r][c]; grid[r][c] = 0",
        "    if phase 0 and (r, c) is the corner: rest = walk(r, c, -1, -1, 1)",
        "    elif phase 1 and (r, c) is the start: rest = 0",
        "    else: rest = max(walk(r+dr, c), walk(r, c+dc))",
        "    grid[r][c] = picked",
        "    return picked + rest",
        "return max(walk(0, 0, 1, 1, 0), 0)",
      ],
      code: `def cherry_pickup(grid):
    n = len(grid)

    def walk(r, c, dr, dc, phase):
        if r < 0 or c < 0 or r >= n or c >= n or grid[r][c] == -1:
            return -1
        picked = grid[r][c]
        grid[r][c] = 0
        if phase == 0 and r == n - 1 and c == n - 1:
            rest = walk(r, c, -1, -1, 1)
        elif phase == 1 and r == 0 and c == 0:
            rest = 0
        else:
            rest = max(walk(r + dr, c, dr, dc, phase),
                       walk(r, c + dc, dr, dc, phase))
        grid[r][c] = picked
        return -1 if rest < 0 else picked + rest

    return max(walk(0, 0, 1, 1, 0), 0)`,
      steps: [
        {
          title: "One grid, two trips",
          body:
            "Forward trip: right and down from the top-left, collecting cherries. Backward trip: left and up from the bottom-right - but every cherry the forward trip took is gone, so the walk sets `grid[r][c] = 0` while it stands on a cell and restores it afterwards.\n\nThe recursion tries every forward path and, from the corner, every backward path. `phase` 0 means forward, 1 means backward.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "2,2": "compare", "0,2": "out", "1,2": "out" },
              caption: "start (0,0) → corner (2,2) → back to (0,0)",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "phase", value: "0 (forward)" },
              ],
            },
          ],
        },
        {
          title: "Forward path: down, down, right, right",
          body:
            "One forward path is `(0,0) → (1,0) → (2,0) → (2,1) → (2,2)`. It collects `1 + 1 + 1 + 1 = 4` cherries - the start has none.\n\nThe two branches `walk(r+dr, c)` and `walk(r, c+dc)` are compared with `max`, so every forward path gets scored.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "visited",
                "1,0": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "0,2": "out",
                "1,2": "out",
              },
              caption: "the cherries on this path are now 0",
            },
            {
              kind: "vars",
              items: [{ name: "picked forward", value: "1 + 1 + 1 + 1 = 4", state: "new" }],
            },
          ],
        },
        {
          title: "At the corner: turn around",
          body:
            "At `(2,2)` the condition `phase == 0 and (r, c) is the corner` is True, so the walk turns: `walk(r, c, -1, -1, 1)` re-enters the same cell in phase 1. Its cherry is already 0 - the forward trip took it.\n\n`dr, dc = -1, -1` means the moves become up and left.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "active",
                "0,2": "out",
                "1,2": "out",
              },
              caption: "(2,2) is worth 0 now - nothing left to pick here",
            },
            {
              kind: "vars",
              items: [
                { name: "phase", value: "0 → 1" },
                { name: "moves", value: "up / left" },
              ],
            },
          ],
        },
        {
          title: "Backward path picks (0,1)",
          body:
            "The return walk goes `(2,2) → (2,1) → (1,1) → (0,1) → (0,0)`. Those first cells were picked and are worth 0 now - but `(0,1)` still holds a cherry. So this round trip is `4 + 1 = 5`.\n\nWherever the return walk can branch, `max` again keeps the more profitable side.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "active",
                "0,1": "found",
                "1,1": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "0,2": "out",
                "1,2": "out",
              },
              caption: "backward path - only (0,1) still has a cherry",
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "forward + backward for this pair of paths",
            },
          ],
        },
        {
          title: "Back at the start: rest = 0",
          body:
            "When phase 1 reaches `(0,0)` the trip is complete: `rest = 0`. The frames then unwind, returning `picked + rest` and restoring `grid[r][c] = picked` - the grid must be intact for the next combination.\n\n`picked` at `(0,0)` is 0: the forward trip cleared it already.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,2": "out", "1,2": "out" },
              caption: "phase 1 at (0,0): the base case",
            },
            {
              kind: "vars",
              items: [
                { name: "phase", value: "1" },
                { name: "(r, c)", value: "(0, 0)" },
                { name: "rest", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A weaker pair scores only 4",
          body:
            "Not every pair of paths is as good. Forward `(0,0) → (1,0) → (1,1) → (2,1) → (2,2)` collects just `1 + 0 + 1 + 1 = 3`; the leftovers on the way back add 1 more. Candidate `4` is worse than `5`, so it is discarded.\n\nThis is why a greedy forward trip is not enough: the forward choice changes what the return trip can collect.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "0,2": "out",
                "1,2": "out",
              },
              caption: "this forward path leaves (0,1) and (2,0) for the way back",
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "4",
              result: "keep 5",
              verdict: "match",
              verdictText: "the exhaustive search keeps the maximum",
            },
          ],
        },
        {
          title: "Best round trip = 5",
          body:
            "After every forward × backward combination, the maximum is 5. The approach is correct but exponential: each trip has about `2^n` shapes and they are paired up.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: {
                "1,0": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "0,1": "found",
                "0,2": "out",
                "1,2": "out",
              },
              caption: "the 5 cherries of the best round trip",
            },
            { kind: "answer", label: "return", value: "5", sub: "exhaustive over every round trip" },
          ],
        },
      ],
    },
    {
      id: "memo-two-walkers",
      name: "Memoized two walkers",
      tagline: "Send both walkers at once and cache every (r1, c1, r2) state.",
      time: "O(n³)",
      space: "O(n³)",
      pseudocode: [
        "memo = {}",
        "collect(r1, c1, r2):",
        "    c2 = r1 + c1 - r2",
        "    if out of bounds or a thorn under either walker: return -1",
        "    if both walkers at (n-1, n-1): return grid[r1][c1]",
        "    if (r1, c1, r2) in memo: return memo[(r1, c1, r2)]",
        "    best = max of the four move pairs",
        "    here = grid[r1][c1] + (grid[r2][c2] if the walkers are on different cells)",
        "    memo[(r1, c1, r2)] = best + here (or -1 if every move failed)",
        "    return memo[(r1, c1, r2)]",
        "return max(collect(0, 0, 0), 0)",
      ],
      code: `def cherry_pickup(grid):
    n = len(grid)
    memo = {}

    def collect(r1, c1, r2):
        c2 = r1 + c1 - r2
        if min(r1, c1, r2, c2) < 0 or max(r1, c1, r2, c2) >= n:
            return -1
        if grid[r1][c1] == -1 or grid[r2][c2] == -1:
            return -1
        if r1 == c1 == n - 1:
            return grid[r1][c1]
        key = (r1, c1, r2)
        if key not in memo:
            best = max(collect(r1 + 1, c1, r2 + 1), collect(r1 + 1, c1, r2),
                       collect(r1, c1 + 1, r2 + 1), collect(r1, c1 + 1, r2))
            here = grid[r1][c1] + (grid[r2][c2] if r1 != r2 else 0)
            memo[key] = best + here if best >= 0 else -1
        return memo[key]

    return max(collect(0, 0, 0), 0)`,
      steps: [
        {
          title: "Reverse the return trip",
          body:
            "Walk the return trip backwards: it becomes a second walk from `(0,0)` to `(2,2)`, also moving down or right. Two walkers moving at the same time always sit on the same diagonal `k = r + c`, so `c2` is implied by `r1, c1, r2`: `c2 = r1 + c1 - r2`.\n\nA cherry is counted once, even when both walkers stand on the same cell.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,2": "out", "1,2": "out" },
              caption: "both walkers start together at (0,0)",
            },
            {
              kind: "vars",
              items: [
                { name: "walker A", value: "(0, 0)" },
                { name: "walker B", value: "(0, 0)" },
                { name: "diagonal k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First call: c2 = 0 + 0 − 0",
          body:
            "At the root call both walkers are at `(0,0)`, so `r1 = c1 = r2 = 0`. Compute the second walker's column before using it: `c2 = 0 + 0 − 0 = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,2": "out", "1,2": "out" },
            },
            { kind: "calc", label: "c2 = r1 + c1 − r2", left: "0 + 0", op: "−", right: "0", result: "0" },
          ],
        },
        {
          title: "Same cell: count once",
          body:
            "`r1 == r2` means the walkers share a cell. `here = grid[0][0] + 0 = 0` - adding the cherry twice would be wrong, so the second term is skipped.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,2": "out", "1,2": "out" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdictText: "same cell - the cherry counts once",
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "Branch: A down, B right",
          body:
            "The four move pairs are down/down, down/right, right/down, right/right. Take down/right: walker A moves to `(1,0)`, walker B to `(0,1)`.\n\nCompute `c2` first: `c2 = 1 + 0 − 0 = 1`, so B is indeed at `(0, 1)`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "1,0": "active", "0,1": "compare", "0,0": "visited", "0,2": "out", "1,2": "out" },
              caption: "A at (1,0), B at (0,1) - same diagonal k = 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect(1, 0, 0)", state: "active" },
                { name: "collect(0, 0, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "c2 = r1 + c1 − r2", left: "1 + 0", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "Different cells: 1 + 1",
          body:
            "The walkers no longer share a cell, so both cherries count: `here = grid[1][0] + grid[0][1] = 1 + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "1,0": "found", "0,1": "found", "0,0": "visited", "0,2": "out", "1,2": "out" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "different cells - both count" },
          ],
        },
        {
          title: "Deeper: memo[(2,0,1)] = 3",
          body:
            "Inside that branch, A goes to `(2,0)` and B to `(1,1)` (`c2 = 2 + 0 − 1 = 1`). Their value is `grid[2][0] + grid[1][1] = 1 + 0 = 1`.\n\nThe only move pair that avoids a thorn leads to `(2,1), (2,1)`, worth 2. So this state stores `2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "2,0": "active", "1,1": "compare", "2,1": "compare", "0,2": "out", "1,2": "out" },
              caption: "A at (2,0), B at (1,1)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect(2, 0, 1)", state: "active" },
                { name: "collect(1, 0, 0)", state: "waiting" },
                { name: "collect(0, 0, 0)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,1,2)", value: "2" },
                { key: "(2,0,1)", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "best child + here" },
          ],
        },
        {
          title: "Memo hit: return 2 instantly",
          body:
            "Another branch reaches the same state `(2,1,2)`. The key is already in `memo`, so the answer is returned without walking the subtree again - that is what turns an exponential search into `O(n³)`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,1,2)", value: "2", state: "found" },
                { key: "(2,0,1)", value: "3" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect(2, 1, 2)", args: "memo hit", state: "returning" },
                { name: "collect(1, 1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "work done", value: "none - just a dict lookup", state: "found" }],
            },
          ],
        },
        {
          title: "Unwind: collect(1,0,0) = 5",
          body:
            "Back at `(1,0,0)` the four move pairs are worth 3, -1, 2 and -1. `best = max(3, -1, 2, -1) = 3`, and `here = 2`, so the state is `3 + 2 = 5`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "1,0": "active", "0,1": "found", "2,0": "found", "1,1": "found", "0,2": "out", "1,2": "out" },
              caption: "every cherry this branch can reach",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(1,0,0)", value: "5", state: "new" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "best child + here",
            },
          ],
        },
        {
          title: "Root: best child is 5",
          body:
            "The root's four branches are worth 4, 5, 5 and 3; the maximum is 5 and `here = 0`. `max(5, 0) = 5` - the same answer as the exhaustive search, with every state solved only once.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "branches", value: "4, 5, 5, 3" },
                { name: "best", value: "5", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n³) time · O(n³) memo" },
          ],
        },
      ],
    },
    {
      id: "diagonal-dp",
      name: "Bottom-up diagonal DP",
      tagline: "Fill an n×n table diagonal by diagonal: dp[i][j] is the best pair of walkers ending at (i,k-i) and (j,k-j).",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "dp = n×n table of -1; dp[0][0] = grid[0][0]",
        "for k in 1..2(n-1):                  # both walkers are on diagonal k",
        "    for i in valid rows, descending: # 0 <= i, k-i < n",
        "        for j in i..valid rows, descending:  # i <= j",
        "            if grid[i][k-i] == -1 or grid[j][k-j] == -1:",
        "                dp[i][j] = -1; continue",
        "            cnt = grid[i][k-i] + (grid[j][k-j] if i != j else 0)",
        "            best = max over 4 predecessor pairs (ii,jj) of dp[ii][jj] (only dp >= 0)",
        "            dp[i][j] = best + cnt (or -1 if best is -1)",
        "return max(dp[n-1][n-1], 0)",
      ],
      code: `def cherry_pickup(grid):
    n = len(grid)
    dp = [[-1] * n for _ in range(n)]
    dp[0][0] = grid[0][0]
    for k in range(1, 2 * (n - 1) + 1):
        for i in reversed(range(max(0, k - n + 1), min(k + 1, n))):
            for j in reversed(range(i, min(k + 1, n))):
                if grid[i][k - i] == -1 or grid[j][k - j] == -1:
                    dp[i][j] = -1
                    continue
                cnt = grid[i][k - i]
                if i != j:
                    cnt += grid[j][k - j]
                best = -1
                for di, dj in ((0, 0), (-1, 0), (0, -1), (-1, -1)):
                    ii, jj = i + di, j + dj
                    if ii >= 0 and jj >= 0 and dp[ii][jj] >= 0:
                        best = max(best, dp[ii][jj] + cnt)
                dp[i][j] = best
    return max(dp[n - 1][n - 1], 0)`,
      steps: [
        {
          title: "One diagonal at a time",
          body:
            "`dp[i][j]` = the best total when walker A ends at `(i, k-i)` and walker B at `(j, k-j)`, after both have taken `k` steps. Both walkers always share the same diagonal, so a whole layer is indexed by `k`.\n\nEvery entry starts at -1: no valid pair of paths yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,2": "out", "1,2": "out" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [-1, -1, -1],
                [-1, -1, -1],
                [-1, -1, -1],
              ],
              caption: "dp[i][j] = best pair ending on (i, k-i) and (j, k-j)",
            },
          ],
        },
        {
          title: "Seed: dp[0][0] = 0",
          body:
            "At `k = 0` both walkers stand on `(0,0)`: `dp[0][0] = grid[0][0] = 0`. Every later layer grows from this seed.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,0": "found", "0,2": "out", "1,2": "out" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, -1, -1],
                [-1, -1, -1],
                [-1, -1, -1],
              ],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "k = 1: both walkers add 1 + 1",
          body:
            "On diagonal 1 the possible cells are `(0,1)` and `(1,0)`. For `i = 0, j = 1` the walkers stand on different cells, so both cherries count: `cnt = grid[0][1] + grid[1][0] = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,1": "active", "1,0": "active", "0,0": "visited", "0,2": "out", "1,2": "out" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "different cells - both count" },
          ],
        },
        {
          title: "k = 1: best predecessor 0 → dp = 2",
          body:
            "The four predecessor pairs are `(0,1)`, `(-1,1)`, `(0,0)` and `(-1,-1)`. Only `dp[0][0] = 0` exists, so `best = 0` and `dp[0][1] = 0 + 2 = 2`.\n\nThe layer also fills `dp[1][1] = 1`, and after this cell it overwrites `dp[0][0]` with 1.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                [0, -1, -1],
                [-1, 1, -1],
                [-1, -1, -1],
              ],
              states: { "0,1": "active", "0,0": "compare" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2", verdictText: "best predecessor + cnt" },
          ],
        },
        {
          title: "k = 2: same cell counts once",
          body:
            "`i = j = 2`: both walkers are at `(2,0)`. The cherry `1` is counted once: `cnt = 1`, not 2.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "2,0": "active", "0,2": "out", "1,2": "out" },
              caption: "both walkers on (2,0)",
            },
            {
              kind: "vars",
              items: [
                { name: "i == j", value: "yes" },
                { name: "cnt", value: "1 (counted once)" },
              ],
            },
          ],
        },
        {
          title: "dp[2][2] = 1 + 1 = 2",
          body:
            "Only `dp[1][1] = 1` is a valid predecessor - the other three entries are still -1. So `best = 1` and `dp[2][2] = 1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, -1],
                [-1, 1, -1],
                [-1, -1, 2],
              ],
              states: { "2,2": "active", "1,1": "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "k = 2: different cells: 0 + 1",
          body:
            "Now `i = 1, j = 2`: A at `(1,1)` (value 0), B at `(2,0)` (value 1). `c2 = k − j = 2 − 2 = 0` comes from the diagonal, not from guessing.\n\n`cnt = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "1,1": "active", "2,0": "active", "0,2": "out", "1,2": "out" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "dp[1][2] = 2 + 1 = 3",
          body:
            "Predecessors of `(1,2)`: `dp[1][2] = -1`, `dp[0][2] = -1`, `dp[1][1] = 1`, `dp[0][1] = 2`. The best is 2, so `dp[1][2] = 2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, -1],
                [-1, 1, 3],
                [-1, -1, 2],
              ],
              states: { "1,2": "active", "0,1": "compare", "1,1": "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "A thorn kills the entry",
          body:
            "`i = 0` puts walker A on `(0,2)` - a thorn. `dp[0][2]` is set to -1 and the layer skips it with `continue`. Row 0 of the table is now all -1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "0,2": "out", "1,2": "out" },
              caption: "grid[0][2] is a thorn",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [-1, -1, -1],
                [-1, 2, 3],
                [-1, -1, 2],
              ],
              states: { "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "grid[0][2]", value: "-1", state: "muted" },
                { name: "dp[0][2]", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 3: 3 + 1 = 4",
          body:
            "Both walkers are at `(2,1)` - one cherry, counted once. Predecessors are `dp[2][2] = 2`, `dp[1][2] = 3`, `dp[2][1] = -1`, `dp[1][1] = 2`. The best is 3, so `dp[2][2] = 3 + 1 = 4`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "2,1": "active", "0,2": "out", "1,2": "out" },
            },
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                [-1, -1, -1],
                [-1, 2, 3],
                [-1, -1, 2],
              ],
              states: { "2,2": "active", "1,2": "compare", "1,1": "compare" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "max predecessor + cnt" },
          ],
        },
        {
          title: "k = 4: dp[2][2] = 4 + 1 = 5",
          body:
            "The last diagonal has a single cell `(2,2)`. The only predecessor is `dp[2][2] = 4`, plus the cherry 1, so `dp[2][2] = 5`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, -1],
                [1, 0, -1],
                [1, 1, 1],
              ],
              states: { "2,2": "active", "0,2": "out", "1,2": "out" },
            },
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                [-1, -1, -1],
                [-1, -1, -1],
                [-1, -1, 4],
              ],
              states: { "2,2": "active" },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdict: "match" },
          ],
        },
        {
          title: "Return max(5, 0) = 5",
          body:
            "The corner entry holds the best pair of paths: 5 cherries. `max(dp[n-1][n-1], 0)` turns the all -1 table of an impossible grid into 0.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [-1, -1, -1],
                [-1, -1, -1],
                [-1, -1, 5],
              ],
              states: { "2,2": "found" },
            },
            {
              kind: "calc",
              left: "5",
              op: "max",
              right: "0",
              result: "5",
              verdict: "match",
              verdictText: "dp[n-1][n-1] = 5",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
