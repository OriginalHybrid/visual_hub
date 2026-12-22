import type { Lesson } from "../../lib/types";

export const outOfBoundaryPaths: Lesson = {
  question: 576,
  statement:
    "A ball sits at `(startRow, startColumn)` on an `m × n` grid. In one move it can go up, down, left or right; a move that takes it outside the grid counts as one path. Return the number of paths that move the ball out of the grid in **at most** `maxMove` moves, modulo `10^9 + 7`.",
  example: {
    input: "m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0",
    output: "6",
    explanation:
      "From the corner (0,0): 2 paths leave in 1 move (up, left) and 4 leave in 2 moves - step to (1,0) or (0,1), then each has 2 ways out.",
  },
  tags: ["Dynamic Programming", "Recursion", "Matrix"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Walk every path. Each time a step leaves the grid, count it and stop that branch.",
      time: "O(4^maxMove)",
      space: "O(maxMove)",
      pseudocode: [
        "count(r, c, moves_left):",
        "    if (r, c) is outside the grid: return 1",
        "    if moves_left == 0: return 0",
        "    up    = count(r-1, c, moves_left-1)",
        "    down  = count(r+1, c, moves_left-1)",
        "    left  = count(r, c-1, moves_left-1)",
        "    right = count(r, c+1, moves_left-1)",
        "    return up + down + left + right",
        "return count(start_row, start_col, max_move)",
      ],
      code: `def find_paths(m, n, max_move, start_row, start_col):
    def count(r, c, moves_left):
        if r < 0 or r >= m or c < 0 or c >= n:
            return 1
        if moves_left == 0:
            return 0
        up = count(r - 1, c, moves_left - 1)
        down = count(r + 1, c, moves_left - 1)
        left = count(r, c - 1, moves_left - 1)
        right = count(r, c + 1, moves_left - 1)
        return up + down + left + right
    return count(start_row, start_col, max_move) % (10**9 + 7)`,
      steps: [
        {
          title: "Ball at (0,0), two moves",
          body:
            "A path ends the moment the ball steps outside the grid - that step is counted, then the ball stops. With `maxMove = 2` we add up every exit over paths of length 1 and 2.\n\nThe helper `count(r, c, moves_left)` asks: from `(r, c)`, with `moves_left` moves, how many exits are there?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "active" },
              caption: "m = 2 · n = 2 · ball at (0, 0) · maxMove = 2",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "count(0, 0, 2)", args: "r = 0 · c = 0 · moves_left = 2", state: "active" }] },
          ],
        },
        {
          title: "Up from (0,0) leaves the grid",
          body:
            "The first branch is up: `(r - 1, c) = (-1, 0)`. Compute the check before returning anything: `-1 < 0`, so the cell is outside - the ball escaped and this branch is worth **1** path.\n\nNotice the order: the outside check runs before the `moves_left == 0` check, so leaving on the very last move still counts.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "r − 1 = −1", op: "<", right: "0", result: "1 path" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(-1, 0, 1)", args: "outside → returns 1", state: "returning" },
                { name: "count(0, 0, 2)", args: "waiting on up", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Down: dive into (1,0)",
          body:
            "Back at the root, the next branch is down: `count(1, 0, 1)`. This cell is inside the grid and `moves_left = 1 ≠ 0`, so it does not return yet - it has to explore its own four directions first.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "visited", "1,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1, 0, 1)", args: "r = 1 · c = 0 · moves_left = 1", state: "active" },
                { name: "count(0, 0, 2)", args: "waiting on down", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (1,0): 0 + 1 + 1 + 0 = 2",
          body:
            "From `(1,0)` with one move left: up `(0,0)` is inside, down `(2,0)` is out, left `(1,-1)` is out, right `(1,1)` is inside.\n\nThe two outside branches count 1 each. The two inside neighbours are called with `moves_left = 0` and return 0 - no moves left, still inside. So `(1,0)` returns `0 + 1 + 1 + 0 = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "1,0": "active", "0,0": "compare", "1,1": "compare" },
            },
            {
              kind: "vars",
              label: "four branches",
              items: [
                { name: "up (0,0)", value: "inside · 0 moves → 0" },
                { name: "down (2,0)", value: "outside → 1", state: "found" },
                { name: "left (1,−1)", value: "outside → 1", state: "found" },
                { name: "right (1,1)", value: "inside · 0 moves → 0" },
              ],
            },
            { kind: "calc", left: "0 + 1", op: "+", right: "1 + 0", result: "2" },
          ],
        },
        {
          title: "Left from the root also exits → 1",
          body:
            "The root's third branch is left: `(0, -1)` is outside as well, so it contributes another 1. Up gave 1, down gave 2, left gives 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "c − 1 = −1", op: "<", right: "0", result: "1 path" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(0, -1, 1)", args: "outside → returns 1", state: "returning" },
                { name: "count(0, 0, 2)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right: (0,1) returns 2",
          body:
            "The last branch is right: `count(0, 1, 1)`. Same story as `(1,0)`: up and right are outside (1 each), down `(1,1)` and left `(0,0)` are inside with no moves left (0 each) → `1 + 0 + 0 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "compare", "0,1": "active", "1,1": "visited" },
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "0 + 1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(0, 1, 1)", args: "summing its four branches", state: "active" },
                { name: "count(0, 0, 2)", args: "waiting on right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: 1 + 2 + 1 + 2 = 6",
          body:
            "Now the root adds its four branch results: up 1, down 2, left 1, right 2 → `1 + 2 + 1 + 2 = 6`. Return 6.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Every path is walked",
            text: "The same state is recomputed from every parent that reaches it, and each call forks 4 ways: the work grows like 4^maxMove. For maxMove = 50 that is about 10^30 calls.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "calc", left: "1 + 2", op: "+", right: "1 + 2", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "2 exits in 1 move + 4 exits in 2 moves" },
          ],
        },
      ],
    },
    {
      id: "memo-dfs",
      name: "Recursion + memo",
      tagline: "Same recursion, but every (cell, moves_left) answer is cached - the second visit is free.",
      time: "O(m·n·maxMove)",
      space: "O(m·n·maxMove)",
      pseudocode: [
        "memo = {}",
        "count(r, c, moves_left):",
        "    if (r, c) is outside the grid: return 1",
        "    if moves_left == 0: return 0",
        "    if (r, c, moves_left) in memo: return memo[(r, c, moves_left)]",
        "    up = count(r-1, c, moves_left-1)    # and down, left, right",
        "    memo[(r, c, moves_left)] = (up + down + left + right) % MOD",
        "    return memo[(r, c, moves_left)]",
        "return count(start_row, start_col, max_move)",
      ],
      code: `def find_paths(m, n, max_move, start_row, start_col):
    MOD = 10**9 + 7
    memo = {}
    def count(r, c, moves_left):
        if r < 0 or r >= m or c < 0 or c >= n:
            return 1
        if moves_left == 0:
            return 0
        if (r, c, moves_left) in memo:
            return memo[(r, c, moves_left)]
        up = count(r - 1, c, moves_left - 1)
        down = count(r + 1, c, moves_left - 1)
        left = count(r, c - 1, moves_left - 1)
        right = count(r, c + 1, moves_left - 1)
        memo[(r, c, moves_left)] = (up + down + left + right) % MOD
        return memo[(r, c, moves_left)]
    return count(start_row, start_col, max_move)`,
      steps: [
        {
          title: "Cache every solved state",
          body:
            "`count(r, c, moves_left)` is asked the same question many times, from different parents. Store each finished result in `memo[(r, c, moves_left)]` and return it immediately on the next request.\n\nTo make the repeats visible we trace the same 2×2 grid with `maxMove = 3` - with the official `maxMove = 2` the answer is 6.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "active" },
              caption: "same grid · maxMove = 3",
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "(r, c, moves_left) → exits" },
            { kind: "frames", label: "call stack", frames: [{ name: "count(0, 0, 3)", args: "moves_left = 3", state: "active" }] },
          ],
        },
        {
          title: "Descend: (1,0,2) asks its up neighbour",
          body:
            "Depth-first order again: from `(0,0,3)` the down branch leads to `(1,0,2)`, and its first child is up `(0,0,1)`. Nothing is cached yet, so this new call has to be solved.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "1,0": "active", "0,0": "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(0, 0, 1)", args: "from (1,0,2) · up", state: "active" },
                { name: "count(1, 0, 2)", args: "waiting on up", state: "waiting" },
                { name: "count(0, 0, 3)", args: "waiting on down", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0,0,1) = 1 + 0 + 1 + 0 = 2",
          body:
            "From `(0,0)` with one move: up and left are outside (1 each), down `(1,0)` and right `(0,1)` are inside with 0 moves left (0 each). Sum `1 + 0 + 1 + 0 = 2`.\n\nThe result is written to `memo[(0,0,1)] = 2` before returning.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "1 + 0",
              result: "2",
            },
            { kind: "hash", label: "memo", entries: [{ key: "(0,0,1)", value: "2", state: "new" }] },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "(1,1,1) = 0 + 1 + 0 + 1 = 2",
          body:
            "The next unfinished state is `(1,1,1)`: up `(0,1)` and left `(1,0)` are inside with 0 moves (0 each), down `(2,1)` and right `(1,2)` are outside (1 each) → `0 + 1 + 0 + 1 = 2`.\n\nStored as `memo[(1,1,1)] = 2`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "0 + 1", op: "+", right: "0 + 1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0,0,1)", value: "2" },
                { key: "(1,1,1)", value: "2", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "1,1": "found" },
            },
          ],
        },
        {
          title: "(1,0,2) = 2 + 1 + 1 + 2 = 6",
          body:
            "Now `(1,0,2)` can finish: up `(0,0,1)` is 2, down `(2,0,1)` is 1, left `(1,-1,1)` is 1, right `(1,1,1)` is 2 → `2 + 1 + 1 + 2 = 6`.\n\nStored as `memo[(1,0,2)] = 6`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2 + 1", op: "+", right: "1 + 2", result: "6" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0,0,1)", value: "2" },
                { key: "(1,1,1)", value: "2" },
                { key: "(1,0,2)", value: "6", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "1,0": "found" },
            },
          ],
        },
        {
          title: "(0,1,2) asks for (1,1,1) → hit",
          body:
            "The root's right child is `(0,1,2)`. Its down neighbour is `(1,1,1)` - already solved as 2. The lookup finds the key and returns 2 without exploring anything.\n\nThat is the whole point: the second visit costs O(1).",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0,0,1)", value: "2" },
                { key: "(1,1,1)", value: "2", state: "found" },
                { key: "(1,0,2)", value: "6" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1, 1, 1)", args: "memo hit → returns 2", state: "returning" },
                { name: "count(0, 1, 2)", args: "r = 0 · c = 1 · moves_left = 2", state: "active" },
                { name: "count(0, 0, 3)", args: "waiting on right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "And (0,0,1) is a hit too",
          body:
            "`(0,1,2)` also asks its left neighbour `(0,0,1)` - cached as 2 as well. Two subtrees skipped in a row.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0,0,1)", value: "2", state: "found" },
                { key: "(1,1,1)", value: "2" },
                { key: "(1,0,2)", value: "6" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(0, 0, 1)", args: "memo hit → returns 2", state: "returning" },
                { name: "count(0, 1, 2)", args: "r = 0 · c = 1 · moves_left = 2", state: "active" },
                { name: "count(0, 0, 3)", args: "waiting on right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0,1,2) = 1 + 2 + 2 + 1 = 6",
          body:
            "With both hits: up `(-1,1,1)` is 1 (outside), down 2, left 2, right `(0,2,1)` is 1 (outside) → `1 + 2 + 2 + 1 = 6`. Stored as `memo[(0,1,2)] = 6`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1 + 2", op: "+", right: "2 + 1", result: "6" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0,0,1)", value: "2" },
                { key: "(1,1,1)", value: "2" },
                { key: "(1,0,2)", value: "6" },
                { key: "(0,1,2)", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root: 1 + 6 + 1 + 6 = 14",
          body:
            "Finally `(0,0,3)`: up 1, down 6, left 1, right 6 → `1 + 6 + 1 + 6 = 14`. Each of the m·n·(maxMove+1) states is solved at most once, so the memo turns 4^k calls into a table of size m·n·k.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "1 + 6", op: "+", right: "1 + 6", result: "14" },
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(0,0,1)", value: "2" },
                { key: "(1,1,1)", value: "2" },
                { key: "(1,0,2)", value: "6" },
                { key: "(0,1,2)", value: "6" },
              ],
            },
            { kind: "answer", label: "return", value: "14", sub: "for maxMove = 3 · with maxMove = 2 the answer is 6" },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table forward: dp[k][cell] = exits with at most k moves, built from the layer below.",
      time: "O(maxMove·m·n)",
      space: "O(m·n)",
      pseudocode: [
        "prev = grid of zeros            # dp[0]",
        "for k in 1..max_move:",
        "    curr = grid of zeros",
        "    for each cell (r, c):",
        "        total = 0",
        "        for each direction (dr, dc):",
        "            if the neighbour is outside: total += 1",
        "            else: total += prev[neighbour]",
        "        curr[r][c] = total % MOD",
        "    prev = curr",
        "return prev[start_row][start_col]",
      ],
      code: `def find_paths(m, n, max_move, start_row, start_col):
    MOD = 10**9 + 7
    prev = [[0] * n for _ in range(m)]
    for k in range(1, max_move + 1):
        curr = [[0] * n for _ in range(m)]
        for r in range(m):
            for c in range(n):
                total = 0
                for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < m and 0 <= nc < n:
                        total += prev[nr][nc]
                    else:
                        total += 1
                curr[r][c] = total % MOD
        prev = curr
    return prev[start_row][start_col]`,
      steps: [
        {
          title: "dp[k][cell] = exits within k moves",
          body:
            "Flip the recursion around: instead of walking paths, fill a table forward. `dp[k][r][c]` = number of ways to leave the grid from `(r, c)` using **at most** k moves.\n\n`k = 0` means no move left - every cell is 0, because the ball cannot exit without moving. Only the previous layer is ever read, so two grids suffice.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "prev = dp[0]",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "active" },
              caption: "no moves → no exits",
            },
            { kind: "vars", items: [{ name: "m", value: "2" }, { name: "n", value: "2" }, { name: "maxMove", value: "2" }] },
          ],
        },
        {
          title: "k = 1, (0,0): up and left step out",
          body:
            "For `(0,0)` the inner loop checks four directions. Up `(-1,0)` and left `(0,-1)` are outside the grid, and each outside direction adds **1** to the total - that move itself is a finished path.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "prev = dp[0]",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              label: "direction check",
              items: [
                { name: "up (0,0) → (−1,0)", value: "outside → +1", state: "found" },
                { name: "left (0,0) → (0,−1)", value: "outside → +1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Down and right: inside, worth 0",
          body:
            "The other two directions stay inside: down `(1,0)` and right `(0,1)`. Their values come from the layer below, `prev[1][0] = 0` and `prev[0][1] = 0` - with no moves left nothing can exit from there.\n\nSo the running total is `1 + 0 + 1 + 0 = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "prev = dp[0]",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "active", "1,0": "compare", "0,1": "compare" },
            },
            {
              kind: "vars",
              label: "four directions",
              items: [
                { name: "up", value: "1 (outside)" },
                { name: "down", value: "0 (prev)" },
                { name: "left", value: "1 (outside)" },
                { name: "right", value: "0 (prev)" },
              ],
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "1 + 0", result: "2" },
          ],
        },
        {
          title: "Write dp[1][0][0] = 2",
          body:
            "The sum is stored: `curr[0][0] = 2`. Every cell of this layer is a corner of the 2×2 grid with exactly two outside sides and two inside neighbours worth 0, so the whole layer is 2.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "curr = dp[1]",
              rows: [
                [2, 2],
                [2, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "k = 2, (0,0): neighbours now hold 2",
          body:
            "One more move is available, so the inside neighbours matter: down `prev[1][0] = 2` and right `prev[0][1] = 2` - each of those cells already knows 2 ways out in its remaining move. Up and left are still outside, worth 1 each.\n\nGather before adding: up 1, down 2, left 1, right 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "prev = dp[1]",
              rows: [
                [2, 2],
                [2, 2],
              ],
              states: { "0,0": "active", "1,0": "compare", "0,1": "compare" },
            },
            {
              kind: "vars",
              label: "four directions",
              items: [
                { name: "up", value: "1 (outside)" },
                { name: "down", value: "2 (prev)", state: "active" },
                { name: "left", value: "1 (outside)" },
                { name: "right", value: "2 (prev)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Sum: 1 + 2 + 1 + 2 = 6",
          body:
            "Add the four terms: `1 + 2 + 1 + 2 = 6`, and write `curr[0][0] = 6`. The same computation fills the rest of the layer - every cell of `dp[2]` is 6.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1 + 2", op: "+", right: "1 + 2", result: "6" },
            {
              kind: "matrix",
              label: "curr = dp[2]",
              rows: [
                [6, 6],
                [6, 6],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "prev = curr: keep only the last layer",
          body:
            "After the k-th pass the new layer replaces the old one: `prev = curr`. Any earlier layer can never be read again, which is why the table collapses to O(m·n) memory while keeping O(maxMove·m·n) time.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "prev = dp[2]",
              rows: [
                [6, 6],
                [6, 6],
              ],
              states: { "0,0": "active" },
            },
          ],
        },
        {
          title: "Return prev[0][0] = 6",
          body:
            "All `maxMove` layers are done, so `prev` holds `dp[maxMove]`. Read the start cell: 6 - exactly the count the recursion produced, without walking a single path twice.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "prev = dp[2]",
              rows: [
                [6, 6],
                [6, 6],
              ],
              states: { "0,0": "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(maxMove·m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
