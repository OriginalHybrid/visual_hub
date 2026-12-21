import type { Lesson } from "../../lib/types";

const matrix = [
  ["1", "0", "1", "0", "0"],
  ["1", "0", "1", "1", "1"],
  ["1", "1", "1", "1", "1"],
  ["1", "0", "0", "1", "0"],
];

export const maximalRectangle: Lesson = {
  question: 85,
  statement:
    "Given a `rows × cols` binary matrix filled with `'0'` and `'1'`, find the largest rectangle containing only `'1'`s and return its area.",
  example: {
    input:
      'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
    output: "6",
    explanation: "Rows 1-2 and columns 2-4 form a 2 × 3 block of ones: 2 × 3 = 6.",
  },
  tags: ["Array", "Dynamic Programming", "Stack", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Every rectangle",
      tagline: "Fix a top-left corner, grow downward, shrink the width - check every block of ones.",
      time: "O(m²n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for top in 0..m-1:",
        "    for left in 0..n-1:",
        "        width = n - left",
        "        for bottom in top..m-1:",
        "            if matrix[bottom][left] == '0': break",
        "            width = min(width, run of 1s at left in row bottom)",
        "            best = max(best, width * (bottom - top + 1))",
        "return best",
      ],
      code: `def maximal_rectangle(matrix):
    m, n = len(matrix), len(matrix[0])
    best = 0
    for top in range(m):
        for left in range(n):
            width = n - left
            for bottom in range(top, m):
                if matrix[bottom][left] == '0':
                    break
                w = 0
                while w < width and matrix[bottom][left + w] == '1':
                    w += 1
                width = w
                best = max(best, width * (bottom - top + 1))
    return best`,
      steps: [
        {
          title: "Every rectangle, literally",
          body:
            "A rectangle is chosen by a top row, a left column, and a bottom edge that grows down while the block stays full of 1s. The width can only shrink as the block gets taller.\n\nStart with `best = 0` and try every top-left corner.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "left", value: "0" },
                { name: "width", value: "5" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "top 0, left 0: one row, width 1",
          body:
            "Row 0 is `10100`. Starting at column 0, the run of 1s is just the first cell, so `width = 1`.\n\n`1 × 1 = 1` → `best = 1`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "0,0": "active" } },
            { kind: "calc", label: "width × height", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Two rows: still width 1",
          body:
            "Row 1 at column 0 is also a 1, and the run from column 0 in `10111` is still length 1. The height is now 2.\n\n`1 × 2 = 2` → `best = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,0": "visited", "1,0": "active" },
            },
            { kind: "calc", label: "width × height", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Three rows → 3",
          body:
            "Row 2 is `11111` - the run from column 0 is 5 long, but the width is capped at 1 by the rows above.\n\n`1 × 3 = 3` → `best = 3`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active" },
            },
            { kind: "calc", label: "width × height", left: "1", op: "×", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Four rows → 4",
          body:
            "Row 3 also starts with a 1, so the column-0 tower is 4 tall.\n\n`1 × 4 = 4` → `best = 4`. No wider rectangle starts here, because rows 0 and 1 are 0 at column 1.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "3,0": "active" },
            },
            { kind: "calc", label: "width × height", left: "1", op: "×", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "top 1, left 2: the winning block",
          body:
            "Now start at the 1 in row 1, column 2. Row 1 has a run of three 1s there, and row 2 has three as well.\n\nAfter two rows: `3 × 2 = 6` → `best = 6`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: {
                "1,2": "active",
                "1,3": "active",
                "1,4": "active",
                "2,2": "active",
                "2,3": "active",
                "2,4": "active",
              },
            },
            { kind: "calc", label: "width × height", left: "3", op: "×", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Row 3 stops the growth",
          body:
            "Row 3 at column 2 is `0`, so no rectangle from this corner can reach row 3 - the inner loop breaks.\n\nThe other corners were tried the same way and none beat 6.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: {
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,2": "out",
              },
              caption: "row 3, column 2 is 0 - stop",
            },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Four nested choices (top, left, bottom, width scan) cost O(m²n²) in the worst case - fine for tiny grids, hopeless for 200 × 200.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: {
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "2,2": "found",
                "2,3": "found",
                "2,4": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "brute force · O(m²n²)" },
          ],
        },
      ],
    },
    {
      id: "histogram-per-row",
      name: "Histogram per row",
      tagline: "Turn each row into a histogram of consecutive 1s and reuse the largest-rectangle stack solution.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "heights = [0] * n",
        "for each row:",
        "    for j, cell in enumerate(row):",
        "        heights[j] = heights[j] + 1 if cell == '1' else 0",
        "    best = max(best, largest_rectangle(heights))",
        "return best",
      ],
      code: `def maximal_rectangle(matrix):
    def largest(heights):
        stack, best = [], 0
        for i in range(len(heights) + 1):
            h = heights[i] if i < len(heights) else 0
            while stack and heights[stack[-1]] >= h:
                height = heights[stack.pop()]
                left = stack[-1] if stack else -1
                best = max(best, height * (i - left - 1))
            stack.append(i)
        return best

    n = len(matrix[0])
    heights = [0] * n
    best = 0
    for row in matrix:
        for j, cell in enumerate(row):
            heights[j] = heights[j] + 1 if cell == '1' else 0
        best = max(best, largest(heights))
    return best`,
      steps: [
        {
          title: "Each row is a histogram",
          body:
            "Read the matrix row by row and keep `heights[j]`: how many consecutive 1s end at the current row in column j. A 0 resets that column to 0.\n\nEvery maximal rectangle has a bottom row, and on that row it is exactly a rectangle in the histogram. So solve the histogram for every row and keep the best.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix },
            { kind: "bars", label: "heights", values: [0, 0, 0, 0, 0] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Row 0: heights 1 0 1 0 0",
          body:
            "Row 0 is `10100`, so each column is either 1 (one consecutive 1) or 0.\n\nThe histogram is two isolated bars of height 1.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active", "0,4": "active" },
            },
            { kind: "bars", label: "heights", values: [1, 0, 1, 0, 0] },
          ],
        },
        {
          title: "Row 0 histogram: max 1",
          body:
            "The largest rectangle in [1,0,1,0,0] is a single 1×1 cell.\n\n`1 × 1 = 1` → `best = 1`.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            { kind: "bars", label: "heights", values: [1, 0, 1, 0, 0], states: { 0: "found" } },
            { kind: "calc", label: "largest in histogram", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Row 1: heights 2 0 2 1 1",
          body:
            "Row 1 is `10111`. Column 0 keeps its 1 → height 2. Columns 2, 3, 4 all have 1s: column 2 grows to 2, and columns 3 and 4 start at 1.\n\nColumn 1 is 0 → reset to 0.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,0": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active", "1,3": "active", "1,4": "active" },
            },
            { kind: "bars", label: "heights", values: [2, 0, 2, 1, 1] },
          ],
        },
        {
          title: "Row 1 histogram: max 3",
          body:
            "Columns 2..4 are all at least 1 tall, so three of them stretch 3 wide: `1 × 3 = 3`.\n\nThe tall 2 at column 2 alone is only 2 - width beat height here. `best = 3`.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            { kind: "bars", label: "heights", values: [2, 0, 2, 1, 1], states: { 2: "visited", 3: "found", 4: "found" } },
            { kind: "calc", label: "largest in histogram", left: "1", op: "×", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Row 2: heights 3 1 3 2 2",
          body:
            "Every cell in row 2 is a 1, so all heights grow by one: 2→3, 0→1, 2→3, 1→2, 1→2.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,0": "visited", "0,2": "visited", "1,0": "visited", "1,2": "visited", "1,3": "visited", "1,4": "visited", "2,0": "active", "2,1": "active", "2,2": "active", "2,3": "active", "2,4": "active" },
            },
            { kind: "bars", label: "heights", values: [3, 1, 3, 2, 2] },
          ],
        },
        {
          title: "Row 2 histogram: max 6",
          body:
            "Columns 2..4 are all at least 2 tall - the shortest is 2 - and they are 3 wide.\n\n`2 × 3 = 6` → `best = 6`. This is the 2×3 block from the example.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            { kind: "bars", label: "heights", values: [3, 1, 3, 2, 2], states: { 2: "visited", 3: "found", 4: "found" } },
            { kind: "calc", label: "largest in histogram", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Row 3: heights 4 0 0 3 0",
          body:
            "Row 3 is `10010`: column 0 keeps growing to 4, column 3 becomes 3, everything else resets to 0.\n\nThe best in this histogram is `4 × 1 = 4`, below 6.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "3,0": "active", "3,1": "active", "3,2": "active", "3,3": "active", "3,4": "active" },
            },
            { kind: "bars", label: "heights", values: [4, 0, 0, 3, 0], states: { 0: "active", 3: "compare" } },
            { kind: "calc", label: "largest in histogram", left: "4", op: "×", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Each row updates n heights and runs one O(n) stack pass - `O(m·n)` overall. The hidden helper is exactly the monotonic stack from the largest-rectangle-in-histogram lesson.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: {
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "2,2": "found",
                "2,3": "found",
                "2,4": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(m·n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "left-right-height",
      name: "Left / right / height DP",
      tagline: "Per column remember the rectangle's height and its left and right walls; update all three in two sweeps per row.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "L, R, H = [0]*n, [n]*n, [0]*n",
        "best = 0",
        "for i, row in enumerate(matrix):",
        "    left = 0",
        "    for j in 0..n-1:",
        "        if row[j] == '1':",
        "            L[j] = max(L[j], left); H[j] += 1",
        "        else:",
        "            L[j], H[j], R[j] = 0, 0, n; left = j + 1",
        "    right = n",
        "    for j from n-1 down to 0:",
        "        if row[j] == '1':",
        "            R[j] = min(R[j], right)",
        "            best = max(best, H[j] * (R[j] - L[j]))",
        "        else:",
        "            right = j",
        "return best",
      ],
      code: `def maximal_rectangle(matrix):
    n = len(matrix[0])
    L, R, H = [0] * n, [n] * n, [0] * n
    best = 0
    for row in matrix:
        left = 0
        for j in range(n):
            if row[j] == '1':
                L[j] = max(L[j], left)
                H[j] += 1
            else:
                L[j], H[j], R[j] = 0, 0, n
                left = j + 1
        right = n
        for j in range(n - 1, -1, -1):
            if row[j] == '1':
                R[j] = min(R[j], right)
                best = max(best, H[j] * (R[j] - L[j]))
            else:
                right = j
    return best`,
      steps: [
        {
          title: "Three arrays remember one rectangle",
          body:
            "For each column `j`, keep the best rectangle ending at the current row: `H[j]` its height, `L[j]` its left edge, `R[j]` its right edge (exclusive).\n\nArea at a 1-cell is `H[j] × (R[j] − L[j])`. Each row updates all three in two sweeps.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix },
            { kind: "array", label: "L", values: [0, 0, 0, 0, 0] },
            { kind: "array", label: "H", values: [0, 0, 0, 0, 0] },
            { kind: "array", label: "R", values: [5, 5, 5, 5, 5] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Row 0 left sweep: L[2] = 2",
          body:
            "Sweep left to right with `left` = last column after a 0. Row 0 is `10100`: at column 2, `L[2] = max(0, left = 2) = 2` and `H[2] = 1`.\n\nColumns 1, 3, 4 are 0 and reset `L`, `H`, `R`, with `left` jumping past them.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "0,2": "active" } },
            { kind: "array", label: "L", values: [0, 0, 2, 0, 0], states: { 2: "active" } },
            { kind: "array", label: "H", values: [1, 0, 1, 0, 0], states: { 2: "active" } },
            { kind: "vars", items: [{ name: "left", value: "2" }] },
          ],
        },
        {
          title: "Row 0 right sweep: 1 × 1 = 1",
          body:
            "Sweep right to left with `right` = nearest 0 column. For column 2, `right = 3` (columns 3 and 4 are 0), so `R[2] = min(5, 3) = 3`.\n\nArea `H[2] × (R[2] − L[2]) = 1 × 1 = 1` → `best = 1`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "0,2": "active" } },
            { kind: "array", label: "R", values: [5, 5, 3, 5, 5], states: { 2: "active" } },
            { kind: "calc", label: "H[2] × (R[2] − L[2])", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Row 1: the left wall stretches",
          body:
            "Row 1 is `10111`. At columns 3 and 4, `L[j] = max(0, left = 2) = 2` - the rectangle cannot extend left past the 0 above at column 1.\n\n`H` becomes [2,0,2,1,1].",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "1,3": "active" } },
            { kind: "array", label: "L", values: [0, 0, 2, 2, 2], states: { 3: "active" } },
            { kind: "array", label: "H", values: [2, 0, 2, 1, 1], states: { 3: "active" } },
          ],
        },
        {
          title: "Row 1 right sweep: 1 × 3 = 3",
          body:
            "No 0 lies to the right of column 2, so `R` stays 5 for columns 3 and 4 - column 2 keeps its tighter 3 from row 0. For column 4: `1 × (5 − 2) = 3`.\n\n`best = 3`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "1,2": "active", "1,3": "active", "1,4": "active" } },
            { kind: "array", label: "R", values: [1, 5, 3, 5, 5], states: { 4: "active" } },
            { kind: "calc", label: "H[4] × (R[4] − L[4])", left: "1", op: "×", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Row 2: heights reach 3",
          body:
            "Row 2 is all 1s: `H` becomes [3,1,3,2,2] while `L` stays [0,0,2,2,2].\n\nThe block at columns 2..4 now has height 2 and width 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "2,0": "active", "2,1": "active", "2,2": "active", "2,3": "active", "2,4": "active" } },
            { kind: "array", label: "H", values: [3, 1, 3, 2, 2] },
            { kind: "array", label: "L", values: [0, 0, 2, 2, 2] },
          ],
        },
        {
          title: "Row 2 right sweep: 2 × 3 = 6",
          body:
            "For column 4: `R[4] = 5`, so width `5 − 2 = 3` and area `2 × 3 = 6` → `best = 6`. Column 3 gives the same 6.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "1,2": "found", "1,3": "found", "1,4": "found", "2,2": "found", "2,3": "found", "2,4": "found" } },
            { kind: "calc", label: "H[4] × (R[4] − L[4])", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Row 3: zeros reset the block",
          body:
            "Row 3 is `10010`. Columns 1, 2 and 4 are 0, so their `L`, `H`, `R` reset to 0, 0, n. Column 3 keeps `H = 3` but its left edge moves to 3.\n\nColumn 0 grows to `H = 4` with `R = 1`: `4 × 1 = 4`, still below 6.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "3,0": "active", "3,3": "active", "3,1": "out", "3,2": "out", "3,4": "out" } },
            { kind: "array", label: "L", values: [0, 0, 0, 3, 0] },
            { kind: "array", label: "H", values: [4, 0, 0, 3, 0] },
            { kind: "array", label: "R", values: [1, 5, 5, 4, 5] },
            { kind: "calc", label: "column 0 area", left: "4", op: "×", right: "1", result: "4" },
          ],
        },
        {
          title: "Return 6",
          body:
            "Each row does two O(n) sweeps with O(1) work per column - `O(m·n)` time and `O(n)` extra space, with no helper function needed.",
          pseudoLine: 17,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: {
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "2,2": "found",
                "2,3": "found",
                "2,4": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(m·n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
