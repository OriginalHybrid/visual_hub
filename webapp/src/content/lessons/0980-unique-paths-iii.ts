import type { Lesson } from "../../lib/types";

export const uniquePathsIII: Lesson = {
  question: 980,
  statement:
    "You are given an `m × n` grid where `1` marks the start, `2` the end, `0` a walkable cell and `-1` a wall. Return the number of walks from the start to the end that move only up, down, left or right and pass through every walkable cell exactly once.",
  example: {
    input: "grid = [[1,0,0,0],[0,0,0,0],[0,0,2,-1]]",
    output: "2",
    explanation:
      "There are 11 walkable cells, so each valid walk is a Hamiltonian path over all of them from (0,0) to (2,2). Exactly two exist.",
  },
  tags: ["Array", "Backtracking", "Bit Manipulation", "Matrix"],
  approaches: [
    {
      id: "plain-backtracking",
      name: "Plain backtracking",
      tagline: "Walk every self-avoiding route and only count it at the end if all cells were used.",
      time: "O(4^(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "def unique_paths_iii(grid):",
        "    free = number of cells that are not -1",
        "    start, end = the cells holding 1 and 2",
        "    visited = {start}",
        "    def dfs(r, c):",
        "        if (r, c) == end:",
        "            return 1 if len(visited) == free else 0",
        "        total = 0",
        "        for each neighbour (nr, nc) in right, down, left, up:",
        "            if inside and grid[nr][nc] != -1 and (nr, nc) not in visited:",
        "                visited.add((nr, nc))",
        "                total += dfs(nr, nc)",
        "                visited.remove((nr, nc))",
        "        return total",
        "    return dfs(start)",
      ],
      code: `def unique_paths_iii(grid):
    m, n = len(grid), len(grid[0])
    free = sum(v != -1 for row in grid for v in row)
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 1: start = (r, c)
            elif grid[r][c] == 2: end = (r, c)
    visited = {start}
    def dfs(r, c):
        if (r, c) == end:
            return int(len(visited) == free)
        total = 0
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] != -1 and (nr, nc) not in visited:
                visited.add((nr, nc))
                total += dfs(nr, nc)
                visited.remove((nr, nc))
        return total
    return dfs(start[0], start[1])`,
      steps: [
        {
          title: "Map the board",
          body:
            "The grid holds four kinds of numbers: `1` start, `2` end, `0` free, `-1` wall. A valid walk starts at `(0,0)`, finishes at `(2,2)` and touches **every** non-wall cell exactly once - here `11` cells.\n\nSo first count the free cells and locate both special cells; `visited` will then track the current walk.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "active", "2,2": "found", "2,3": "out" },
              caption: "1 = start · 2 = end · -1 = wall",
            },
            {
              kind: "vars",
              items: [
                { name: "free", value: "11" },
                { name: "start", value: "(0, 0)" },
                { name: "end", value: "(2, 2)" },
              ],
            },
          ],
        },
        {
          title: "Enter the start: dfs(0, 0)",
          body:
            "The start is placed in `visited` before the first call, so the walk can never step back onto it.\n\n`visited` = {(0, 0)} - one cell used.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "2,2": "found", "2,3": "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "1 cell used", state: "active" }],
            },
          ],
        },
        {
          title: "Right first: check (0, 1)",
          body:
            "Directions are tried right, down, left, up. For the neighbour `(0, 1)` three guards run in order: inside the grid? `grid[0][1] != -1`? not already visited?\n\nCompute each: row 0 is in range, column 1 is in range, the value is `0` (not a wall) and `(0, 1)` is not in `visited`. All pass.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "compare", "2,2": "found", "2,3": "out" },
            },
            {
              kind: "hash",
              label: "guards for (0, 1)",
              entries: [
                { key: "inside grid", value: "yes" },
                { key: "grid[0][1] != -1", value: "0 != -1 · yes" },
                { key: "(0, 1) in visited", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mark (0, 1) and recurse",
          body:
            "The guards passed, so `(0, 1)` joins `visited` and `dfs(0, 1)` starts. The parent frame pauses until the child returns.\n\nTwo cells are used now.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "2,2": "found", "2,3": "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1)", args: "2 cells used", state: "active" },
                { name: "dfs(0, 0)", args: "waiting on the right branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Top row runs to (0, 3)",
          body:
            "The same guards succeed for `(0, 2)` and `(0, 3)`: four cells are visited. At `(0, 3)` going right would mean column 4 - outside a 4-column grid - so the next direction tried is down.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "active", "2,2": "found", "2,3": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(visited)", value: "4" },
                { name: "next from (0, 3)", value: "down (right is outside)" },
              ],
            },
          ],
        },
        {
          title: "(2, 3) is a wall → skip",
          body:
            "From `(1, 3)` going down reaches `(2, 3)`: inside the grid, but `grid[2][3] = -1`. The guard fails and nothing is marked - the wall is never entered.\n\nThe next direction, left, leads on to `(1, 2)`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "1,3": "active", "2,2": "found", "2,3": "compare" },
            },
            {
              kind: "hash",
              label: "guards for (2, 3)",
              entries: [
                { key: "inside grid", value: "yes" },
                { key: "grid[2][3] != -1", value: "-1 · no", state: "muted" },
                { key: "verdict", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "End reached with 9 cells → 0",
          body:
            "The walk snakes back left along row 1 and down, and eventually stands on the end `(2, 2)` - but only 9 cells were used. `len(visited) == free` is false, so this branch returns 0.\n\nAn earlier attempt ended with 7 cells; reaching the end early is never a win.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,3": "visited",
                "1,2": "visited",
                "1,1": "visited",
                "2,1": "visited",
                "2,2": "compare",
                "2,3": "out",
              },
            },
            {
              kind: "calc",
              label: "len(visited) == free",
              left: "9",
              op: "≠",
              right: "11",
              result: "0",
              verdict: "too-small",
              verdictText: "9 < 11 → not a full walk",
            },
          ],
        },
        {
          title: "A full walk: 11 = 11 → 1",
          body:
            "One branch covers all eleven cells and lands exactly on the end: `(0,0)→(0,1)→(0,2)→(0,3)→(1,3)→(1,2)→(1,1)→(1,0)→(2,0)→(2,1)→(2,2)`.\n\nThe length check passes, so the branch returns 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "out",
              },
            },
            {
              kind: "calc",
              label: "len(visited) == free",
              left: "11",
              op: "=",
              right: "11",
              result: "1",
              verdict: "match",
              verdictText: "every walkable cell used → count it",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Unwinding continues and one more full walk is found - the mirror route hugging the left edge: `(0,0)→(1,0)→(2,0)→(2,1)→(1,1)→(0,1)→(0,2)→(0,3)→(1,3)→(1,2)→(2,2)`. So `dfs(0, 0)` returns 1 + 1 = 2.\n\nEvery self-avoiding walk was tried: correct, but exponential.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid · second walk",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "out",
              },
            },
            { kind: "answer", label: "return", value: "2", sub: "1 + 1 full walks" },
          ],
        },
      ],
    },
    {
      id: "backtracking-remaining",
      name: "Backtracking with remaining count",
      tagline: "Carry the number of cells still to visit in the call itself and check it the moment you reach the end.",
      time: "O(4^(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "def unique_paths_iii(grid):",
        "    remaining = (number of cells not -1) - 1     # the start is already used",
        "    start, end = the cells holding 1 and 2",
        "    visited = {start}",
        "    def dfs(r, c, remaining):",
        "        if (r, c) == end:",
        "            return 1 if remaining == 0 else 0",
        "        total = 0",
        "        for each neighbour (nr, nc) in right, down, left, up:",
        "            if inside and grid[nr][nc] != -1 and (nr, nc) not in visited:",
        "                visited.add((nr, nc))",
        "                total += dfs(nr, nc, remaining - 1)",
        "                visited.remove((nr, nc))",
        "        return total",
        "    return dfs(start[0], start[1], remaining)",
      ],
      code: `def unique_paths_iii(grid):
    m, n = len(grid), len(grid[0])
    remaining = sum(v != -1 for row in grid for v in row) - 1
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 1: start = (r, c)
            elif grid[r][c] == 2: end = (r, c)
    visited = {start}
    def dfs(r, c, remaining):
        if (r, c) == end:
            return int(remaining == 0)
        total = 0
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] != -1 and (nr, nc) not in visited:
                visited.add((nr, nc))
                total += dfs(nr, nc, remaining - 1)
                visited.remove((nr, nc))
        return total
    return dfs(start[0], start[1], remaining)`,
      steps: [
        {
          title: "remaining = 11 − 1 = 10",
          body:
            "Same walk, different bookkeeping: instead of recounting a set at the end, pass down how many cells are **still** to visit. The start is already used, so `remaining = 11 - 1 = 10`.\n\nA completed Hamiltonian walk is exactly `remaining == 0` at the end cell.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "active", "2,2": "found", "2,3": "out" },
            },
            { kind: "calc", label: "remaining", left: "11", op: "−", right: "1", result: "10" },
          ],
        },
        {
          title: "Dive right: remaining drops to 9",
          body:
            "Stepping onto `(0, 1)` subtracts one: the child call is `dfs(0, 1, 9)`. The count travels as an argument, so every frame in the stack carries its own value.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "2,2": "found", "2,3": "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1, 9)", args: "remaining = 10 − 1", state: "active" },
                { name: "dfs(0, 0, 10)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Top row: 9 → 8 → 7",
          body:
            "`(0, 2)` and `(0, 3)` follow: each step decrements again, so after three moves `remaining = 10 - 3 = 7` and seven cells are still unvisited.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "active", "2,2": "found", "2,3": "out" },
            },
            { kind: "vars", items: [{ name: "remaining", value: "7" }, { name: "cells used", value: "4" }] },
          ],
        },
        {
          title: "Edge and back left: 7 → 5",
          body:
            "Down to `(1, 3)` gives 6, left to `(1, 2)` gives 5. The dive continues until something stops it - a wall, a visited cell, or the end.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "1,3": "visited", "1,2": "active", "2,2": "found", "2,3": "out" },
            },
            { kind: "vars", items: [{ name: "remaining", value: "5" }] },
          ],
        },
        {
          title: "End reached with remaining 4 → 0",
          body:
            "From `(1, 2)` the walk steps down onto the end with `remaining = 4` - four cells were never visited. Compute `4 == 0` → false, so this branch returns 0 immediately.\n\n`remaining` is a parameter, not a shared variable: when the call returns, the caller's 5 is untouched - backtracking restores it for free.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "1,3": "visited", "1,2": "visited", "2,2": "compare", "2,3": "out" },
            },
            {
              kind: "calc",
              label: "remaining == 0",
              left: "4",
              op: "≠",
              right: "0",
              result: "0",
              verdict: "too-big",
              verdictText: "4 cells still missing",
            },
          ],
        },
        {
          title: "Another branch: remaining 2 → 0",
          body:
            "A different route reaches the end with `remaining = 2`: still two cells short, so again 0. Only a walk that uses everything can survive this check.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "1,3": "visited", "1,2": "visited", "1,1": "visited", "2,1": "visited", "2,2": "compare", "2,3": "out" },
            },
            { kind: "calc", label: "remaining == 0", left: "2", op: "≠", right: "0", result: "0", verdict: "too-big", verdictText: "2 cells still missing" },
          ],
        },
        {
          title: "Full walk: remaining 0 → 1",
          body:
            "The 11-cell walk from the previous approach arrives with `remaining = 0`: every walkable cell was used, so `0 == 0` and the branch returns 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "out",
              },
            },
            { kind: "calc", label: "remaining == 0", left: "0", op: "=", right: "0", result: "1", verdict: "match", verdictText: "all cells covered → count it" },
          ],
        },
        {
          title: "Second walk → return 2",
          body:
            "The mirror walk also finishes with `remaining = 0`, so `dfs(0, 0, 10)` returns 2.\n\nSame worst case as before, but the invariant is cheaper: one integer per frame instead of a set recount at the end - and it is exactly the `todo` idea the optimal approach will make literal.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "vars", items: [{ name: "walk 1", value: "remaining 0 → 1", state: "found" }, { name: "walk 2", value: "remaining 0 → 1", state: "found" }] },
            { kind: "answer", label: "return", value: "2", sub: "two Hamiltonian walks" },
          ],
        },
      ],
    },
    {
      id: "bitmask-memo",
      name: "Bitmask + memo",
      tagline: "Encode the unvisited cells as one integer and cache every (cell, mask) state once.",
      time: "O(m·n·2^(m·n))",
      space: "O(m·n·2^(m·n))",
      pseudocode: [
        "def unique_paths_iii(grid):",
        "    m, n = len(grid), len(grid[0])",
        "    bit(r, c) = 1 << (r * n + c)",
        "    todo = bits of every cell except the start and the walls",
        "    src, dst = the cells holding 1 and 2",
        "    memo = {}",
        "    def dp(r, c, todo):",
        "        if (r, c) == dst:",
        "            return 1 if todo == 0 else 0",
        "        if (r, c, todo) in memo:",
        "            return memo[(r, c, todo)]",
        "        total = 0",
        "        for each neighbour (nr, nc) right, down, left, up:",
        "            if todo has the bit of (nr, nc):",
        "                total += dp(nr, nc, todo without that bit)",
        "        memo[(r, c, todo)] = total",
        "        return total",
        "    return dp(src[0], src[1], todo)",
      ],
      code: `def unique_paths_iii(grid):
    m, n = len(grid), len(grid[0])
    def bit(r, c):
        return 1 << (r * n + c)
    todo, src, dst = 0, None, None
    for r in range(m):
        for c in range(n):
            v = grid[r][c]
            if v == 1: src = (r, c)
            elif v == 2: dst = (r, c)
            if v in (0, 2): todo |= bit(r, c)
    memo = {}
    def dp(r, c, todo):
        if (r, c) == dst:
            return int(todo == 0)
        if (r, c, todo) in memo:
            return memo[(r, c, todo)]
        total = 0
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and todo & bit(nr, nc):
                total += dp(nr, nc, todo ^ bit(nr, nc))
        memo[(r, c, todo)] = total
        return total
    return dp(src[0], src[1], todo)`,
      steps: [
        {
          title: "One bit per cell",
          body:
            "Give cell `(r, c)` the bit at position `r·n + c`. `todo` starts as the OR of every cell that must still be visited: all cells except the start (already used) and the walls - 10 bits, `0b11111111110 = 2046`.\n\nEntering a cell clears its bit with XOR; a neighbour is allowed exactly when its bit is still set.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "bit index of each cell",
              rows: [
                [0, 1, 2, 3],
                [4, 5, 6, 7],
                [8, 9, 10, 11],
              ],
              states: { "0,0": "out", "2,3": "out" },
              caption: "start (bit 0) and wall (bit 11) never enter todo",
            },
            {
              kind: "vars",
              items: [
                { name: "todo", value: "0b11111111110 = 2046" },
                { name: "bits set", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Test (0, 1): 2046 & 2 = 2",
          body:
            "At `(0, 0)` the first neighbour is `(0, 1)` with bit `1 << 1 = 2`. A bitwise AND answers “is that cell still unvisited?”: `2046 & 2 = 2` - nonzero, so yes.\n\nOnly after this computation does the code choose to recurse.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "bit(0, 1)",
              left: "2046",
              op: "&",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "bit set → step allowed",
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "active", "0,1": "compare", "2,2": "found", "2,3": "out" },
            },
          ],
        },
        {
          title: "Clear it: 2046 ^ 2 = 2044",
          body:
            "Stepping in marks the cell as visited by flipping its bit off: `2046 ^ 2 = 2044 = 0b11111111100`.\n\nThe same integer now describes a different set - no separate visited matrix needed.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "new todo", left: "2046", op: "^", right: "2", result: "2044" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "2,2": "found", "2,3": "out" },
            },
            { kind: "vars", items: [{ name: "todo", value: "0b11111111100 = 2044" }] },
          ],
        },
        {
          title: "Top row: 2044 → 2040 → 2032",
          body:
            "`(0, 2)` has bit 4 and `(0, 3)` has bit 8, so the mask loses one bit per step: `2044 ^ 4 = 2040`, then `2040 ^ 8 = 2032 = 0b11111110000`.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "active", "2,2": "found", "2,3": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "after (0, 2)", value: "2040" },
                { name: "todo now", value: "0b11111110000 = 2032" },
              ],
            },
          ],
        },
        {
          title: "Down to (1, 3): 2032 & 128 = 128",
          body:
            "From `(0, 3)` the neighbour below is `(1, 3)`, bit `1 << 7 = 128`. Compute `2032 & 128 = 128` - set, so descend - and clear it: `2032 ^ 128 = 1904 = 0b11101110000`.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "bit(1, 3)", left: "2032", op: "&", right: "128", result: "128", verdict: "match", verdictText: "unvisited → allowed" },
            { kind: "vars", items: [{ name: "todo after", value: "0b11101110000 = 1904" }] },
          ],
        },
        {
          title: "Left to (1, 2): 1904 & 64 = 64",
          body:
            "The next neighbour `(1, 2)` has bit `1 << 6 = 64`: `1904 & 64 = 64`, so it is still unvisited. Clear it: `1904 ^ 64 = 1840 = 0b11100110000`.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "bit(1, 2)", left: "1904", op: "&", right: "64", result: "64", verdict: "match", verdictText: "unvisited → allowed" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "1,3": "visited", "1,2": "active", "2,2": "found", "2,3": "out" },
            },
          ],
        },
        {
          title: "Down to the end: todo 816 ≠ 0 → 0",
          body:
            "The end `(2, 2)` has bit 10 = 1024. From `(1, 2)`: `1840 & 1024 = 1024` → step in with `1840 ^ 1024 = 816 = 0b1100110000`.\n\nNow the destination check: `816 == 0` is false, so return 0. The 4 bits still set mean 4 cells were never visited.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "1840 ^ bit(2, 2)", left: "1840", op: "^", right: "1024", result: "816" },
            { kind: "vars", items: [{ name: "todo at end", value: "816" }, { name: "816 == 0", value: "false", state: "muted" }, { name: "return", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "A full walk: todo reaches 0 → 1",
          body:
            "On the Hamiltonian walk everything else is cleared before the last move: at `(2, 1)` the mask is exactly `1024` - only the end is left. Compute `1024 & 1024 = 1024`, then `1024 ^ 1024 = 0`.\n\nAt the destination `0 == 0` → return 1.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "1024 ^ bit(2, 2)", left: "1024", op: "^", right: "1024", result: "0" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 2, -1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "out",
              },
            },
            { kind: "vars", items: [{ name: "todo at end", value: "0" }, { name: "0 == 0", value: "true", state: "found" }, { name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Memo: same cell, different mask",
          body:
            "Every finished state is stored under `(r, c, todo)` - the mask is part of the key. From `(2, 1)` with `todo = 1296` no full walk exists (0), but with `todo = 1024` there is one (1): same cell, different answer.\n\nOn this tiny grid no state repeats, but on a 20×20 board the same `(cell, todo)` is reached in many different orders, and each one is solved only once.",
          pseudoLine: 16,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 1), todo 1296", value: "0" },
                { key: "(2, 1), todo 1024", value: "1", state: "found" },
                { key: "(1, 2), todo 1840", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m·n·2^(m·n)) time · O(m·n·2^(m·n)) space" },
          ],
        },
      ],
    },
  ],
};
