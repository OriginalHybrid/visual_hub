import type { Lesson } from "../../lib/types";

export const tilingARectangleWithTheFewestSquares: Lesson = {
  question: 1240,
  statement:
    "Given two integers `n` and `m`, tile an `n × m` rectangle with the fewest possible integer-sided squares and return that minimum number. Squares may not overlap and must cover the rectangle exactly.",
  example: {
    input: "n = 2, m = 3",
    output: "3",
    explanation:
      "A 2×2 square plus two 1×1 squares. Two squares can never cover 6 cells: square areas are 1, 4, 9… and 6 = 4 + 1 + 1 needs three.",
  },
  tags: ["Backtracking", "Pruning"],
  approaches: [
    {
      id: "every-square-size",
      name: "Try every square size",
      tagline: "Fill the first empty cell with every square that fits, recurse, and keep the smallest tiling.",
      time: "O((min(n, m))^(n·m))",
      space: "O(n · m)",
      pseudocode: [
        "best = n * m                     # worst case: every cell a 1x1",
        "def dfs(pos, count):",
        "    if pos == n * m:             # board full",
        "        best = min(best, count); return",
        "    r, c = pos // m, pos % m",
        "    if board[r][c]:              # already covered",
        "        dfs(pos + 1, count); return",
        "    k = 1",
        "    while a k x k square fits at (r, c):",
        "        paint (r, c) with k       # place",
        "        dfs(pos + 1, count + 1)   # recurse",
        "        paint (r, c) back to 0    # undo",
        "        k += 1",
        "dfs(0, 0)",
        "return best",
      ],
      code: `def tiling_rectangle(n, m):
    board = [[0] * m for _ in range(n)]
    best = [n * m]

    def paint(r, c, k, val):
        for r2 in range(r, r + k):
            for c2 in range(c, c + k):
                board[r2][c2] = val

    def dfs(pos, count):
        if pos == n * m:
            best[0] = min(best[0], count)
            return
        r, c = divmod(pos, m)
        if board[r][c]:
            dfs(pos + 1, count)
            return
        k = 1
        while r + k <= n and c + k <= m and all(
                board[r2][c2] == 0
                for r2 in range(r, r + k)
                for c2 in range(c, c + k)):
            paint(r, c, k, 1)
            dfs(pos + 1, count + 1)
            paint(r, c, k, 0)
            k += 1

    dfs(0, 0)
    return best[0]`,
      steps: [
        {
          title: "Empty 2×3 board, best = 6",
          body:
            "Six cells must be covered and a square of side `k` covers `k²` cells - so covering every cell with its own 1×1 is always possible. That gives the starting upper bound `best = n × m = 6`.\n\nNothing is placed yet; the search may only ever lower this bound.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "0 = empty",
            },
            { kind: "calc", label: "upper bound", left: "2", op: "×", right: "3", result: "6", verdictText: "one 1×1 per cell" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "m", value: "3" },
                { name: "best", value: "6" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First empty cell: (0,0)",
          body:
            "`pos = 0` maps to `r, c = 0, 0`. The largest square that fits here is limited by the 2 rows and 3 columns left, but the loop deliberately starts at `k = 1`.\n\nSmall squares first means the search meets complete tilings early - even if they are bad ones.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active" },
              caption: "the first cell in row-major order",
            },
            { kind: "calc", label: "largest square here", left: "2", op: "min", right: "3", result: "2", verdictText: "rows left vs columns left" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "0" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Place k = 1 and recurse",
          body:
            "A 1×1 fits, so paint (0,0) and recurse from `pos + 1` with `count + 1`. The current frame now waits for its child to return.\n\nThe child continues at pos 1 = (0,1), the next empty cell, and will place a square there too.",
          pseudoLine: 10,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=1 · count=1", state: "active" },
                { name: "dfs", args: "pos=0 · count=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "First complete tiling: six 1×1 squares",
          body:
            "Taking `k = 1` everywhere reaches `pos = 6`: every cell is covered by its own square, and `best` is updated with `min(6, 6) = 6`.\n\nA valid tiling - but the worst possible one.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
              caption: "full board",
            },
            { kind: "calc", label: "squares used", left: "6", op: "×", right: "1", result: "6", verdictText: "six 1×1 squares" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "6" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: undo the last square",
          body:
            "The recursion returns and the parent undoes its square: (1,2) becomes empty again and `count` drops back to 5. The loop then tries the next size at that cell - only `k = 1` fits there, so it unwinds further.\n\nUndo is what lets the search explore alternatives instead of one greedy path.",
          pseudoLine: 12,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 1, 1],
                [1, 1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "out" },
              caption: "(1,2) was unpainted",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "pos=5 · count=5", state: "active" }],
            },
            { kind: "vars", items: [{ name: "count", value: "5" }] },
          ],
        },
        {
          title: "Back at (0,0): try the 2×2",
          body:
            "After the whole `k = 1` subtree is exhausted, `k` becomes 2 at (0,0). The while condition re-checks: rows 0-1 × columns 0-1 are all free, so a 2×2 is allowed.\n\nIt covers `2 × 2 = 4` cells with one square - fewer, bigger squares is exactly what we want.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [2, 2, 0],
                [2, 2, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "the 2×2 is placed at (0,0)",
            },
            { kind: "calc", label: "one square covers", left: "2", op: "×", right: "2", result: "4", verdictText: "4 cells" },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Finish: 2×2 + 1 + 1 = 3 squares",
          body:
            "The two remaining cells each need a 1×1: `4 + 1 + 1 = 6` cells covered with `1 + 1 + 1 = 3` squares. `best` drops from 6 to 3.\n\nThe full board is the check that a tiling is complete.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [2, 2, 1],
                [2, 2, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
              caption: "2×2 + 1×1 + 1×1",
            },
            { kind: "calc", label: "cells covered", left: "4", op: "+", right: "1 + 1", result: "6", verdict: "match", verdictText: "full board with 3 squares" },
            { kind: "vars", items: [{ name: "count", value: "3" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "No branch beats 3 → return",
          body:
            "Every remaining branch is either incomplete or uses 3 or more squares. `6 = 4 + 1 + 1` is in fact the only way to write 6 as a sum of square areas with fewer than six terms - so 3 is provably minimal for 2×3.\n\nThe naive search only knows that because it tried everything.",
          pseudoLine: 15,
          codeLine: 29,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [2, 2, 1],
                [2, 2, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "n = 2, m = 3 · 2×2 + two 1×1" },
          ],
        },
      ],
    },
    {
      id: "largest-first-prune",
      name: "Largest square first + prune",
      tagline: "Try big squares first and abandon a branch the moment it cannot beat the best tiling found.",
      time: "O(n² · m² · m^(n·m))",
      space: "O(n · m)",
      pseudocode: [
        "n, m = max(n, m), min(n, m)       # search the short side as width",
        "best = n * m",
        "def dfs(count):",
        "    if count >= best: return     # cannot improve",
        "    find the first empty cell (r, c)",
        "    if no empty cell: best = count; return",
        "    K = largest square that fits at (r, c)",
        "    for k in K down to 1:",
        "        fill (r, c) with a k x k square",
        "        dfs(count + 1)",
        "        undo the square",
        "dfs(0)",
        "return best",
      ],
      code: `def tiling_rectangle(n, m):
    n, m = max(n, m), min(n, m)          # search the short side as width
    board = [[0] * m for _ in range(n)]
    best = [n * m]

    def max_square(r, c):
        k = 1
        while r + k <= n and c + k <= m and all(
                board[r2][c2] == 0
                for r2 in range(r, r + k)
                for c2 in range(c, c + k)):
            k += 1
        return k - 1

    def paint(r, c, k, val):
        for r2 in range(r, r + k):
            for c2 in range(c, c + k):
                board[r2][c2] = val

    def dfs(count):
        if count >= best[0]:
            return
        cell = next(((r, c) for r in range(n) for c in range(m)
                     if not board[r][c]), None)
        if cell is None:
            best[0] = count
            return
        r, c = cell
        for k in range(max_square(r, c), 0, -1):
            paint(r, c, k, 1)
            dfs(count + 1)
            paint(r, c, k, 0)

    dfs(0)
    return best[0]`,
      steps: [
        {
          title: "Rotate: 3 rows × 2 columns",
          body:
            "The rectangle is symmetric - a tiling of `n × m` rotated is a tiling of `m × n`. Sorting the sides puts the **short side on the width**, making every square-size check cheaper because the width is the smaller dimension.\n\nFor n = 2, m = 3 the search now works on a 3×2 board.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0],
                [0, 0],
                [0, 0],
              ],
              caption: "same rectangle, rotated",
            },
            {
              kind: "vars",
              items: [
                { name: "n (rows)", value: "3" },
                { name: "m (cols)", value: "2" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "First empty (0,0): K = min(3, 2) = 2",
          body:
            "At (0,0) the largest possible square is limited by the remaining rows and columns: `min(3, 2) = 2`. Nothing is placed yet - this is just the size cap, computed before choosing.\n\nThe loop will try `k = 2` first, then 1.",
          pseudoLine: 7,
          codeLine: 29,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0],
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
              caption: "the 2×2 candidate region",
            },
            { kind: "calc", label: "K = min(rows, cols)", left: "3", op: "min", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "K", value: "2" }] },
          ],
        },
        {
          title: "Largest first: place the 2×2",
          body:
            "`k = 2` fits, so paint rows 0-1 × columns 0-1 and recurse with `count = 1`. Big squares first is greedy - but the search still backtracks if it leads nowhere.\n\nFour cells covered by one square.",
          pseudoLine: 9,
          codeLine: 30,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [2, 2],
                [2, 2],
                [0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "calc", label: "one square covers", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "count=1", state: "active" },
                { name: "dfs", args: "count=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "best", value: "6" }] },
          ],
        },
        {
          title: "Next empty (2,0): K = min(1, 2) = 1",
          body:
            "The first empty cell is now in the last row. Only 1 row remains, so the cap is `K = min(1, 2) = 1` - the loop can only try a 1×1 here.\n\nComputing K before placing is what keeps the loop from ever trying an impossible size.",
          pseudoLine: 5,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [2, 2],
                [2, 2],
                [0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "active" },
              caption: "first empty cell is (2,0)",
            },
            { kind: "calc", label: "K = min(rows, cols)", left: "1", op: "min", right: "2", result: "1" },
          ],
        },
        {
          title: "Place the 1×1 → count = 2",
          body:
            "Paint (2,0) and recurse. The next empty cell is (2,1), where again `K = 1` - so the last cell is filled with a 1×1 too.\n\nAfter that the board is full.",
          pseudoLine: 9,
          codeLine: 30,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [2, 2],
                [2, 2],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "count=2", state: "active" },
                { name: "dfs", args: "count=1", state: "waiting" },
                { name: "dfs", args: "count=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Board full → best = 3",
          body:
            "No empty cell is left, so `best = count = 3`. That is the same 3-square tiling as before: 2×2 + 1×1 + 1×1, covering `4 + 1 + 1 = 6` cells.\n\nNow the interesting part starts: proving nothing better exists.",
          pseudoLine: 6,
          codeLine: 26,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [2, 2],
                [2, 2],
                [1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found" },
            },
            { kind: "calc", label: "cells covered", left: "4", op: "+", right: "1 + 1", result: "6", verdict: "match", verdictText: "full board" },
            { kind: "vars", items: [{ name: "count", value: "3" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Undo the 2×2, try k = 1",
          body:
            "The `k = 2` subtree is exhausted, so the loop at (0,0) continues with `k = 1`: the 2×2 is unpainted and a single 1×1 is placed instead.\n\nEvery branch under this smaller first square will be explored too - but now there is a bound to stop it.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 0],
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "active" },
              caption: "2×2 undone, 1×1 placed",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Prune: count 3 is not better than best 3",
          body:
            "Following the small squares - (0,1) 1×1, then a 2×2 at (1,0) - fills the board with `count = 3`. But the guard at the top of `dfs` checks `3 >= 3` and returns **before** recording anything.\n\nA tiling that only ties the best can never improve it, so the whole branch below is skipped.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 1],
                [2, 2],
                [2, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found" },
              caption: "full again - but with 3 squares",
            },
            {
              kind: "calc",
              label: "pruning test",
              left: "3",
              op: ">=",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "return without updating best",
            },
            { kind: "vars", items: [{ name: "count", value: "3" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All branches are exhausted and `best` never dropped below 3. The prune turns the search from 'enumerate every tiling' into 'enumerate only tilings that could win' - the same answer, far fewer nodes.",
          pseudoLine: 13,
          codeLine: 35,
          visual: [
            {
              kind: "matrix",
              label: "best tiling",
              rows: [
                [2, 2],
                [2, 2],
                [1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "n = 2, m = 3" },
          ],
        },
      ],
    },
    {
      id: "skyline",
      name: "Skyline backtracking",
      tagline: "Store the board as column heights - the lowest column is the only place a square must go.",
      time: "exponential worst case, fast in practice",
      space: "O(m)",
      pseudocode: [
        "n, m = max(n, m), min(n, m)       # m columns, n rows",
        "best = n * m",
        "def dfs(heights, count):",
        "    if count >= best: return     # cannot improve",
        "    if min(heights) == n:        # every column full",
        "        best = count; return",
        "    h = min(heights)             # lowest height",
        "    c = heights.index(h)         # leftmost lowest column",
        "    w = run of columns at height h starting at c",
        "    for k in min(w, n - h) down to 1:",
        "        heights[c..c+k-1] += k",
        "        dfs(heights, count + 1)",
        "        heights[c..c+k-1] -= k",
        "dfs([0] * m, 0)",
        "return best",
      ],
      code: `def tiling_rectangle(n, m):
    n, m = max(n, m), min(n, m)
    best = [n * m]

    def dfs(heights, count):
        if count >= best[0]:
            return
        if min(heights) == n:
            best[0] = count
            return
        h = min(heights)
        c = heights.index(h)
        w = 0
        while c + w < m and heights[c + w] == h:
            w += 1
        for k in range(min(w, n - h), 0, -1):
            for i in range(c, c + k):
                heights[i] += k
            dfs(heights, count + 1)
            for i in range(c, c + k):
                heights[i] -= k

    dfs([0] * m, 0)
    return best[0]`,
      steps: [
        {
          title: "Keep only the skyline",
          body:
            "A partly tiled board is mostly a wall of filled cells under a jagged top edge. Instead of `n × m` cells, store just `heights[c]` - how tall column `c` already is. Every placed square simply raises a run of columns.\n\nAny square covering the lowest cell must start at that column, so the skyline is all the state the search needs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [0, 0],
              caption: "2 columns, each 0 tall (max height n = 3)",
            },
            {
              kind: "vars",
              items: [
                { name: "n (max height)", value: "3" },
                { name: "m (columns)", value: "2" },
                { name: "best", value: "6" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Lowest column: h = 0, c = 0, w = 2",
          body:
            "`min(heights) = 0` and the first column at that height is 0. Walking right while the height stays 0 gives a flat run of width `w = 2` - both columns.\n\nThese three numbers decide how big the next square can be.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [0, 0],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "0" },
                { name: "c", value: "0" },
                { name: "w", value: "2" },
              ],
            },
          ],
        },
        {
          title: "k = min(w, n − h) = min(2, 3) = 2 → place",
          body:
            "The square can be at most as wide as the flat run and at most as tall as the rows left: `min(2, 3) = 2`. Place a 2×2 - both columns rise by 2.\n\nHeights become `[2, 2]`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "k = min(w, n − h)", left: "2", op: "min", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Again: h = 2, w = 2, k = min(2, 1) = 1",
          body:
            "Now `min(heights) = 2` at column 0 and the run is still 2 wide - but only `n − h = 1` row is left. `min(2, 1) = 1`, so a 1×1 goes on column 0: heights `[3, 2]`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [3, 2],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "calc", label: "k = min(w, n − h)", left: "2", op: "min", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Heights [3,3] → best = 3",
          body:
            "One more 1×1 fills the last column: every height equals `n = 3`, so the recursion records `best = 3`.\n\nSame tiling as before - 2×2 + 1 + 1 - but stored as two numbers instead of six cells.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [3, 3],
              states: { 0: "found", 1: "found" },
              caption: "every column reaches n = 3",
            },
            { kind: "calc", label: "squares used", left: "1", op: "+", right: "2", result: "3", verdictText: "one 2×2 + two 1×1" },
            { kind: "vars", items: [{ name: "count", value: "3" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Backtrack: try k = 1 at the start",
          body:
            "The 2×2 branch is exhausted, so the search undoes it and tries `k = 1`: heights become `[1, 0]` with `count = 1`.\n\nFrom there the lowest column is 1: `w = 1`, `k = min(1, 3) = 1` → heights `[1, 1]`, then a 2×2 on top → `[3, 3]` again with count 3.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [1, 0],
              states: { 0: "active", 1: "muted" },
              pointers: [{ name: "c", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Prune: 3 is not better than 3",
          body:
            "The branch does fill the board - but only with 3 squares, and `best` is already 3. The guard `count >= best` returns **before** updating, so nothing is recorded.\n\nWithout that line the search would happily explore a worse-or-equal tiling to the end.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [3, 3],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              label: "pruning test",
              left: "3",
              op: ">=",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "return without updating best",
            },
            { kind: "vars", items: [{ name: "count", value: "3" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All branches are exhausted and `best` never went below 3. On a 2×3 rectangle the skyline search visits only a handful of states - the same answer with far less bookkeeping than a full board.",
          pseudoLine: 15,
          codeLine: 24,
          visual: [
            {
              kind: "bars",
              label: "best heights",
              values: [3, 3],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "skyline search · O(m) memory" },
          ],
        },
      ],
    },
  ],
};
