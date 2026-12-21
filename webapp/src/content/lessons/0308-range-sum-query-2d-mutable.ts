import type { Lesson } from "../../lib/types";

export const rangeSumQuery2DMutable: Lesson = {
  question: 308,
  statement:
    "Design a class `NumMatrix` over an `m × n` integer matrix. `update(row, col, val)` overwrites one cell, and `sumRegion(row1, col1, row2, col2)` returns the sum of the rectangle between those two corners, inclusive. The rectangle always lies inside the matrix.",
  example: {
    input:
      "matrix = [[3,0,1,4,2],[5,6,3,2,1],[1,2,0,1,5],[4,1,0,1,7],[1,0,3,0,5]]; sumRegion(2,1,4,3) → 8; update(3,2,2); sumRegion(2,1,4,3) → 10",
    output: "8, then 10",
    explanation:
      "The first query adds rows 2-4 of columns 1-3: (2+0+1) + (1+0+1) + (0+3+0) = 8. After update(3,2,2) the cell (3,2) grows from 0 to 2, so the second query returns 10.",
  },
  tags: ["Design", "Matrix", "Prefix Sum", "Binary Indexed Tree"],
  approaches: [
    {
      id: "direct-scan",
      name: "Direct matrix scan",
      tagline: "Store the grid untouched; updates are instant and queries add up the rectangle cell by cell.",
      time: "update O(1) · query O(m · n)",
      space: "O(m · n) - the matrix itself",
      pseudocode: [
        "class NumMatrix:",
        "    grid = matrix                      # keep the rows as given",
        "    update(row, col, val):",
        "        grid[row][col] = val           # O(1)",
        "    sumRegion(row1, col1, row2, col2):",
        "        total = 0",
        "        for r in row1..row2:",
        "            for c in col1..col2:",
        "                total += grid[r][c]",
        "        return total",
      ],
      code: `class NumMatrix:
    def __init__(self, matrix):
        self.grid = matrix
    def update(self, row, col, val):
        self.grid[row][col] = val
    def sumRegion(self, row1, col1, row2, col2):
        total = 0
        for r in range(row1, row2 + 1):
            for c in range(col1, col2 + 1):
                total += self.grid[r][c]
        return total`,
      steps: [
        {
          title: "Keep the grid as given",
          body:
            "The simplest design stores the matrix and nothing else. `update` is a single write - O(1) - but `sumRegion(2, 1, 4, 3)` must visit every cell of the 3×3 rectangle and add it.\n\nHighlighted is the region we are about to sum: rows 2-4, columns 1-3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "2,1": "active", "2,2": "active", "2,3": "active",
                "3,1": "active", "3,2": "active", "3,3": "active",
                "4,1": "active", "4,2": "active", "4,3": "active",
              },
              caption: "sumRegion(2,1,4,3) covers these 9 cells",
            },
            {
              kind: "vars",
              items: [
                { name: "update", value: "O(1)" },
                { name: "query", value: "O(area) ≤ 25 cells" },
              ],
            },
          ],
        },
        {
          title: "Row 2 of the region: 2 + 0 + 1",
          body:
            "The outer loop fixes `r = 2`; the inner loop walks columns 1 to 3 adding `2`, `0`, `1`. The row contributes 3.\n\nA running total keeps the sum so far: `0 + 3 = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "2,1": "compare", "2,2": "compare", "2,3": "compare" },
              caption: "r = 2",
            },
            { kind: "calc", label: "row 2", left: "2 + 0", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "running total", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Row 3: 1 + 0 + 1 → total 5",
          body:
            "Move to `r = 3`: the row adds `1 + 0 + 1 = 2`, and the running total becomes `3 + 2 = 5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "2,1": "visited", "2,2": "visited", "2,3": "visited", "3,1": "compare", "3,2": "compare", "3,3": "compare" },
              caption: "r = 3",
            },
            { kind: "calc", label: "row 3", left: "1 + 0", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "running total", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "Row 4: 0 + 3 + 0 → total 8",
          body:
            "The last row adds `0 + 3 + 0 = 3`, so the total is `5 + 3 = 8` and `sumRegion(2,1,4,3)` returns 8.\n\nNine cells were touched for this one query - and the rectangle could have been the whole matrix.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "3,1": "visited", "3,2": "visited", "3,3": "visited", "4,1": "compare", "4,2": "compare", "4,3": "compare" },
              caption: "r = 4",
            },
            { kind: "calc", label: "row 4", left: "0 + 3", op: "+", right: "0", result: "3" },
            { kind: "calc", label: "running total", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "first query returns 8" },
          ],
        },
        {
          title: "update(3,2,2) · one cell becomes 2",
          body:
            "An update is a plain assignment: `grid[3][2] = 2`. The old value was 0, so the cell effectively grows by `2 − 0 = 2`.\n\nNothing else has to change - which is exactly why the next query is expensive.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 2, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "3,2": "found" },
              caption: "grid[3][2]: 0 → 2",
            },
            { kind: "calc", label: "delta", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Query again · row 3 is now 4",
          body:
            "The same rectangle is rescanned. Row 2 still gives 3 and row 4 still gives 3, but row 3 is now `1 + 2 + 1 = 4`.\n\nTotal: `3 + 4 + 3 = 10`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 2, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "2,1": "visited", "2,2": "visited", "2,3": "visited",
                "3,1": "compare", "3,2": "found", "3,3": "compare",
                "4,1": "visited", "4,2": "visited", "4,3": "visited",
              },
            },
            { kind: "calc", label: "row 3", left: "1 + 2", op: "+", right: "1", result: "4", verdict: "match", verdictText: "was 2 before the update" },
            { kind: "calc", label: "total", left: "3 + 4", op: "+", right: "3", result: "10" },
          ],
        },
        {
          title: "Second query returns 10",
          body:
            "Correct, but each query pays for every cell in the rectangle. With a 1000×1000 matrix one query can touch a million cells while updates are free.\n\nThe next approaches flip the trade-off: precompute sums so queries get cheap.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "The mismatch",
            text: "Real workloads mix updates and queries. O(1) updates at the price of O(m·n) queries is rarely the right balance.",
          },
          visual: [
            { kind: "answer", label: "sumRegion", value: "10", sub: "second query · the first returned 8" },
          ],
        },
      ],
    },
    {
      id: "prefix-2d",
      name: "2D prefix sums",
      tagline: "Precompute every rectangle sum once, then a query is four lookups - but an update forces a rebuild.",
      time: "update O(m · n) · query O(1)",
      space: "O(m · n)",
      pseudocode: [
        "build():                            # pref[r][c] = sum of grid[0..r-1][0..c-1]",
        "    for r in 1..m:",
        "        for c in 1..n:",
        "            pref[r][c] = grid[r-1][c-1] + pref[r-1][c] + pref[r][c-1] - pref[r-1][c-1]",
        "update(row, col, val):",
        "    grid[row][col] = val",
        "    build()                         # O(m * n) rebuild",
        "sumRegion(row1, col1, row2, col2):",
        "    return pref[row2+1][col2+1] - pref[row1][col2+1] - pref[row2+1][col1] + pref[row1][col1]",
      ],
      code: `class NumMatrix:
    def __init__(self, matrix):
        self.grid = matrix
        self.build()
    def build(self):
        m, n = len(self.grid), len(self.grid[0])
        self.pref = [[0] * (n + 1) for _ in range(m + 1)]
        for r in range(m):
            for c in range(n):
                self.pref[r+1][c+1] = (self.grid[r][c] + self.pref[r][c+1]
                                      + self.pref[r+1][c] - self.pref[r][c])
    def update(self, row, col, val):
        self.grid[row][col] = val
        self.build()               # O(m * n) rebuild
    def sumRegion(self, row1, col1, row2, col2):
        p = self.pref
        return (p[row2+1][col2+1] - p[row1][col2+1]
                - p[row2+1][col1] + p[row1][col1])`,
      steps: [
        {
          title: "A table of rectangle sums",
          body:
            "Define `pref[r][c]` as the sum of everything in `grid[0..r-1][0..c-1]` - the rectangle whose bottom-right corner is just above-left of `(r, c)`. One extra zero row and column on top and left make the formula work at the edges without special cases.\n\nThe table is `(m+1) × (n+1) = 6 × 6`; every query becomes arithmetic on four of its cells.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "m × n", value: "5 × 5" },
                { name: "pref", value: "6 × 6, zero border" },
              ],
            },
          ],
        },
        {
          title: "Fill one cell: pref[2][2]",
          body:
            "Each cell reuses its three neighbours: `pref[2][2] = grid[1][1] + pref[1][2] + pref[2][1] − pref[1][1]`. The two rectangles overlap in the top-left corner, so it is added twice and must be subtracted once.\n\nThe arithmetic: `6 + 3 + 8 − 3 = 14`, which is indeed 3+0+5+6.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "found" },
              caption: "the rectangle behind pref[2][2]",
            },
            { kind: "calc", label: "add the neighbours", left: "6 + 3", op: "+", right: "8", result: "17" },
            { kind: "calc", label: "remove the overlap", left: "17", op: "−", right: "3", result: "14", verdict: "match" },
          ],
        },
        {
          title: "The finished table",
          body:
            "Filling row by row gives the whole table. Read it as: `pref[r][c]` = sum of the `r × c` block at the top-left corner - for example `pref[5][4] = 38` covers the first 5 rows and 4 columns.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,4": "found" },
              caption: "pref[r][c] = sum of grid above-left · row 0 / col 0 are the zero border",
            },
          ],
        },
        {
          title: "Query · the big corner is 38",
          body:
            "For `sumRegion(2,1,4,3)` the formula starts at `pref[row2+1][col2+1] = pref[5][4] = 38`. That corner covers rows 0-4 and columns 0-3 - the query rectangle plus two unwanted overhangs.\n\nNext we subtract the overhangs one at a time.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,4": "found" },
            },
            {
              kind: "matrix",
              label: "grid · what pref[5][4] covers",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active",
                "1,0": "active", "1,1": "active", "1,2": "active", "1,3": "active",
                "2,0": "active", "2,1": "active", "2,2": "active", "2,3": "active",
                "3,0": "active", "3,1": "active", "3,2": "active", "3,3": "active",
                "4,0": "active", "4,1": "active", "4,2": "active", "4,3": "active",
              },
            },
          ],
        },
        {
          title: "Subtract the top rows · 38 − 24",
          body:
            "`pref[2][4] = 24` covers rows 0-1 (columns 0-3). Those rows are not part of the query, so subtract them: `38 − 24 = 14`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,4": "active", "2,4": "found" },
            },
            { kind: "calc", label: "rows 0-1 removed", left: "38", op: "−", right: "24", result: "14" },
          ],
        },
        {
          title: "Subtract the left column · 14 − 14",
          body:
            "`pref[5][1] = 14` covers column 0 for all rows - also outside the query. Subtract: `14 − 14 = 0`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,4": "active", "2,4": "out", "5,1": "found" },
            },
            { kind: "calc", label: "column 0 removed", left: "14", op: "−", right: "14", result: "0" },
          ],
        },
        {
          title: "Add back the double corner · 0 + 8",
          body:
            "The top-left block (rows 0-1 × column 0) was inside **both** subtracted pieces, so it has been removed twice. Add `pref[2][1] = 8` back: `0 + 8 = 8`.\n\n`sumRegion(2,1,4,3) = 8` - four lookups instead of nine additions.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,4": "active", "2,4": "out", "5,1": "out", "2,1": "found" },
            },
            { kind: "calc", label: "overlap restored", left: "0", op: "+", right: "8", result: "8", verdict: "match", verdictText: "query returns 8" },
          ],
        },
        {
          title: "update(3,2,2) → rebuild everything",
          body:
            "The assignment itself is trivial, but every `pref` cell at row ≥ 4 and column ≥ 3 contains the changed cell - the whole bottom-right suffix, 6 cells here, each +2. So `update` throws the table away and rebuilds it: O(m · n).\n\nGreat when queries dominate, terrible when updates do.",
          pseudoLine: 7,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "The other extreme",
            text: "We traded O(m·n) queries for O(m·n) updates. The next approach balances both at O(log m · log n).",
          },
          visual: [
            {
              kind: "matrix",
              label: "pref after update",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 28, 36, 51],
                [0, 14, 23, 32, 40, 60],
              ],
              states: { "4,3": "active", "4,4": "active", "4,5": "active", "5,3": "active", "5,4": "active", "5,5": "active" },
              caption: "every cell below-right of (3,2) grows by 2",
            },
            { kind: "calc", label: "delta", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Query again · 40 − 24 − 14 + 8 = 10",
          body:
            "Only the big corner changed: `pref[5][4]` is now 40. The arithmetic: `40 − 24 = 16`, `16 − 14 = 2`, `2 + 8 = 10`.\n\nCorrect - and the query is still O(1). The problem is the update we just paid for.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 28, 36, 51],
                [0, 14, 23, 32, 40, 60],
              ],
              states: { "5,4": "found", "2,4": "active", "5,1": "active", "2,1": "active" },
            },
            { kind: "calc", left: "40", op: "−", right: "24", result: "16" },
            { kind: "calc", left: "16", op: "−", right: "14", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "8", result: "10", verdict: "match" },
            { kind: "answer", label: "sumRegion", value: "10", sub: "O(1) query · O(m·n) update" },
          ],
        },
      ],
    },
    {
      id: "fenwick-2d",
      name: "2D Fenwick tree (BIT)",
      tagline: "A tree of partial sums: both update and query climb O(log m · log n) cells.",
      time: "update O(log m · log n) · query O(log m · log n)",
      space: "O(m · n)",
      pseudocode: [
        "tree[i][j] = sum of grid[i-lowbit(i)..i-1][j-lowbit(j)..j-1]",
        "add(row, col, delta):        # i, j are 1-based",
        "    i = row + 1",
        "    while i <= m:",
        "        j = col + 1",
        "        while j <= n:",
        "            tree[i][j] += delta",
        "            j += j & -j",
        "        i += i & -i",
        "prefix(row, col):            # sum over grid[0..row][0..col]",
        "    i, total = row + 1, 0",
        "    while i > 0:",
        "        j = col + 1",
        "        while j > 0:",
        "            total += tree[i][j]",
        "            j -= j & -j",
        "        i -= i & -i",
        "    return total",
        "update(row, col, val):",
        "    add(row, col, val - grid[row][col])",
        "    grid[row][col] = val",
        "sumRegion(r1, c1, r2, c2):",
        "    return prefix(r2, c2) - prefix(r1-1, c2) - prefix(r2, c1-1) + prefix(r1-1, c1-1)",
      ],
      code: `class NumMatrix:
    def __init__(self, matrix):
        self.grid = matrix
        self.m, self.n = len(matrix), len(matrix[0])
        self.tree = [[0] * (self.n + 1) for _ in range(self.m + 1)]
        for r in range(self.m):
            for c in range(self.n):
                self._add(r, c, matrix[r][c])
    def update(self, row, col, val):
        self._add(row, col, val - self.grid[row][col])
        self.grid[row][col] = val
    def sumRegion(self, row1, col1, row2, col2):
        return (self._sum(row2, col2) - self._sum(row1 - 1, col2)
                - self._sum(row2, col1 - 1) + self._sum(row1 - 1, col1 - 1))
    def _add(self, row, col, delta):
        i = row + 1
        while i <= self.m:
            j = col + 1
            while j <= self.n:
                self.tree[i][j] += delta
                j += j & -j
            i += i & -i
    def _sum(self, row, col):     # sum of grid[0..row][0..col]
        i, total = row + 1, 0
        while i > 0:
            j = col + 1
            while j > 0:
                total += self.tree[i][j]
                j -= j & -j
            i -= i & -i
        return total`,
      steps: [
        {
          title: "Partial sums arranged in a tree",
          body:
            "A Fenwick tree stores sums of blocks instead of single cells: `tree[i][j]` covers `lowbit(i)` rows ending at `i` and `lowbit(j)` columns ending at `j`, where `lowbit(x) = x & -x`.\n\nThat layered structure means any prefix sum is a handful of tree cells, and any cell belongs to a handful of tree cells - both O(log m · log n). Index 0 of the table is unused; everything is 1-based.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 4, 34, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              caption: "row i, column j = tree[i][j]; index 0 is unused",
            },
            {
              kind: "vars",
              items: [
                { name: "m × n", value: "5 × 5" },
                { name: "tree", value: "6 × 6" },
                { name: "lowbit(4)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "One tree cell covers a rectangle",
          body:
            "Take `tree[2][4]`. `lowbit(2) = 2` rows (1-2) and `lowbit(4) = 4` columns (1-4). Row 1 sums to 8 and row 2 to 16, so this single cell holds `8 + 16 = 24` - the sum of the highlighted top-right block.\n\nRemember this 24: the query below will read it directly.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 4, 34, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              states: { "2,4": "found" },
              caption: "tree[2][4] = rows 1-2 × columns 1-4",
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active",
                "1,0": "active", "1,1": "active", "1,2": "active", "1,3": "active",
              },
            },
            { kind: "calc", left: "8", op: "+", right: "16", result: "24", verdict: "match", verdictText: "row 1 + row 2" },
          ],
        },
        {
          title: "Query · climb from (5,4)",
          body:
            "`prefix(4,3)` sums `grid[0..4][0..3]`. Start at `i = 5, j = 4`: add `tree[5][4]`, which covers row 5 and columns 1-4: `1 + 0 + 3 + 0 = 4`.\n\nThen `j -= lowbit(4) = 4`, so `j = 0` and the inner loop ends; `i -= lowbit(5) = 1`, so `i = 4`.",
          pseudoLine: 15,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 4, 34, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              states: { "5,4": "found" },
              caption: "tree[5][4] = row 5 × columns 1-4",
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "4,0": "active", "4,1": "active", "4,2": "active", "4,3": "active" },
            },
            { kind: "calc", label: "row 5", left: "1 + 0 + 3", op: "+", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4" }, { name: "next", value: "i = 4, j = 4" }] },
          ],
        },
        {
          title: "Next rung: (4,4) adds 34",
          body:
            "Now `i = 4, j = 4`: `tree[4][4]` covers rows 1-4 × columns 1-4, the whole top-left 4×4 block, which sums to 34. Add it: `4 + 34 = 38`.\n\nThen `j -= 4 → 0` and `i -= 4 → 0`: the walk ends. `prefix(4,3) = 38`, matching the prefix table's `pref[5][4]`.",
          pseudoLine: 15,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 4, 34, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              states: { "5,4": "visited", "4,4": "found" },
              caption: "tree[4][4] = rows 1-4 × columns 1-4",
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active",
                "1,0": "active", "1,1": "active", "1,2": "active", "1,3": "active",
                "2,0": "active", "2,1": "active", "2,2": "active", "2,3": "active",
                "3,0": "active", "3,1": "active", "3,2": "active", "3,3": "active",
              },
            },
            { kind: "calc", label: "running total", left: "4", op: "+", right: "34", result: "38", verdict: "match" },
          ],
        },
        {
          title: "prefix(1,3) = 24",
          body:
            "The same walk for the top-right corner: `i = 2, j = 4` reads `tree[2][4] = 24` (computed earlier), then `j = 0` and `i = 0`.\n\nOne lookup - because a Fenwick cell already contains that whole block.",
          pseudoLine: 18,
          codeLine: 31,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 4, 34, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              states: { "2,4": "found" },
            },
            { kind: "vars", items: [{ name: "prefix(1,3)", value: "24" }] },
          ],
        },
        {
          title: "prefix(4,0) = 14",
          body:
            "`i = 5, j = 1` reads `tree[5][1] = 1`; then `i = 4, j = 1` reads `tree[4][1] = 13`; then `i = 0`.\n\n`1 + 13 = 14` - the first column of all five rows.",
          pseudoLine: 15,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 4, 34, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              states: { "5,1": "found", "4,1": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "13", result: "14" },
          ],
        },
        {
          title: "prefix(1,0) = 8",
          body:
            "`i = 2, j = 1` reads `tree[2][1] = 8` - rows 1-2 of column 1, which is `3 + 5`. Then both indices drop to 0.",
          pseudoLine: 18,
          codeLine: 31,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 4, 34, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              states: { "2,1": "found" },
            },
            { kind: "vars", items: [{ name: "prefix(1,0)", value: "8" }] },
          ],
        },
        {
          title: "Combine · 38 − 24 − 14 + 8",
          body:
            "The inclusion-exclusion is identical to the prefix-table version, only the corners come from `prefix()` calls: `38 − 24 = 14`, `14 − 14 = 0`, `0 + 8 = 8`.\n\n`sumRegion(2,1,4,3)` returns 8.",
          pseudoLine: 23,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "2,1": "found", "2,2": "found", "2,3": "found",
                "3,1": "found", "3,2": "found", "3,3": "found",
                "4,1": "found", "4,2": "found", "4,3": "found",
              },
              caption: "the query rectangle",
            },
            { kind: "calc", left: "38", op: "−", right: "24", result: "14" },
            { kind: "calc", left: "14", op: "−", right: "14", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "8", result: "8", verdict: "match" },
          ],
        },
        {
          title: "update(3,2,2) · delta = 2",
          body:
            "An update changes one cell, so the tree only needs the **difference**: `2 − 0 = 2`. `add(3, 2, 2)` will push that delta up the tree.",
          pseudoLine: 20,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 2, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "3,2": "found" },
              caption: "grid[3][2]: 0 → 2",
            },
            { kind: "calc", label: "delta", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Climb the tree: (4,3) → (4,4)",
          body:
            "Start at `i = 4, j = 3`. Add the delta: `tree[4][3] = 4 + 2 = 6`. Then `j += lowbit(3) = 1`, so `j = 4`: `tree[4][4] = 34 + 2 = 36`. Then `j += 4 = 8 > 5` stops the inner loop, and `i += lowbit(4) = 4` gives 8 > 5 as well.\n\nTwo cells updated instead of the six the rebuild touched - and in a big matrix it stays logarithmic.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "tree after update",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 6, 36, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              states: { "4,3": "found", "4,4": "found" },
              caption: "the two cells containing grid[3][2]",
            },
            { kind: "calc", label: "first cell", left: "4", op: "+", right: "2", result: "6" },
            { kind: "calc", label: "second cell", left: "34", op: "+", right: "2", result: "36" },
          ],
        },
        {
          title: "Query again · 40 − 24 − 14 + 8 = 10",
          body:
            "`prefix(4,3)` now adds `tree[5][4] = 4` and `tree[4][4] = 36` → 40. The three other corners did not change: 24, 14, 8.\n\n`40 − 24 = 16`, `16 − 14 = 2`, `2 + 8 = 10` - the second query returns 10. Every operation touched O(log m · log n) cells, which is the best of both worlds.",
          pseudoLine: 23,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 1, 8, 2],
                [0, 8, 14, 4, 24, 3],
                [0, 1, 3, 0, 4, 5],
                [0, 13, 22, 6, 36, 15],
                [0, 1, 1, 3, 4, 5],
              ],
              states: { "5,4": "found", "4,4": "found", "2,4": "active", "5,1": "active", "2,1": "active" },
            },
            { kind: "calc", left: "40", op: "−", right: "24", result: "16" },
            { kind: "calc", left: "16", op: "−", right: "14", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "8", result: "10", verdict: "match" },
            { kind: "answer", label: "sumRegion", value: "10", sub: "O(log m · log n) per operation" },
          ],
        },
      ],
    },
  ],
};
