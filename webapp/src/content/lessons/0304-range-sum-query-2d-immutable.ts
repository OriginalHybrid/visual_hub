import type { Lesson } from "../../lib/types";

export const rangeSumQuery2DImmutable: Lesson = {
  question: 304,
  statement:
    "Given an `m × n` integer matrix that never changes, answer queries `sumRegion(row1, col1, row2, col2)`: the sum of all elements inside the rectangle whose corners are `(row1, col1)` and `(row2, col2)`, both inclusive.",
  example: {
    input:
      "matrix = [[3,0,1,4,2],[5,6,3,2,1],[1,2,0,1,5],[4,1,0,1,7],[1,0,3,0,5]], sumRegion(2, 1, 4, 3)",
    output: "8",
    explanation:
      "Rows 2-4, columns 1-3: (2+0+1) + (1+0+1) + (0+3+0) = 8. The other queries return 11 and 12.",
  },
  tags: ["Array", "Design", "Matrix", "Prefix Sum"],
  approaches: [
    {
      id: "scan-rectangle",
      name: "Scan the rectangle",
      tagline: "No preprocessing: for every query, add up each cell inside the rectangle.",
      time: "O(m · n) per query",
      space: "O(1)",
      pseudocode: [
        "sumRegion(matrix, row1, col1, row2, col2):",
        "    total = 0",
        "    for r from row1 to row2:",
        "        for c from col1 to col2:",
        "            total += matrix[r][c]",
        "    return total",
      ],
      code: `def sum_region(matrix, row1, col1, row2, col2):
    total = 0
    for r in range(row1, row2 + 1):
        for c in range(col1, col2 + 1):
            total += matrix[r][c]
    return total`,
      steps: [
        {
          title: "The query is a rectangle",
          body:
            "A query asks for the sum inside one rectangle: rows `2..4`, columns `1..3`, corners included.\n\nWith no preprocessing there is nothing to look up - we visit all (4 − 2 + 1) × (3 − 1 + 1) = **9 cells**.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "2,1": "compare",
                "2,2": "compare",
                "2,3": "compare",
                "3,1": "compare",
                "3,2": "compare",
                "3,3": "compare",
                "4,1": "compare",
                "4,2": "compare",
                "4,3": "compare",
              },
              caption: "sumRegion(2, 1, 4, 3) - the cells to add",
            },
            {
              kind: "vars",
              items: [
                { name: "row1", value: "2" },
                { name: "col1", value: "1" },
                { name: "row2", value: "4" },
                { name: "col2", value: "3" },
              ],
            },
          ],
        },
        {
          title: "total = 0, first row",
          body:
            "`total` starts at 0 and the outer loop fixes `r = 2`. The inner loop is about to walk `c = 1, 2, 3`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "2,1": "active", "2,2": "active", "2,3": "active" },
              caption: "row 2 is the first row of the query",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 2 + 0 + 1 = 3",
          body:
            "Add the three cells of row 2 that fall inside the rectangle.\n\n`total = 0 + 3 = 3`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "2,1": "found", "2,2": "found", "2,3": "found" },
            },
            { kind: "calc", left: "2 + 0", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Row 3: 1 + 0 + 1 = 2",
          body:
            "Next row inside the rectangle: `1, 0, 1`. Their sum is 2, and the running total becomes `3 + 2 = 5`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "3,1": "found",
                "3,2": "found",
                "3,3": "found",
              },
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Row 4: 0 + 3 + 0 = 3",
          body:
            "Last row of the rectangle: `0, 3, 0` → 3.\n\n`total = 5 + 3 = 8`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "visited",
                "4,1": "found",
                "4,2": "found",
                "4,3": "found",
              },
            },
            { kind: "calc", left: "0 + 3", op: "+", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "Both loops are exhausted, so return `total = 8`.\n\nIt is correct, but every query repeats the whole walk - with many queries that is exactly the cost we want to remove.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
                "3,1": "found",
                "3,2": "found",
                "3,3": "found",
                "4,1": "found",
                "4,2": "found",
                "4,3": "found",
              },
            },
            {
              kind: "answer",
              label: "sumRegion(2, 1, 4, 3)",
              value: "8",
              sub: "O(m · n) per query · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "row-prefix",
      name: "Prefix sums per row",
      tagline: "Precompute each row's running totals, then any row slice is one subtraction.",
      time: "O(m · n) build, O(m) per query",
      space: "O(m · n)",
      pseudocode: [
        "prefix[i][j] = sum of matrix[i][0..j-1]    # build once",
        "sumRegion(row1, col1, row2, col2):",
        "    total = 0",
        "    for r from row1 to row2:",
        "        total += prefix[r][col2+1] - prefix[r][col1]",
        "    return total",
      ],
      code: `def build_row_prefix(matrix):
    prefix = []
    for row in matrix:
        running = [0]
        for value in row:
            running.append(running[-1] + value)
        prefix.append(running)
    return prefix

def sum_region(prefix, row1, col1, row2, col2):
    total = 0
    for r in range(row1, row2 + 1):
        total += prefix[r][col2 + 1] - prefix[r][col1]
    return total`,
      steps: [
        {
          title: "One prefix row per matrix row",
          body:
            "Idea: store each row's running totals so one row slice is one subtraction: `prefix[i][j] = matrix[i][0] + ... + matrix[i][j-1]`.\n\nThe leading 0 makes `prefix[i][j]` the sum of the first `j` cells - a slice `[lo..hi]` is `prefix[i][hi + 1] - prefix[i][lo]`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active", "0,4": "active" },
              caption: "row 0 gets the first prefix row",
            },
            {
              kind: "array",
              label: "prefix[0]",
              values: [0, 3, 3, 4, 8, 10],
              caption: "j = 0..5: sum of the first j cells of row 0",
            },
          ],
        },
        {
          title: "Building it: 4 + 4 = 8",
          body:
            "Each new entry is `running[-1] + value`. When the loop reaches `j = 4`, `running[-1] = 4` and `matrix[0][3] = 4`, so `running.append(4 + 4) = 8`.\n\nThen `8 + 2 = 10` finishes the row.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "0,3": "compare" },
            },
            {
              kind: "array",
              label: "prefix[0]",
              values: [0, 3, 3, 4, 8, 10],
              states: { 3: "visited", 4: "found", 5: "visited" },
            },
            { kind: "calc", left: "4", op: "+", right: "4", result: "8" },
          ],
        },
        {
          title: "All five prefix rows",
          body:
            "Repeat for every row. Row `i`'s prefix array now answers \"sum of cells 0..j-1\" instantly, with `prefix[i][n]` holding the whole row sum.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 3, 3, 4, 8, 10],
                [0, 5, 11, 14, 16, 17],
                [0, 1, 3, 3, 4, 9],
                [0, 4, 5, 5, 6, 13],
                [0, 1, 1, 4, 4, 9],
              ],
              caption: "prefix[i][j] = sum of the first j cells of row i",
            },
          ],
        },
        {
          title: "Query row 2: 4 − 1 = 3",
          body:
            "For `r = 2` the slice is columns `1..3`, i.e. `prefix[2][4] - prefix[2][1] = 4 - 1 = 3`.\n\nCheck: row 2 cells 1..3 are `2 + 0 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "2,1": "active", "2,2": "active", "2,3": "active" },
            },
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 3, 3, 4, 8, 10],
                [0, 5, 11, 14, 16, 17],
                [0, 1, 3, 3, 4, 9],
                [0, 4, 5, 5, 6, 13],
                [0, 1, 1, 4, 4, 9],
              ],
              states: { "2,1": "compare", "2,4": "active" },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Running total: 0 + 3 = 3",
          body: "Add the row contribution to `total`, which started at 0.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Query row 3: 6 − 4 = 2",
          body:
            "`prefix[3][4] - prefix[3][1] = 6 - 4 = 2`.\n\nCheck: row 3 cells 1..3 are `1 + 0 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "3,1": "active", "3,2": "active", "3,3": "active" },
            },
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 3, 3, 4, 8, 10],
                [0, 5, 11, 14, 16, 17],
                [0, 1, 3, 3, 4, 9],
                [0, 4, 5, 5, 6, 13],
                [0, 1, 1, 4, 4, 9],
              ],
              states: { "3,1": "compare", "3,4": "active" },
            },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
          ],
        },
        {
          title: "Running total: 3 + 2 = 5",
          body: "Two rows summed so far: `3 + 2 = 5`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Query row 4: 4 − 1 = 3",
          body:
            "`prefix[4][4] - prefix[4][1] = 4 - 1 = 3`.\n\nCheck: row 4 cells 1..3 are `0 + 3 + 0 = 3`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "4,1": "active", "4,2": "active", "4,3": "active" },
            },
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 3, 3, 4, 8, 10],
                [0, 5, 11, 14, 16, 17],
                [0, 1, 3, 3, 4, 9],
                [0, 4, 5, 5, 6, 13],
                [0, 1, 1, 4, 4, 9],
              ],
              states: { "4,1": "compare", "4,4": "active" },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Running total: 5 + 3 = 8",
          body:
            "`5 + 3 = 8` - same answer, but each query only touched one row per matrix row instead of every cell.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "query complete" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "The loop over rows is done: return `8`. Queries are now `O(m)` instead of `O(m · n)` - better, but still linear in the number of rows.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "sumRegion(2, 1, 4, 3)",
              value: "8",
              sub: "O(m) per query · O(m · n) space",
            },
          ],
        },
      ],
    },
    {
      id: "2d-prefix",
      name: "2D prefix sums",
      tagline: "One running total per corner, then any rectangle is four lookups with three signs.",
      time: "O(m · n) build, O(1) per query",
      space: "O(m · n)",
      pseudocode: [
        "P = (m+1) x (n+1) zeros    # P[i][j] = sum of rows 0..i-1, cols 0..j-1",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        P[i][j] = P[i-1][j] + P[i][j-1] - P[i-1][j-1] + matrix[i-1][j-1]",
        "sumRegion(row1, col1, row2, col2):",
        "    return P[row2+1][col2+1] - P[row2+1][col1] - P[row1][col2+1] + P[row1][col1]",
      ],
      code: `def build_prefix(matrix):
    m, n = len(matrix), len(matrix[0])
    P = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            P[i][j] = (P[i - 1][j] + P[i][j - 1]
                       - P[i - 1][j - 1] + matrix[i - 1][j - 1])
    return P

def sum_region(P, row1, col1, row2, col2):
    return (P[row2 + 1][col2 + 1] - P[row2 + 1][col1]
            - P[row1][col2 + 1] + P[row1][col1])`,
      steps: [
        {
          title: "A prefix for every corner",
          body:
            "`P[i][j]` = sum of everything in rows `0..i-1` and columns `0..j-1` - the rectangle whose bottom-right corner sits just above-left of `(i, j)`.\n\nThe extra zero row and column make the edges uniform, so `P` is `(m+1) × (n+1)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
            },
            {
              kind: "matrix",
              label: "P",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              caption: "all zeros to start",
            },
          ],
        },
        {
          title: "P[1][1] = 3",
          body:
            "Fill row by row. `P[1][1] = P[0][1] + P[1][0] - P[0][0] + matrix[0][0] = 0 + 0 - 0 + 3`.\n\nOn the border every other term is zero, so it just copies the cell.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "matrix",
              label: "P",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "P[2][2]: why subtract the overlap",
          body:
            "`P[2][2]` covers rows 0..1 and columns 0..1. Above (`P[1][2] = 3`) plus left (`P[2][1] = 8`) counts the corner `P[1][1] = 3` twice, so subtract it once. Then add `matrix[1][1] = 6`.\n\n`3 + 8 - 3 + 6 = 14`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: { "1,1": "active" },
            },
            {
              kind: "matrix",
              label: "P (partially filled)",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "1,2": "active", "2,1": "active", "1,1": "compare", "2,2": "found" },
            },
            { kind: "calc", left: "3 + 8", op: "−", right: "3", result: "8", verdictText: "the overlap is removed once" },
            { kind: "calc", left: "8", op: "+", right: "6", result: "14" },
          ],
        },
        {
          title: "The finished prefix table",
          body:
            "Every corner now knows its top-left rectangle. Sanity check: `P[5][5] = 58`, the sum of the whole matrix.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "P",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,5": "found" },
              caption: "P[5][5] = 58 = total of all 25 cells",
            },
          ],
        },
        {
          title: "Query: start from P[5][4] = 38",
          body:
            "For rows `2..4`, columns `1..3`, start with the biggest corner: `P[5][4]` covers rows 0..4 and columns 0..3 - 38.\n\nIt contains our rectangle, plus rows 0..1 and column 0 that must go.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0, 1, 4, 2],
                [5, 6, 3, 2, 1],
                [1, 2, 0, 1, 5],
                [4, 1, 0, 1, 7],
                [1, 0, 3, 0, 5],
              ],
              states: {
                "2,1": "compare",
                "2,2": "compare",
                "2,3": "compare",
                "3,1": "compare",
                "3,2": "compare",
                "3,3": "compare",
                "4,1": "compare",
                "4,2": "compare",
                "4,3": "compare",
              },
            },
            {
              kind: "matrix",
              label: "P",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,4": "active" },
            },
            { kind: "vars", items: [{ name: "sum", value: "38", state: "active" }] },
          ],
        },
        {
          title: "Minus the left strip: 38 − 14 = 24",
          body:
            "`P[5][1] = 14` is everything left of column 1 (rows 0..4, column 0). Subtract it.\n\nWhat remains is rows 0..4, columns 1..3.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "P",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,4": "muted", "5,1": "active" },
            },
            { kind: "calc", left: "38", op: "−", right: "14", result: "24" },
            { kind: "vars", items: [{ name: "sum", value: "24", state: "active" }] },
          ],
        },
        {
          title: "Minus the top strip: 24 − 24 = 0",
          body:
            "`P[2][4] = 24` is everything above row 2 (rows 0..1, columns 0..3). Subtract it too.\n\nThe running value hits 0 - suspicious, but expected: the corner was removed twice.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "P",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,1": "visited", "2,4": "active" },
            },
            { kind: "calc", left: "24", op: "−", right: "24", result: "0" },
            { kind: "vars", items: [{ name: "sum", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Add the corner back: 0 + 8 = 8",
          body:
            "Rows 0..1 × column 0 sat inside both strips, so it was subtracted twice. `P[2][1] = 8` puts it back once.\n\n`P[5][4] - P[5][1] - P[2][4] + P[2][1] = 38 - 14 - 24 + 8 = 8` - exactly the rectangle sum.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "P",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "2,4": "visited", "2,1": "found" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "8",
              result: "8",
              verdict: "match",
              verdictText: "the rectangle sum",
            },
            { kind: "vars", items: [{ name: "sum", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "The same formula gives `sumRegion(1,1,2,2) = 21 - 9 - 4 + 3 = 11` and `sumRegion(1,2,2,4) = 36 - 17 - 10 + 3 = 12`.\n\nBuild once in `O(m · n)`, then every query is four lookups: `O(1)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "P",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 3, 3, 4, 8, 10],
                [0, 8, 14, 18, 24, 27],
                [0, 9, 17, 21, 28, 36],
                [0, 13, 22, 26, 34, 49],
                [0, 14, 23, 30, 38, 58],
              ],
              states: { "5,4": "found", "5,1": "found", "2,4": "found", "2,1": "found" },
            },
            {
              kind: "answer",
              label: "sumRegion(2, 1, 4, 3)",
              value: "8",
              sub: "O(1) per query · O(m · n) space",
            },
          ],
        },
      ],
    },
  ],
};
