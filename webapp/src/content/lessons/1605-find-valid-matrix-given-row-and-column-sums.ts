import type { Lesson } from "../../lib/types";

export const findValidMatrixGivenRowAndColumnSums: Lesson = {
  question: 1605,
  statement:
    "You are given two non-negative integer arrays `rowSum` and `colSum`, where `rowSum[i]` is the sum of row `i` and `colSum[j]` is the sum of column `j` of an unknown `m × n` matrix of non-negative integers. Return any matrix that satisfies both sets of sums. At least one answer always exists.",
  example: {
    input: "rowSum = [3, 8], colSum = [4, 7]",
    output: "[[3, 0], [1, 7]]",
    explanation:
      "Row sums: 3 + 0 = 3, 1 + 7 = 8. Column sums: 3 + 1 = 4, 0 + 7 = 7. Any valid matrix is accepted.",
  },
  tags: ["Array", "Greedy", "Matrix"],
  approaches: [
    {
      id: "fill-every-cell",
      name: "Fill every cell",
      tagline: "Visit each cell once and give it as much as both remaining sums allow.",
      time: "O(m · n)",
      space: "O(m · n) for the result",
      pseudocode: [
        "matrix = m x n zeros",
        "for i in range(m):",
        "    for j in range(n):",
        "        v = min(rowSum[i], colSum[j])",
        "        matrix[i][j] = v",
        "        rowSum[i] -= v",
        "        colSum[j] -= v",
        "return matrix",
      ],
      code: `def restore_matrix(rowSum, colSum):
    m, n = len(rowSum), len(colSum)
    matrix = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            v = min(rowSum[i], colSum[j])
            matrix[i][j] = v
            rowSum[i] -= v
            colSum[j] -= v
    return matrix`,
      steps: [
        {
          title: "An empty grid, two targets",
          body:
            "We need numbers that add up to `rowSum` along each row and to `colSum` down each column. Start with an all-zero grid and keep both sums in arrays - they shrink as cells get filled.\n\nCell `(i, j)` may take at most `rowSum[i]` (the row still needs that much) and at most `colSum[j]` (same for the column).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [3, 8],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [4, 7],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "Cell (0,0): which side is smaller?",
          body:
            "The greedy choice for a cell is `v = min(rowSum[i], colSum[j])` - give as much as possible without overshooting either sum.\n\nHere `rowSum[0] = 3` and `colSum[0] = 4`, and `3 ≤ 4`, so the row is the limiting side: `v = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [3, 8],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [4, 7],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "v = min(3, 4)",
              left: "3",
              op: "≤",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "row is smaller → v = 3",
            },
          ],
        },
        {
          title: "Write 3, subtract from both",
          body:
            "`matrix[0][0] = 3`. Then both sums pay for it: `rowSum[0] = 3 - 3 = 0` and `colSum[0] = 4 - 3 = 1`.\n\nRow 0 is now completely satisfied, but the column still needs 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [0, 0],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 8],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [1, 7],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "rowSum[0]", value: "3 − 3 = 0" },
                { name: "colSum[0]", value: "4 − 3 = 1" },
              ],
            },
          ],
        },
        {
          title: "(0,1): the row is empty → 0",
          body:
            "The loop moves to the next column anyway. `rowSum[0]` is already 0, so `min(0, 7) = 0` and the cell stays empty.\n\nThis wasted visit is exactly what the pointer version will remove.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [0, 0],
              ],
              states: { "0,0": "found", "0,1": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 8],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [1, 7],
              states: { 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              label: "v = min(0, 7)",
              left: "0",
              op: "≤",
              right: "7",
              result: "True",
              verdictText: "row is empty → v = 0",
            },
          ],
        },
        {
          title: "(1,0): min(8, 1) → column wins",
          body:
            "Row 1 starts at 8, column 0 still needs 1. `1 ≤ 8`, so the column is the limiting side and `v = 1`.\n\nThe pointer `i` has moved to row 1 while `j` is still on column 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [0, 0],
              ],
              states: { "0,0": "found", "0,1": "muted", "1,0": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 8],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [1, 7],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "v = min(8, 1)",
              left: "1",
              op: "≤",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "column is smaller → v = 1",
            },
          ],
        },
        {
          title: "Write 1: row → 7, column → 0",
          body:
            "`matrix[1][0] = 1`. Now `rowSum[1] = 8 - 1 = 7` and `colSum[0] = 1 - 1 = 0`.\n\nColumn 0 is finished; row 1 still needs 7.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "muted", "1,0": "found" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [0, 7],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "1" },
                { name: "rowSum[1]", value: "8 − 1 = 7" },
                { name: "colSum[0]", value: "1 − 1 = 0" },
              ],
            },
          ],
        },
        {
          title: "(1,1): min(7, 7) → 7",
          body:
            "The last cell: `rowSum[1] = 7` and `colSum[1] = 7`. `7 ≤ 7` is true (equal counts as fitting), so `v = 7`.\n\nThis is the only cell where both sums agree exactly.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "muted", "1,0": "found", "1,1": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 7],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [0, 7],
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              label: "v = min(7, 7)",
              left: "7",
              op: "≤",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "equal → v = 7",
            },
          ],
        },
        {
          title: "Both sums hit zero → return",
          body:
            "Writing 7 zeroes the last row and the last column. Both loops are done and the grid satisfies every sum: rows 3, 8 and columns 4, 7.\n\nCorrect, but every cell was visited even after its row was already empty - O(m · n) work.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [1, 7],
              ],
              states: { "0,0": "found", "0,1": "muted", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 0],
              states: { 0: "out", 1: "out" },
            },
            {
              kind: "array",
              label: "colSum",
              values: [0, 0],
              states: { 0: "out", 1: "out" },
            },
            { kind: "answer", label: "return", value: "[[3, 0], [1, 7]]", sub: "row sums 3, 8 · column sums 4, 7" },
          ],
        },
      ],
    },
    {
      id: "pointer-walk",
      name: "Pointer walk",
      tagline: "Skip rows and columns the moment they are satisfied - each index moves at most once.",
      time: "O(m + n)",
      space: "O(m · n) for the result",
      pseudocode: [
        "matrix = m x n zeros",
        "i = j = 0",
        "while i < m and j < n:",
        "    v = min(rowSum[i], colSum[j])",
        "    matrix[i][j] = v",
        "    rowSum[i] -= v",
        "    colSum[j] -= v",
        "    if rowSum[i] == 0: i += 1",
        "    if colSum[j] == 0: j += 1",
        "return matrix",
      ],
      code: `def restore_matrix(rowSum, colSum):
    m, n = len(rowSum), len(colSum)
    matrix = [[0] * n for _ in range(m)]
    i = j = 0
    while i < m and j < n:
        v = min(rowSum[i], colSum[j])
        matrix[i][j] = v
        rowSum[i] -= v
        colSum[j] -= v
        if rowSum[i] == 0:
            i += 1
        if colSum[j] == 0:
            j += 1
    return matrix`,
      steps: [
        {
          title: "Two pointers into the sums",
          body:
            "Instead of scanning all cells, keep `i` on the current row and `j` on the current column. Only `(i, j)` is ever filled.\n\nBoth start at 0 - the top-left corner.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [3, 8],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [4, 7],
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "(0,0): min(3, 4) = 3",
          body:
            "Same greedy choice as before, but now at the only cell that matters: `v = min(rowSum[i], colSum[j])`.\n\n`3 ≤ 4`, so the row is the smaller side and `v = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0],
                [0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [3, 8],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [4, 7],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "v = min(3, 4)",
              left: "3",
              op: "≤",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "row is smaller → v = 3",
            },
          ],
        },
        {
          title: "Write 3 and subtract",
          body:
            "`matrix[0][0] = 3`, then `rowSum[0] = 0` and `colSum[0] = 1`.\n\nThe grid and the sums stay in sync at every step.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [0, 0],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 8],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [1, 7],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "rowSum[0]", value: "0" },
                { name: "colSum[0]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Row 0 is done → i = 1",
          body:
            "`rowSum[0] == 0`, so row 0 can never receive another number: advance `i`.\n\nBut `colSum[0] = 1` is not zero, so `j` stays - column 0 still needs one more unit, from row 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [0, 0],
              ],
              states: { "0,0": "found", "1,0": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 8],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [1, 7],
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "(1,0): min(8, 1) = 1",
          body:
            "Now `i = 1`, `j = 0`: `8` from the row, `1` from the column. `1 ≤ 8`, so the column limits the cell: `v = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [0, 0],
              ],
              states: { "0,0": "found", "1,0": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 8],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [1, 7],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "v = min(8, 1)",
              left: "1",
              op: "≤",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "column is smaller → v = 1",
            },
          ],
        },
        {
          title: "Write 1: row → 7, column → 0",
          body:
            "`matrix[1][0] = 1`, `rowSum[1] = 8 - 1 = 7`, `colSum[0] = 1 - 1 = 0`.\n\nColumn 0 is now completely satisfied.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [1, 0],
              ],
              states: { "0,0": "found", "1,0": "found" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [0, 7],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "1" },
                { name: "rowSum[1]", value: "7" },
                { name: "colSum[0]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Column 0 is done → j = 1",
          body:
            "`colSum[0] == 0` advances `j`, while `i` stays because row 1 still needs 7.\n\nThis is the key difference from the nested loops: indices only ever move forward, and only when their sum is settled.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [1, 0],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 7],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [0, 7],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
          ],
        },
        {
          title: "(1,1): min(7, 7) = 7",
          body:
            "The last cell: both remaining sums are 7. `7 ≤ 7` is true, so `v = 7` and both sums become 0.\n\nNothing is left to fill.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [1, 0],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "active" },
            },
            {
              kind: "array",
              label: "rowSum",
              values: [0, 7],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "colSum",
              values: [0, 7],
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              label: "v = min(7, 7)",
              left: "7",
              op: "≤",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "equal → v = 7",
            },
          ],
        },
        {
          title: "Both zero → i = 2, j = 2, stop",
          body:
            "After writing 7 both conditions fire: `i` becomes 2 and `j` becomes 2. The while condition `i < m and j < n` is false, so the loop ends.\n\nEach index advanced at most m + n times in total - linear in the sizes of the two arrays.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [1, 7],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "2" },
                { name: "m, n", value: "2, 2" },
              ],
            },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "The grid satisfies every row and column sum. No cell was visited twice, and exhausted rows or columns were skipped entirely.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 0],
                [1, 7],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "[[3, 0], [1, 7]]", sub: "O(m + n) time excluding the result grid" },
          ],
        },
      ],
    },
  ],
};
