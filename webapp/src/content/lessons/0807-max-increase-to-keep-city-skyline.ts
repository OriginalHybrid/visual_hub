import type { Lesson } from "../../lib/types";

/** Canonical LeetCode example grid. */
const grid: number[][] = [
  [3, 0, 8, 4],
  [2, 4, 5, 7],
  [9, 2, 6, 3],
  [0, 3, 1, 0],
];

/** A copy of the grid with one cell overwritten - used to show a "tried" height. */
const withCell = (r: number, c: number, value: number): number[][] =>
  grid.map((row, i) => (i === r ? row.map((x, j) => (j === c ? value : x)) : row));

export const maxIncreaseToKeepCitySkyline: Lesson = {
  question: 807,
  statement:
    "You are given an `n × n` grid where `grid[r][c]` is the height of the building at row `r`, column `c`. The skyline seen from the west or east is the maximum of each row; from the north or south it is the maximum of each column. You may raise buildings, but every skyline must stay exactly the same. Return the maximum total height increase.",
  example: {
    input: "grid = [[3,0,8,4],[2,4,5,7],[9,2,6,3],[0,3,1,0]]",
    output: "35",
    explanation:
      "Row maxima are 8, 7, 9, 3 and column maxima are 9, 4, 8, 7. Each cell can rise to min(row max, col max), which adds 12 + 7 + 8 + 8 = 35.",
  },
  tags: ["Array", "Greedy", "Matrix"],
  approaches: [
    {
      id: "raise-and-recheck",
      name: "Raise one floor at a time",
      tagline: "Try one extra floor, recompute every skyline, and keep the raise only if nothing moved.",
      time: "O(n⁴ · H)",
      space: "O(1)",
      pseudocode: [
        "orig_row = [max(row) for row in grid]",
        "orig_col = [max(col) for col in zip(*grid)]",
        "total = 0",
        "for each cell (r, c):",
        "    start = grid[r][c]",
        "    h = start",
        "    repeat:",
        "        grid[r][c] = h + 1          # try one higher",
        "        new_row = [max(row) for row in grid]",
        "        new_col = [max(col) for col in zip(*grid)]",
        "        if new_row == orig_row and new_col == orig_col:",
        "            h += 1                  # raise accepted",
        "        else:",
        "            grid[r][c] = h          # undo",
        "            break",
        "    total += h - start",
        "return total",
      ],
      code: `def max_increase(grid):
    n = len(grid)
    orig_row = [max(row) for row in grid]
    orig_col = [max(col) for col in zip(*grid)]
    total = 0
    for r in range(n):
        for c in range(n):
            start = grid[r][c]
            h = start
            while True:
                grid[r][c] = h + 1
                row_max = [max(row) for row in grid]
                col_max = [max(col) for col in zip(*grid)]
                if row_max == orig_row and col_max == orig_col:
                    h += 1
                else:
                    grid[r][c] = h
                    break
            total += h - start
    return total`,
      steps: [
        {
          title: "Record the row skyline",
          body:
            "Before raising anything, capture what the skyline looks like now - it must not change. Seen from the west or east, the skyline is the tallest building of each row.\n\nRow 0 peaks at 8, row 1 at 7, row 2 at 9, row 3 at 3 - the highlighted cells are those peaks.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,2": "active", "1,3": "active", "2,0": "active", "3,1": "active" },
              caption: "the tallest building of each row is highlighted",
            },
            {
              kind: "hash",
              label: "orig_row",
              entries: [
                { key: "row 0", value: "8" },
                { key: "row 1", value: "7" },
                { key: "row 2", value: "9" },
                { key: "row 3", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Record the column skyline",
          body:
            "From the north or south the skyline is the tallest building of each column: column 0 peaks at 9, column 1 at 4, column 2 at 8, column 3 at 7.\n\nNow the skyline is frozen: any raise that changes one of these eight numbers is illegal.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "2,0": "active", "1,1": "active", "0,2": "active", "1,3": "active" },
              caption: "the tallest building of each column is highlighted",
            },
            {
              kind: "hash",
              label: "orig_col",
              entries: [
                { key: "col 0", value: "9" },
                { key: "col 1", value: "4" },
                { key: "col 2", value: "8" },
                { key: "col 3", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Cell (0,0): try 4",
          body:
            "The outer loops reach (0,0), currently 3. The inner loop tries one floor higher: write 4 there and recompute every row maximum.\n\nRow 0 now reads [4, 0, 8, 4] - its max is still 8, because the 8 at (0,2) dominates. The try changed nothing.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: withCell(0, 0, 4),
              states: { "0,0": "active" },
              caption: "trying 4 at (0,0)",
            },
            {
              kind: "hash",
              label: "orig_row",
              entries: [
                { key: "row 0", value: "8", state: "active" },
                { key: "row 1", value: "7" },
                { key: "row 2", value: "9" },
                { key: "row 3", value: "3" },
              ],
            },
            {
              kind: "vars",
              label: "recomputed",
              items: [
                { name: "row 0 max", value: "8" },
                { name: "changed?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Recompute the columns: still 9",
          body:
            "The same try must be checked against the column skyline. Column 0 becomes [4, 2, 9, 0] - max still 9, thanks to the 9 at (2,0).\n\nBoth skylines survived, so the comparison on the next line can only agree.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: withCell(0, 0, 4),
              states: { "0,0": "active" },
            },
            {
              kind: "hash",
              label: "orig_col",
              entries: [
                { key: "col 0", value: "9", state: "active" },
                { key: "col 1", value: "4" },
                { key: "col 2", value: "8" },
                { key: "col 3", value: "7" },
              ],
            },
            {
              kind: "vars",
              label: "recomputed",
              items: [
                { name: "col 0 max", value: "9" },
                { name: "changed?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Both unchanged → keep the raise",
          body:
            "`new_row == orig_row` and `new_col == orig_col`, so the `if` passes and `h` becomes 4. The same test accepts 5, 6, 7 and 8 - each keeps row 0 at 8 and column 0 at 9.\n\nOnly that comparison decides whether a raise survives; the grid itself is the only state.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: withCell(0, 0, 4),
              states: { "0,0": "found" },
              caption: "4 accepted - 5, 6, 7, 8 pass the same test",
            },
            {
              kind: "vars",
              items: [
                { name: "row 0 skyline", value: "8 (same)" },
                { name: "col 0 skyline", value: "9 (same)" },
                { name: "h", value: "4 → 8", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Try 9: the row max moves",
          body:
            "With the cell at 8, the next try writes 9. Row 0 becomes [9, 0, 8, 4] - this cell is now the tallest in its row, so the recomputed row max is 9.\n\nCompute first: 9 is not 8.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: withCell(0, 0, 9),
              states: { "0,0": "compare" },
              caption: "trying 9 at (0,0)",
            },
            {
              kind: "vars",
              label: "recomputed",
              items: [
                { name: "row 0 max", value: "9", state: "found" },
                { name: "orig_row[0]", value: "8" },
                { name: "changed?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "9 ≠ 8 → undo and break",
          body:
            "The row skyline changed, so the else branch runs: restore the cell to 8 and `break`. The while loop for (0,0) is over.\n\nThe surviving height 8 is exactly min(row max, col max) = min(8, 9) - no raise can beat the smaller skyline.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: withCell(0, 0, 8),
              states: { "0,0": "compare" },
              caption: "restored to 8",
            },
            {
              kind: "vars",
              items: [
                { name: "h (kept)", value: "8" },
                { name: "loop", value: "break" },
              ],
            },
          ],
        },
        {
          title: "Increase for (0,0): 8 − 3 = 5",
          body:
            "After the loop, `h - start` is the increase that survived for this cell: 8 − 3 = 5. Add it to the running total.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "−",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "surviving height minus original",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "5", state: "new" }],
            },
          ],
        },
        {
          title: "Cell (0,1): try 5",
          body:
            "Move to the next cell, which starts at 0. Its row max is 8 again, but column 1 peaks at 4 - so 4 is the real limit. The loop still has to discover that by trying: write 5 and recompute column 1.\n\nColumn 1 becomes [5, 4, 2, 3] - max 5, which is not the original 4.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [8, 5, 8, 4],
                [2, 4, 5, 7],
                [9, 2, 6, 3],
                [0, 3, 1, 0],
              ],
              states: { "0,1": "compare" },
              caption: "trying 5 at (0,1) - (0,0) is already 8",
            },
            {
              kind: "hash",
              label: "orig_col",
              entries: [
                { key: "col 0", value: "9" },
                { key: "col 1", value: "5 ← changed!", state: "found" },
                { key: "col 2", value: "8" },
                { key: "col 3", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Undo: keep 4",
          body:
            "5 breaks the column skyline, so restore 4 and stop raising this cell. 4 is min(8, 4) - again the smaller skyline wins.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [8, 4, 8, 4],
                [2, 4, 5, 7],
                [9, 2, 6, 3],
                [0, 3, 1, 0],
              ],
              states: { "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "h (kept)", value: "4" },
                { name: "loop", value: "break" },
              ],
            },
          ],
        },
        {
          title: "Increase for (0,1): 4 − 0 = 4",
          body: "Add the surviving increase: total = 5 + 4 = 9.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "All 16 cells checked → 35",
          body:
            "The same while loop runs for every cell. Row 0 alone gives 5 + 4 + 0 + 3 = 12, and the four rows sum to 12 + 7 + 8 + 8 = 35.\n\nEvery raise was validated against the full skyline, so the result is optimal - but each validation rescanned the whole grid, which makes this the slow approach.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              label: "increase per row",
              items: [
                { name: "row 0", value: "12" },
                { name: "row 1", value: "7" },
                { name: "row 2", value: "8" },
                { name: "row 3", value: "8" },
                { name: "total", value: "35", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "35", sub: "every raise verified against the skyline" },
          ],
        },
      ],
    },
    {
      id: "rescan-per-cell",
      name: "Rescan maxima per cell",
      tagline: "Decide the limit directly: a cell may reach the smaller of its row max and column max.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for each cell (r, c):",
        "    row_max = max(grid[r])",
        "    col_max = max(grid[i][c] for i in range(n))",
        "    limit = min(row_max, col_max)",
        "    total += limit - grid[r][c]",
        "return total",
      ],
      code: `def max_increase(grid):
    n = len(grid)
    total = 0
    for r in range(n):
        for c in range(n):
            row_max = max(grid[r])
            col_max = max(grid[i][c] for i in range(n))
            limit = min(row_max, col_max)
            total += limit - grid[r][c]
    return total`,
      steps: [
        {
          title: "Cell (0,0): rescan row 0",
          body:
            "No more guessing floor by floor. A building can never exceed its row skyline or its column skyline, so the tallest legal height is simply min(row max, col max).\n\nFor (0,0) the row is scanned from scratch: [3, 0, 8, 4] → row_max = 8.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,0": "active", "0,1": "visited", "0,2": "visited", "0,3": "visited" },
            },
            {
              kind: "array",
              label: "row 0",
              values: [3, 0, 8, 4],
              states: { 2: "found" },
              pointers: [{ name: "max", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "row_max", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Rescan column 0",
          body:
            "Read the column downward: [3, 2, 9, 0] → col_max = 9. The 9 at (2,0) is the tallest building in the whole column.\n\nNothing was remembered from one cell to the next - both scans start from zero every time.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,0": "active", "1,0": "visited", "2,0": "visited", "3,0": "visited" },
            },
            {
              kind: "array",
              label: "column 0",
              values: [3, 2, 9, 0],
              indexLabels: ["(0,0)", "(1,0)", "(2,0)", "(3,0)"],
              states: { 2: "found" },
              pointers: [{ name: "max", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "col_max", value: "9", state: "active" }] },
          ],
        },
        {
          title: "Limit = min(8, 9) = 8",
          body:
            "A raise must keep row 0 at most 8 and column 0 at most 9, so the tallest legal height is the smaller bound: min(8, 9) = 8.\n\nThe row is the binding skyline here.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "row_max", value: "8" },
                { name: "col_max", value: "9" },
                { name: "limit", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Increase 8 − 3 = 5",
          body: "The cell is 3 tall and may become 8, so add 8 − 3 = 5 to the total.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Cell (0,1): column gives 4",
          body:
            "The next cell rescans row 0 and finds 8 again - the same four numbers, recomputed. Column 1 = [0, 4, 2, 3] → col_max = 4.\n\nmin(8, 4) = 4, so this cell rises from 0 to 4: +4, total 9.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "active", "1,1": "visited", "2,1": "visited", "3,1": "visited" },
            },
            {
              kind: "array",
              label: "column 1",
              values: [0, 4, 2, 3],
              indexLabels: ["(0,1)", "(1,1)", "(2,1)", "(3,1)"],
              states: { 1: "found" },
              pointers: [{ name: "max", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "row_max", value: "8 (rescanned)" },
                { name: "col_max", value: "4" },
                { name: "total", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cell (0,3): column max 7 → +3",
          body:
            "Column 3 = [4, 7, 3, 0] → col_max = 7, and row max is still 8, so the limit is 7 and the cell grows 4 → 7: +3.\n\nRow 0 is finished: 5 + 4 + 0 + 3 = 12.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "active" },
            },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "row 0 limit", value: "7" },
                { name: "row 0 total", value: "12", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cell (3,2): the row wins this time",
          body:
            "Row 3 = [0, 3, 1, 0] → row_max = 3. Column 2 = [8, 5, 6, 1] → col_max = 8.\n\nNow min(3, 8) = 3: the row is the tighter skyline, and the cell grows 1 → 3 for +2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "active",
                "3,3": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "visited",
              },
            },
            {
              kind: "array",
              label: "row 3",
              values: [0, 3, 1, 0],
              states: { 1: "found" },
              pointers: [{ name: "max", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "column 2",
              values: [8, 5, 6, 1],
              indexLabels: ["(0,2)", "(1,2)", "(2,2)", "(3,2)"],
              states: { 0: "found" },
              pointers: [{ name: "max", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "limit", value: "min(3, 8) = 3", state: "found" },
                { name: "increase", value: "3 − 1 = 2" },
              ],
            },
          ],
        },
        {
          title: "All cells: 35",
          body:
            "Summing the per-cell increases over the 16 cells gives 12 + 7 + 8 + 8 = 35.\n\nCorrect, but every cell re-scanned its whole row and column: n² cells × O(n) scan = O(n³). The maxima are being recomputed even though they never change.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              label: "increase per row",
              items: [
                { name: "row 0", value: "12" },
                { name: "row 1", value: "7" },
                { name: "row 2", value: "8" },
                { name: "row 3", value: "8" },
                { name: "total", value: "35", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "35", sub: "O(n³) - the maxima are recomputed for every cell" },
          ],
        },
      ],
    },
    {
      id: "precompute-skylines",
      name: "Precompute both skylines",
      tagline: "Compute the eight skyline numbers once, then every cell is one min and one subtraction.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "row_max = [max(row) for row in grid]",
        "col_max = [max(col) for col in zip(*grid)]",
        "total = 0",
        "for r in range(n):",
        "    for c in range(n):",
        "        limit = min(row_max[r], col_max[c])",
        "        total += limit - grid[r][c]",
        "return total",
      ],
      code: `def max_increase(grid):
    row_max = [max(row) for row in grid]
    col_max = [max(col) for col in zip(*grid)]
    total = 0
    for r in range(len(grid)):
        for c in range(len(grid)):
            limit = min(row_max[r], col_max[c])
            total += limit - grid[r][c]
    return total`,
      steps: [
        {
          title: "Row maxima in one pass",
          body:
            "The expensive part was rescanning. Do it once instead: `row_max[r]` stores the tallest building of each row - [8, 7, 9, 3].\n\nFrom now on every cell reads its row skyline in O(1).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,2": "active", "1,3": "active", "2,0": "active", "3,1": "active" },
            },
            {
              kind: "hash",
              label: "row_max",
              entries: [
                { key: "row 0", value: "8" },
                { key: "row 1", value: "7" },
                { key: "row 2", value: "9" },
                { key: "row 3", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Column maxima in one pass",
          body:
            "`zip(*grid)` flips the grid so that columns become rows, then `max` does the same job: [9, 4, 8, 7].\n\nTwo linear scans replace thousands of rescans.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "2,0": "active", "1,1": "active", "0,2": "active", "1,3": "active" },
            },
            {
              kind: "hash",
              label: "col_max",
              entries: [
                { key: "col 0", value: "9" },
                { key: "col 1", value: "4" },
                { key: "col 2", value: "8" },
                { key: "col 3", value: "7" },
              ],
            },
          ],
        },
        {
          title: "(0,0): min(8, 9) = 8 → +5",
          body:
            "For each cell the limit is the smaller of its two skylines: min(row_max[0], col_max[0]) = min(8, 9) = 8. The building is 3 tall, so the increase is 8 − 3 = 5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,0": "active" } },
            {
              kind: "vars",
              items: [
                { name: "row_max[0]", value: "8" },
                { name: "col_max[0]", value: "9" },
                { name: "limit", value: "8", state: "found" },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "(0,1): min(8, 4) = 4 → +4",
          body:
            "Here the column skyline is smaller: min(8, 4) = 4. The increase is 4 − 0 = 4 and the total becomes 9.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "active" } },
            {
              kind: "vars",
              items: [
                { name: "row_max[0]", value: "8" },
                { name: "col_max[1]", value: "4" },
                { name: "limit", value: "4", state: "found" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "(0,2): a peak of both skylines → +0",
          body:
            "Cell (0,2) is already 8 - it is the row 0 peak and the column 2 peak at the same time. min(8, 8) = 8, so the increase is 8 − 8 = 0.\n\nNo cell can ever pass min(row, col): going higher would break one of the two skylines.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,2": "active" } },
            { kind: "calc", left: "8", op: "−", right: "8", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "9" }] },
          ],
        },
        {
          title: "(0,3): min(8, 7) = 7 → +3",
          body:
            "The last cell of row 0: min(8, 7) = 7 and 7 − 4 = 3. Row 0 is done: 5 + 4 + 0 + 3 = 12.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,3": "active" } },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3" },
            { kind: "vars", items: [{ name: "row 0 total", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Every row: 12 + 7 + 8 + 8",
          body:
            "The remaining rows add 7, 8 and 8 the same way, for a grand total of 35.\n\nEach cell did O(1) work after the two linear precomputations - O(n²) overall, and the skyline arrays are only O(n).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found",
                "1,0": "found", "1,1": "found", "1,2": "found", "1,3": "found",
                "2,0": "found", "2,1": "found", "2,2": "found", "2,3": "found",
                "3,0": "found", "3,1": "found", "3,2": "found", "3,3": "found",
              },
            },
            {
              kind: "vars",
              label: "increase per row",
              items: [
                { name: "row 0", value: "12" },
                { name: "row 1", value: "7" },
                { name: "row 2", value: "8" },
                { name: "row 3", value: "8" },
                { name: "total", value: "35", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 35",
          body:
            "Every building was raised as far as its two skylines allow, and no skyline changed - so 35 is both achievable and the maximum.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "35", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
  ],
};
