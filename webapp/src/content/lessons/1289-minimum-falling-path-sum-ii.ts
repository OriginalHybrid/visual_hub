import type { Lesson } from "../../lib/types";

export const minimumFallingPathSumII: Lesson = {
  question: 1289,
  statement:
    "Given an `n × n` grid of integers, return the minimum sum of a falling path: pick exactly one cell in each row, and no two cells chosen in adjacent rows may share a column.",
  example: {
    input: "grid = [[1,2,3],[4,5,6],[7,8,9]]",
    output: "13",
    explanation: "The best path is 1 (column 0) → 5 (column 1) → 7 (column 0); consecutive cells never share a column and the sum is 1 + 5 + 7 = 13.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "Try every legal next column from every starting cell and keep the cheapest total.",
      time: "O(n · (n-1)^(m-1))",
      space: "O(m)",
      pseudocode: [
        "walk(i, j):",
        "    if i == m-1: return grid[i][j]",
        "    best = infinity",
        "    for k in 0..n-1:",
        "        if k != j:",
        "            best = min(best, walk(i+1, k))",
        "    return grid[i][j] + best",
        "return min(walk(0, j) for j in 0..n-1)",
      ],
      code: `def min_falling_path_sum(grid):
    m, n = len(grid), len(grid[0])

    def walk(i, j):
        if i == m - 1:
            return grid[i][j]
        best = float("inf")
        for k in range(n):
            if k != j:
                best = min(best, walk(i + 1, k))
        return grid[i][j] + best

    return min(walk(0, j) for j in range(n))`,
      steps: [
        {
          title: "One cell per row, never the same column",
          body:
            "A falling path picks exactly one cell from each row, and the column must change between consecutive rows. With `n = 3` columns and `m = 3` rows there are 3 · 2 · 2 = **12 paths** - the recursion enumerates them all.\n\n`walk(i, j)` means: cheapest path from cell `(i, j)` down to the bottom row.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "a path starts anywhere in row 0",
            },
            {
              kind: "vars",
              items: [
                { name: "m × n", value: "3 × 3" },
                { name: "paths", value: "3 · 2 · 2 = 12" },
              ],
            },
          ],
        },
        {
          title: "Base case: the bottom row returns itself",
          body:
            "When `i == m - 1` there are no rows below, so `walk(2, j)` is just `grid[2][j]`: 7, 8 or 9.\n\nEvery path ends with one of these values.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "walk(2, 0)", value: "7" },
                { name: "walk(2, 1)", value: "8" },
                { name: "walk(2, 2)", value: "9" },
              ],
            },
          ],
        },
        {
          title: "From (1, 1): 5 + min(7, 9)",
          body:
            "Cell `(1, 1)` may fall into row 2 at column 0 or 2 - not column 1. Those cost `walk(2, 0) = 7` and `walk(2, 2) = 9`.\n\nSo `walk(1, 1) = 5 + min(7, 9) = 5 + 7 = 12`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "active", "2,0": "compare", "2,2": "compare", "2,1": "out" },
              caption: "column 1 is forbidden right below column 1",
            },
            { kind: "calc", label: "walk(1, 1)", left: "5", op: "+", right: "min(7, 9)", result: "12" },
          ],
        },
        {
          title: "From (1, 2): 6 + min(7, 8)",
          body:
            "Cell `(1, 2)` may fall into columns 0 or 1: `walk(2, 0) = 7`, `walk(2, 1) = 8`.\n\n`6 + min(7, 8) = 6 + 7 = 13`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,2": "active", "2,0": "compare", "2,1": "compare", "2,2": "out" },
            },
            { kind: "calc", label: "walk(1, 2)", left: "6", op: "+", right: "min(7, 8)", result: "13" },
          ],
        },
        {
          title: "From (1, 0): 4 + min(8, 9)",
          body:
            "Cell `(1, 0)` may fall into columns 1 or 2: `walk(2, 1) = 8`, `walk(2, 2) = 9`.\n\n`4 + min(8, 9) = 4 + 8 = 12`. Row 1 is now summarized as `[12, 12, 13]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,0": "active", "2,1": "compare", "2,2": "compare", "2,0": "out" },
            },
            { kind: "calc", label: "walk(1, 0)", left: "4", op: "+", right: "min(8, 9)", result: "12" },
          ],
        },
        {
          title: "Start at (0, 0): 1 + min(12, 13)",
          body:
            "Now row 0 uses row 1's answers. From `(0, 0)` the next cell can be `(1, 1)` or `(1, 2)`, costing 12 and 13.\n\n`walk(0, 0) = 1 + min(12, 13) = 1 + 12 = 13`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "1,1": "compare", "1,2": "compare", "1,0": "out" },
            },
            { kind: "calc", label: "walk(0, 0)", left: "1", op: "+", right: "min(12, 13)", result: "13" },
          ],
        },
        {
          title: "Start at (0, 1): 2 + min(12, 13)",
          body:
            "From `(0, 1)` the next cell can be `(1, 0)` or `(1, 2)`: costs 12 and 13.\n\n`2 + min(12, 13) = 2 + 12 = 14`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,1": "active", "1,0": "compare", "1,2": "compare", "1,1": "out" },
            },
            { kind: "calc", label: "walk(0, 1)", left: "2", op: "+", right: "min(12, 13)", result: "14" },
          ],
        },
        {
          title: "Start at (0, 2): 3 + min(12, 12)",
          body:
            "From `(0, 2)` the next cell can be `(1, 0)` or `(1, 1)`, both costing 12.\n\n`3 + min(12, 12) = 3 + 12 = 15`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,2": "active", "1,0": "compare", "1,1": "compare", "1,2": "out" },
            },
            { kind: "calc", label: "walk(0, 2)", left: "3", op: "+", right: "min(12, 12)", result: "15" },
          ],
        },
        {
          title: "Best root: min(13, 14, 15) = 13",
          body:
            "The answer is the cheapest of the three starting columns: **13**, along `1 → 5 → 7`.\n\nThe recursion is correct but re-solves the same suffixes many times - with `n = 50` columns it is hopeless. The DP approaches fix that.",
          pseudoLine: 8,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Exponential blow-up",
            text: "Each row multiplies the branches by n - 1, so the work grows like n · (n-1)^(m-1).",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "found", "1,1": "found", "2,0": "found" },
              caption: "winning path: 1 → 5 → 7 = 13",
            },
            { kind: "answer", label: "return", value: "13", sub: "1 + 5 + 7" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "Row DP scanning all columns",
      tagline: "Keep the best total per column and, for each new cell, scan the whole row above except its own column.",
      time: "O(m · n²)",
      space: "O(n)",
      pseudocode: [
        "dp = first row of grid",
        "for i in 1..m-1:",
        "    new_row = []",
        "    for j in 0..n-1:",
        "        best = min(dp[k] for k != j)",
        "        new_row.append(grid[i][j] + best)",
        "    dp = new_row",
        "return min(dp)",
      ],
      code: `def min_falling_path_sum(grid):
    dp = list(grid[0])
    for i in range(1, len(grid)):
        new_row = []
        for j in range(len(grid[0])):
            best = min(dp[k] for k in range(len(dp)) if k != j)
            new_row.append(grid[i][j] + best)
        dp = new_row
    return min(dp)`,
      steps: [
        {
          title: "dp = row 0",
          body:
            "`dp[j]` stores the cheapest falling sum that ends at column `j` of the row processed so far. For row 0 that is just the row itself: `[1, 2, 3]`.\n\nEach new row is built entirely from this array.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "dp", values: [1, 2, 3] },
          ],
        },
        {
          title: "Row 1, j = 0: 4 + min(2, 3)",
          body:
            "To land at `(1, 0)` we may come from any column of row 0 except 0: `dp[1] = 2` or `dp[2] = 3`. The cheaper is 2.\n\n`new_row[0] = 4 + min(2, 3) = 6`. Column 0 is crossed out in the array - it is forbidden.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,0": "active", "0,1": "compare", "0,2": "compare", "0,0": "out" },
            },
            {
              kind: "array",
              label: "dp (from row 0)",
              values: [1, 2, 3],
              states: { 0: "out", 1: "compare", 2: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", label: "new_row[0]", left: "4", op: "+", right: "min(2, 3)", result: "6" },
          ],
        },
        {
          title: "Row 1, j = 1: 5 + min(1, 3)",
          body:
            "Same rule: exclude column 1, so the candidates are `dp[0] = 1` and `dp[2] = 3`.\n\n`new_row[1] = 5 + min(1, 3) = 5 + 1 = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "active", "0,0": "compare", "0,2": "compare", "0,1": "out" },
            },
            {
              kind: "array",
              label: "dp (from row 0)",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "out", 2: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "new_row[1]", left: "5", op: "+", right: "min(1, 3)", result: "6" },
          ],
        },
        {
          title: "Row 1, j = 2: 6 + min(1, 2)",
          body:
            "Exclude column 2: `min(dp[0], dp[1]) = min(1, 2) = 1`.\n\n`new_row[2] = 6 + min(1, 2) = 6 + 1 = 7`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,2": "active", "0,0": "compare", "0,1": "compare", "0,2": "out" },
            },
            {
              kind: "array",
              label: "dp (from row 0)",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "out" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "new_row[2]", left: "6", op: "+", right: "min(1, 2)", result: "7" },
          ],
        },
        {
          title: "Row 1 done: dp = [6, 6, 7]",
          body:
            "The new row replaces `dp`. These are the cheapest sums ending in each column of row 1: `[6, 6, 7]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "array", label: "dp", values: [6, 6, 7], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Row 2, j = 0: 7 + min(6, 7)",
          body:
            "Now `dp` describes row 1. Landing at `(2, 0)` excludes column 0: `min(6, 7) = 6`.\n\n`7 + min(6, 7) = 7 + 6 = 13`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "2,0": "active", "1,1": "compare", "1,2": "compare", "1,0": "out" },
            },
            {
              kind: "array",
              label: "dp (from row 1)",
              values: [6, 6, 7],
              states: { 0: "out", 1: "compare", 2: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", label: "new_row[0]", left: "7", op: "+", right: "min(6, 7)", result: "13" },
          ],
        },
        {
          title: "Row 2, j = 1: 8 + min(6, 7)",
          body:
            "Exclude column 1: candidates `dp[0] = 6` and `dp[2] = 7`.\n\n`8 + min(6, 7) = 8 + 6 = 14`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "2,1": "active", "1,0": "compare", "1,2": "compare", "1,1": "out" },
            },
            {
              kind: "array",
              label: "dp (from row 1)",
              values: [6, 6, 7],
              states: { 0: "compare", 1: "out", 2: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "new_row[1]", left: "8", op: "+", right: "min(6, 7)", result: "14" },
          ],
        },
        {
          title: "Row 2, j = 2: 9 + min(6, 6)",
          body:
            "Exclude column 2: `min(dp[0], dp[1]) = min(6, 6) = 6`.\n\n`9 + min(6, 6) = 9 + 6 = 15`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "2,2": "active", "1,0": "compare", "1,1": "compare", "1,2": "out" },
            },
            {
              kind: "array",
              label: "dp (from row 1)",
              values: [6, 6, 7],
              states: { 0: "compare", 1: "compare", 2: "out" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "new_row[2]", left: "9", op: "+", right: "min(6, 6)", result: "15" },
          ],
        },
        {
          title: "Answer: min([13, 14, 15]) = 13",
          body:
            "The last row holds the best total ending in each column; the smallest one is the answer: **13**.\n\nEvery cell scans the row above, so the total is O(m · n²). The next approach removes that inner scan.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            { kind: "array", label: "final dp", values: [13, 14, 15], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "13", sub: "O(m·n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "min-and-second-min",
      name: "Min and second min per row",
      tagline: "Each cell only ever wants the row's smallest value - or the second smallest when its own column holds the smallest.",
      time: "O(m · n)",
      space: "O(1) extra",
      pseudocode: [
        "for i in 1..m-1:",
        "    smallest = min(previous row)",
        "    j_min = index of smallest",
        "    second = min(previous row except j_min)",
        "    for j in 0..n-1:",
        "        grid[i][j] += second if j == j_min else smallest",
        "return min(last row)",
      ],
      code: `def min_falling_path_sum(grid):
    for i in range(1, len(grid)):
        prev = grid[i - 1]
        smallest = min(prev)
        j_min = prev.index(smallest)
        second = min(prev[k] for k in range(len(prev)) if k != j_min)
        for j in range(len(grid[0])):
            grid[i][j] += second if j == j_min else smallest
    return min(grid[-1])`,
      steps: [
        {
          title: "Only the two smallest values matter",
          body:
            "For a cell in column `j`, the best cell above is the row's **smallest** value - unless that smallest sits in column `j`, in which case the **second smallest** is the best allowed. No other value can ever win.\n\nSo each row only needs its smallest and second smallest.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0: which two values do we need?",
            },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "?" },
                { name: "second", value: "?" },
              ],
            },
          ],
        },
        {
          title: "smallest = min(1, 2, 3) = 1",
          body: "Row 0 is `[1, 2, 3]`, so the smallest value is 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "found", "0,1": "muted", "0,2": "muted" },
            },
            { kind: "vars", items: [{ name: "smallest", value: "min(1, 2, 3) = 1", state: "new" }] },
          ],
        },
        {
          title: "j_min = 0 (the min's column)",
          body:
            "The smallest value sits at column 0, so `j_min = 0`. A cell in column 0 may not reuse it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "muted", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "1" },
                { name: "j_min", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "second = min(2, 3) = 2",
          body: "The second smallest is the best value ignoring column 0: `min(2, 3) = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "out", "0,1": "compare", "0,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "1" },
                { name: "j_min", value: "0" },
                { name: "second", value: "min(2, 3) = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1, j = 0: 4 + second(2)",
          body:
            "`j == j_min`, so the cell above in the same column is forbidden - use the second smallest, 2.\n\n`grid[1][0] = 4 + 2 = 6`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,0": "active", "0,0": "out", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "grid[1][0]", left: "4", op: "+", right: "second = 2", result: "6" },
          ],
        },
        {
          title: "Row 1, j = 1: 5 + smallest(1)",
          body: "`j = 1` is not `j_min`, so the smallest value 1 is allowed.\n\n`grid[1][1] = 5 + 1 = 6`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "active", "0,1": "out", "0,0": "compare" },
            },
            { kind: "calc", label: "grid[1][1]", left: "5", op: "+", right: "smallest = 1", result: "6" },
          ],
        },
        {
          title: "Row 1, j = 2: 6 + smallest(1)",
          body: "Again not the min column: `6 + 1 = 7`. Row 1 is now `[6, 6, 7]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,2": "active", "0,2": "out", "0,0": "compare" },
            },
            { kind: "calc", label: "grid[1][2]", left: "6", op: "+", right: "smallest = 1", result: "7" },
          ],
        },
        {
          title: "New row: smallest = 6",
          body: "Row 1 is `[6, 6, 7]`. Its smallest value is 6, at column 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [6, 6, 7],
                [7, 8, 9],
              ],
              states: { "1,0": "found", "1,1": "muted", "1,2": "muted" },
            },
            { kind: "vars", items: [{ name: "smallest", value: "min(6, 6, 7) = 6", state: "new" }] },
          ],
        },
        {
          title: "second = min(6, 7) = 6",
          body:
            "Ignoring column 0 leaves `[6, 7]`, so the second smallest is 6. The two values happen to be equal - that is fine: a duplicate minimum still leaves a valid 6 for column 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [6, 6, 7],
                [7, 8, 9],
              ],
              states: { "1,0": "out", "1,1": "compare", "1,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "6" },
                { name: "j_min", value: "0" },
                { name: "second", value: "min(6, 7) = 6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 2, j = 0: 7 + second(6)",
          body: "Same column as the minimum → add the second smallest.\n\n`grid[2][0] = 7 + 6 = 13`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [6, 6, 7],
                [7, 8, 9],
              ],
              states: { "2,0": "active", "1,0": "out", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "grid[2][0]", left: "7", op: "+", right: "second = 6", result: "13" },
          ],
        },
        {
          title: "Row 2, j = 1 and j = 2",
          body:
            "Neither is the min column, so both add the smallest 6: `8 + 6 = 14` and `9 + 6 = 15`. Row 2 becomes `[13, 14, 15]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [6, 6, 7],
                [7, 8, 9],
              ],
              states: { "2,1": "active", "2,2": "active", "1,0": "compare" },
            },
            { kind: "calc", label: "grid[2][1]", left: "8", op: "+", right: "smallest = 6", result: "14" },
            { kind: "calc", label: "grid[2][2]", left: "9", op: "+", right: "smallest = 6", result: "15" },
          ],
        },
        {
          title: "Answer: min(13, 14, 15) = 13",
          body:
            "The last row holds the best totals; the minimum is **13**.\n\nEach row's min and second min are found in one pass and every next-row cell is O(1), so the whole grid is O(m · n) - the optimal approach.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [6, 6, 7],
                [13, 14, 15],
              ],
              states: { "2,0": "found" },
              caption: "the falling totals of the last row",
            },
            { kind: "answer", label: "return", value: "13", sub: "O(m·n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
