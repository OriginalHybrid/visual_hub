import type { Lesson } from "../../lib/types";

export const numberOfCornerRectangles: Lesson = {
  question: 750,
  statement:
    "Given an `m × n` matrix `grid` of 0s and 1s, count the axis-aligned rectangles whose four corners are all 1. A rectangle is identified by its two rows and two columns, so a different row pair or column pair counts as a different rectangle.",
  example: {
    input: "grid = [[1,1,1],[1,1,1],[1,1,1]]",
    output: "9",
    explanation: "3 ways to pick 2 rows × 3 ways to pick 2 columns = 9 rectangles.",
  },
  tags: ["Array", "Math", "Matrix"],
  approaches: [
    {
      id: "four-loops",
      name: "Four nested loops",
      tagline: "Try every pair of rows with every pair of columns and test the four corners.",
      time: "O(m² · n²)",
      space: "O(1)",
      pseudocode: [
        "ans = 0",
        "for each pair of rows r1 < r2:",
        "    for each pair of columns c1 < c2:",
        "        if grid[r1][c1] and grid[r2][c1] and grid[r1][c2] and grid[r2][c2]:",
        "            ans += 1",
        "return ans",
      ],
      code: `def count_corner_rectangles(grid):
    m, n = len(grid), len(grid[0])
    ans = 0
    for r1 in range(m):
        for r2 in range(r1 + 1, m):
            for c1 in range(n):
                for c2 in range(c1 + 1, n):
                    if (grid[r1][c1] and grid[r2][c1]
                            and grid[r1][c2] and grid[r2][c2]):
                        ans += 1
    return ans`,
      steps: [
        {
          title: "Four nested loops",
          body:
            "A rectangle is fully determined by two rows `r1 < r2` and two columns `c1 < c2` - its corners are `(r1,c1)`, `(r1,c2)`, `(r2,c1)`, `(r2,c2)`.\n\nThe literal solution enumerates every such combination. On this 3 × 3 grid: `C(3,2) = 3` row pairs times `C(3,2) = 3` column pairs = **9 candidates**.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              caption: "every cell is 1 in this example",
            },
            {
              kind: "calc",
              label: "candidate rectangles",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdictText: "3 row pairs × 3 column pairs",
            },
          ],
        },
        {
          title: "Fix rows 0,1 and columns 0,1",
          body:
            "Pin `r1 = 0, r2 = 1` and `c1 = 0, c2 = 1`. The four loops have chosen one candidate, and only its corners matter now.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare", "1,1": "active" },
              caption: "corners (0,0), (0,1), (1,0), (1,1)",
            },
          ],
        },
        {
          title: "Read the four corners",
          body:
            "The `if` reads exactly those cells: `grid[0][0] = 1`, `grid[0][1] = 1`, `grid[1][0] = 1`, `grid[1][1] = 1`.\n\nFour lookups - that is the entire cost of testing one candidate.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "grid[0][0]", value: "1" },
                { name: "grid[0][1]", value: "1" },
                { name: "grid[1][0]", value: "1" },
                { name: "grid[1][1]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "All four are 1 → ans = 1",
          body:
            "Every corner is 1, so the condition holds and `ans` increments to 1: one rectangle with rows 0-1 and columns 0-1.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "one valid rectangle",
            },
            { kind: "vars", items: [{ name: "ans", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Next column pair: ans = 3",
          body:
            "The inner loops continue: `(c1, c2) = (0,2)` passes, then `(1,2)` passes too. Rows 0-1 alone therefore yield 3 rectangles - exactly one per column pair.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,1": "active", "0,2": "compare", "1,1": "compare", "1,2": "active" },
              caption: "last column pair for rows 0-1",
            },
            { kind: "vars", items: [{ name: "ans", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Tally the row pairs",
          body:
            "The outer loops repeat the same scan for every row pair. Here each of the 3 row pairs meets 3 all-1 column pairs, so the tally is `3 + 3 + 3 = 9`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "rectangles per row pair",
              entries: [
                { key: "rows 0-1", value: "3" },
                { key: "rows 0-2", value: "3" },
                { key: "rows 1-2", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 9",
          body:
            "All candidates have been checked and `ans = 9` is returned.\n\nThe brute force is honest but wasteful: each pair of rows re-reads the same columns from scratch. The next approach shares that work.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "9", sub: "3 row pairs × 3 column pairs" },
          ],
        },
      ],
    },
    {
      id: "row-pairs",
      name: "Row pairs × shared columns",
      tagline: "For every pair of rows, count the columns that are 1 in both - any two of them close a rectangle.",
      time: "O(m² · n)",
      space: "O(m · n)",
      pseudocode: [
        "ones = [[c for c in row if grid[r][c] == 1] for each row r]",
        "ans = 0",
        "for i in 0..m-1:",
        "    for j in 0..i-1:",
        "        k = number of columns in both ones[i] and ones[j]",
        "        ans += k * (k - 1) // 2",
        "return ans",
      ],
      code: `def count_corner_rectangles(grid):
    ones = [[c for c, v in enumerate(row) if v] for row in grid]
    ans = 0
    for i in range(len(ones)):
        for j in range(i):
            k = len(set(ones[i]) & set(ones[j]))
            ans += k * (k - 1) // 2
    return ans`,
      steps: [
        {
          title: "Rows as lists of 1-columns",
          body:
            "Precompute where the 1s are: row 0 → `[0, 1, 2]`, and the same for rows 1 and 2.\n\nA rectangle between two rows exists exactly at a column that appears in both lists - so the problem becomes intersecting lists instead of re-reading corners.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
            },
            {
              kind: "hash",
              label: "ones",
              entries: [
                { key: "row 0", value: "[0, 1, 2]" },
                { key: "row 1", value: "[0, 1, 2]" },
                { key: "row 2", value: "[0, 1, 2]" },
              ],
            },
          ],
        },
        {
          title: "Pair rows 0 and 1",
          body:
            "Take `i = 1` and `j = 0`. Intersect `[0, 1, 2]` with `[0, 1, 2]`: every column is shared, so `k = 3`.\n\nEach shared column is a place where both rows have a 1 - a candidate side of a rectangle.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "rows 0 and 1 are being paired",
            },
            {
              kind: "hash",
              label: "ones",
              entries: [
                { key: "row 0", value: "[0, 1, 2]", state: "active" },
                { key: "row 1", value: "[0, 1, 2]", state: "active" },
                { key: "row 2", value: "[0, 1, 2]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "3", state: "found" }] },
          ],
        },
        {
          title: "k = 3 → 3·2 = 6",
          body:
            "`k` shared columns offer `k` choices for the left side and `k − 1` for the right side: `3 · 2 = 6` ordered column pairs.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "k = 3 shared columns",
            },
            { kind: "calc", label: "k · (k − 1)", left: "3", op: "·", right: "2", result: "6" },
          ],
        },
        {
          title: "Halve it → ans = 3",
          body:
            "`(0,1)` and `(1,0)` describe the same rectangle, so ordered pairs double-count: `6 // 2 = 3` rectangles. `ans` becomes 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
              caption: "3 rectangles between rows 0 and 1",
            },
            {
              kind: "calc",
              label: "C(3, 2)",
              left: "6",
              op: "÷",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 rectangles from this row pair",
            },
            { kind: "vars", items: [{ name: "ans", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pair rows 0 and 2: ans = 6",
          body:
            "Next pair: `i = 2, j = 0` shares the same 3 columns, so it adds another 3: `ans = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "2,0": "active", "2,1": "active", "2,2": "active" },
              caption: "rows 0 and 2",
            },
            { kind: "vars", items: [{ name: "ans", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Pair rows 1 and 2: ans = 9",
          body:
            "Last pair `i = 2, j = 1` - again 3 shared columns, `ans = 9`.\n\nOnly 3 row pairs were examined, each doing one pass over the columns: `m² · n` work instead of `m² · n²`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active", "2,0": "active", "2,1": "active", "2,2": "active" },
              caption: "rows 1 and 2",
            },
            { kind: "vars", items: [{ name: "ans", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Return 9",
          body:
            "Every row pair has been intersected with every earlier one, and `ans = 9` is returned.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "9", sub: "O(m² · n) time" },
          ],
        },
      ],
    },
    {
      id: "column-pairs",
      name: "Column pairs × shared rows",
      tagline: "The same counting trick transposed: pair columns and count the rows that are 1 in both.",
      time: "O(n² · m)",
      space: "O(m · n)",
      pseudocode: [
        "cols = [[r for r in range(m) if grid[r][c] == 1] for each column c]",
        "ans = 0",
        "for c1 in 0..n-1:",
        "    for c2 in c1+1..n-1:",
        "        k = number of rows in both cols[c1] and cols[c2]",
        "        ans += k * (k - 1) // 2",
        "return ans",
      ],
      code: `def count_corner_rectangles(grid):
    m, n = len(grid), len(grid[0])
    cols = [[r for r in range(m) if grid[r][c]] for c in range(n)]
    ans = 0
    for c1 in range(n):
        for c2 in range(c1 + 1, n):
            k = len(set(cols[c1]) & set(cols[c2]))
            ans += k * (k - 1) // 2
    return ans`,
      steps: [
        {
          title: "Columns as lists of 1-rows",
          body:
            "Nothing about the counting changes if we swap rows and columns: column 0 has 1s in rows `[0, 1, 2]`, and so do columns 1 and 2.\n\nThe cost flips to `n² · m`. For a tall, narrow grid (`m ≫ n`) that is much cheaper - pick the orientation whose outer dimension is smaller.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
            },
            {
              kind: "hash",
              label: "cols",
              entries: [
                { key: "col 0", value: "[0, 1, 2]" },
                { key: "col 1", value: "[0, 1, 2]" },
                { key: "col 2", value: "[0, 1, 2]" },
              ],
            },
          ],
        },
        {
          title: "Pair columns 0 and 1: k = 3",
          body:
            "Take `c1 = 0, c2 = 1`. The shared rows are `{0, 1, 2}`, so `k = 3` rows contain a 1 in both columns.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "active", "1,1": "compare", "2,0": "active", "2,1": "compare" },
              caption: "columns 0 and 1",
            },
            { kind: "vars", items: [{ name: "k", value: "3", state: "found" }] },
          ],
        },
        {
          title: "k = 3 → 3·2 = 6",
          body: "`k = 3` shared rows give `3 · 2 = 6` ordered row pairs - one per choice of top and bottom.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active", "2,0": "active", "2,1": "active" },
              caption: "k = 3 shared rows",
            },
            { kind: "calc", label: "k · (k − 1)", left: "3", op: "·", right: "2", result: "6" },
          ],
        },
        {
          title: "Halve it → ans = 3",
          body: "Each rectangle is counted twice (top-bottom and bottom-top), so `6 // 2 = 3` and `ans = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found" },
              caption: "3 rectangles between columns 0 and 1",
            },
            {
              kind: "calc",
              label: "C(3, 2)",
              left: "6",
              op: "÷",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 rectangles from this column pair",
            },
            { kind: "vars", items: [{ name: "ans", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pair columns 0 and 2: ans = 6",
          body: "Columns 0 and 2 also share all 3 rows: `ans = 6`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,2": "compare", "1,0": "active", "1,2": "compare", "2,0": "active", "2,2": "compare" },
              caption: "columns 0 and 2",
            },
            { kind: "vars", items: [{ name: "ans", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Pair columns 1 and 2: ans = 9",
          body:
            "Last pair - again `k = 3`, so `ans = 9`.\n\nSame answer, different orientation: `C(3,2)` column pairs × `C(3,2)` row pairs.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: { "0,1": "active", "0,2": "compare", "1,1": "active", "1,2": "compare", "2,1": "active", "2,2": "compare" },
              caption: "columns 1 and 2",
            },
            { kind: "vars", items: [{ name: "ans", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Return 9",
          body: "All column pairs are done and `ans = 9` is returned.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "9", sub: "O(n² · m) time - best when n < m" },
          ],
        },
      ],
    },
  ],
};
