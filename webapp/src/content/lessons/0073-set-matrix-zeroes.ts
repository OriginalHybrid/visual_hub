import type { Lesson } from "../../lib/types";

export const setMatrixZeroes: Lesson = {
  question: 73,
  statement:
    "Given an `m × n` integer matrix, if an element is 0, set its entire row and column to 0. Do it in place and return the modified matrix.",
  example: {
    input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
    output: "[[1,0,1],[0,0,0],[1,0,1]]",
    explanation: "The zero at (1, 1) clears row 1 and column 1.",
  },
  tags: ["Array", "Hash Table", "Matrix"],
  approaches: [
    {
      id: "copy-and-zero",
      name: "Copy + zero",
      tagline: "Keep an untouched snapshot: scan it, and whenever it shows a 0 wipe that row and column of the real matrix.",
      time: "O(m · n · (m + n))",
      space: "O(m · n)",
      pseudocode: [
        "snapshot = copy of matrix",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        if snapshot[i][j] == 0:",
        "            zero column j of matrix",
        "            zero row i of matrix",
        "return matrix",
      ],
      code: `def set_zeroes(matrix):
    snapshot = [row[:] for row in matrix]
    m, n = len(matrix), len(matrix[0])
    for i in range(m):
        for j in range(n):
            if snapshot[i][j] == 0:
                for r in range(m):
                    matrix[r][j] = 0
                for c in range(n):
                    matrix[i][c] = 0
    return matrix`,
      steps: [
        {
          title: "Copy before writing",
          body:
            "Writing zeros while scanning would create new zeros that trigger even more zeroing. So take a snapshot first and scan only the snapshot - it never changes.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
            },
            {
              kind: "matrix",
              label: "snapshot",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              caption: "an exact copy - the scan reads this one",
            },
          ],
        },
        {
          title: "Check (1, 1) in the snapshot",
          body:
            "Scan the snapshot in row-major order. At `(1, 1)` the value is `0` - that is the signal we are looking for.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,1": "active" },
            },
            {
              kind: "matrix",
              label: "snapshot",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,1": "active" },
            },
            { kind: "calc", left: "snapshot[1][1]", op: "==", right: "0", result: "True", verdict: "match", verdictText: "zero found" },
          ],
        },
        {
          title: "Zero column 1",
          body:
            "First the whole column `j = 1` is cleared: `(0, 1)`, `(1, 1)` and `(2, 1)` become 0 - three cells.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [1, 0, 1],
                [1, 0, 1],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "matrix",
              label: "snapshot",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,1": "active" },
              caption: "the snapshot stays untouched",
            },
          ],
        },
        {
          title: "Zero row 1",
          body:
            "Then the whole row `i = 1`: `(1, 0)`, `(1, 1)` and `(1, 2)`. The center cell is written twice - harmless.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "matrix",
              label: "snapshot",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,1": "active" },
            },
          ],
        },
        {
          title: "Keep scanning the snapshot",
          body:
            "The scan moves on to `(1, 2)`, `(2, 0)`... reading the snapshot, which still has exactly one zero.\n\nIf we scanned the live matrix instead, the fresh zeros in row 1 and column 1 would wipe out row 0 and column 2 as well - wrong.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,1": "found" },
              caption: "five zeros now - but only one was in the input",
            },
            {
              kind: "matrix",
              label: "snapshot",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,1": "found" },
              caption: "still one zero: no cascade",
            },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "Every zero of the snapshot has been handled, so the matrix is final.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]", sub: "O(m · n) extra space" },
          ],
        },
      ],
    },
    {
      id: "row-col-sets",
      name: "Row and column sets",
      tagline: "Only remember which rows and columns contain a zero - then clear them in a second pass.",
      time: "O(m · n)",
      space: "O(m + n)",
      pseudocode: [
        "rows, cols = set(), set()",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        if matrix[i][j] == 0:",
        "            rows.add(i); cols.add(j)",
        "for i in rows:",
        "    zero row i",
        "for j in cols:",
        "    zero column j",
        "return matrix",
      ],
      code: `def set_zeroes(matrix):
    rows, cols = set(), set()
    m, n = len(matrix), len(matrix[0])
    for i in range(m):
        for j in range(n):
            if matrix[i][j] == 0:
                rows.add(i)
                cols.add(j)
    for i in rows:
        for j in range(n):
            matrix[i][j] = 0
    for j in cols:
        for i in range(m):
            matrix[i][j] = 0
    return matrix`,
      steps: [
        {
          title: "Remember lines, not cells",
          body:
            "Instead of a full copy, remember only the rows and columns that contain a zero - at most `m + n` numbers. Two sets hold them.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
            },
            { kind: "hash", label: "rows", entries: [], emptyHint: "no rows yet" },
            { kind: "hash", label: "cols", entries: [], emptyHint: "no columns yet" },
          ],
        },
        {
          title: "Check (1, 1): it is 0",
          body:
            "Scan the matrix once. At `(1, 1)` the comparison `matrix[1][1] == 0` is True - this is the only zero in the example.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,1": "active" },
            },
            { kind: "calc", left: "matrix[1][1]", op: "==", right: "0", result: "True", verdict: "match", verdictText: "record this line" },
            { kind: "hash", label: "rows", entries: [] },
            { kind: "hash", label: "cols", entries: [] },
          ],
        },
        {
          title: "Record row 1 and column 1",
          body:
            "`rows.add(1)` and `cols.add(1)`. From now on the sets answer the whole question: every cell in row 1 or column 1 must become 0.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,1": "found" },
            },
            { kind: "hash", label: "rows", entries: [{ key: "1", value: "✓", state: "new" }] },
            { kind: "hash", label: "cols", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Zero every recorded row",
          body:
            "Second pass, first the rows: `i = 1` is in `rows`, so all three cells of row 1 are set to 0.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [0, 0, 0],
                [1, 1, 1],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "hash", label: "rows", entries: [{ key: "1", value: "✓", state: "found" }] },
            { kind: "hash", label: "cols", entries: [{ key: "1", value: "✓" }] },
          ],
        },
        {
          title: "Zero every recorded column",
          body:
            "Then the columns: `j = 1` is in `cols`, so `(0, 1)`, `(1, 1)` and `(2, 1)` become 0. The center cell is written twice - no harm.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            { kind: "hash", label: "rows", entries: [{ key: "1", value: "✓" }] },
            { kind: "hash", label: "cols", entries: [{ key: "1", value: "✓", state: "found" }] },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "The sets were computed from the original matrix, so the zeroing order never matters and no new zero can cascade. That is the whole advantage over scanning while writing.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]", sub: "O(m · n) time · O(m + n) space" },
          ],
        },
      ],
    },
    {
      id: "first-row-col-markers",
      name: "First row/column as markers",
      tagline: "Use row 0 and column 0 themselves as the two sets - after saving whether they need zeroing.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "m, n = shape of matrix",
        "first_row = any zero in row 0",
        "first_col = any zero in column 0",
        "for i in 1..m-1, j in 1..n-1:",
        "    if matrix[i][j] == 0:",
        "        matrix[i][0] = 0        # mark row i",
        "        matrix[0][j] = 0        # mark column j",
        "for i in 1..m-1, j in 1..n-1:",
        "    if matrix[i][0] == 0 or matrix[0][j] == 0:",
        "        matrix[i][j] = 0",
        "if first_row: zero row 0",
        "if first_col: zero column 0",
        "return matrix",
      ],
      code: `def set_zeroes(matrix):
    m, n = len(matrix), len(matrix[0])
    first_row = any(matrix[0][j] == 0 for j in range(n))
    first_col = any(matrix[i][0] == 0 for i in range(m))
    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][j] == 0:
                matrix[i][0] = 0
                matrix[0][j] = 0
    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][0] == 0 or matrix[0][j] == 0:
                matrix[i][j] = 0
    if first_row:
        for j in range(n):
            matrix[0][j] = 0
    if first_col:
        for i in range(m):
            matrix[i][0] = 0
    return matrix`,
      steps: [
        {
          title: "Reuse row 0 and column 0",
          body:
            "The first row and first column can act as the marker sets themselves - that is what makes `O(1)` extra space possible.\n\nBut they are real data too, so their own fate must be remembered before they get overwritten.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "visited", "0,2": "visited", "1,0": "visited", "2,0": "visited" },
              caption: "row 0 and column 0 will store the markers",
            },
          ],
        },
        {
          title: "Does row 0 contain a zero?",
          body:
            "`first_row = any(matrix[0][j] == 0 ...)` checks all the booleans `1 == 0, 1 == 0, 1 == 0` - none is True, so `first_row = False`.\n\nRow 0 is safe to overwrite with markers.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "vars", items: [{ name: "first_row", value: "False" }] },
          ],
        },
        {
          title: "Does column 0 contain a zero?",
          body:
            "Same check down the first column: `1, 1, 1` - no zero, so `first_col = False`.\n\nBoth flags are saved; the markers may now freely overwrite those lines.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare" },
            },
            { kind: "vars", items: [{ name: "first_row", value: "False" }, { name: "first_col", value: "False" }] },
          ],
        },
        {
          title: "Inner scan: (1, 1) is 0",
          body:
            "Now scan only the inner cells (row 0 and column 0 are reserved for markers). `matrix[1][1] == 0` is True.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,1": "active" },
            },
            { kind: "calc", left: "matrix[1][1]", op: "==", right: "0", result: "True", verdict: "match", verdictText: "mark its row and column" },
          ],
        },
        {
          title: "Mark row 1 at matrix[1][0]",
          body:
            "`matrix[i][0] = 0` means \"row `i` must be cleared\". Write the first marker at `(1, 0)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1, 1],
                [0, 0, 1],
                [1, 1, 1],
              ],
              states: { "1,0": "found", "1,1": "active" },
              caption: "matrix[1][0] = 0 marks row 1",
            },
          ],
        },
        {
          title: "Mark column 1 at matrix[0][1]",
          body:
            "`matrix[0][j] = 0` means \"column `j` must be cleared\". Write the second marker at `(0, 1)`.\n\nThe first row now reads `1, 0, 1` - a mix of real values and markers.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 1],
                [1, 1, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "1,1": "active" },
              caption: "matrix[0][1] = 0 marks column 1",
            },
          ],
        },
        {
          title: "Second pass: (1, 2) sees a row marker",
          body:
            "Read the markers: `matrix[1][0] == 0`, so row 1 is marked - clear `matrix[1][2]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 1, 1],
              ],
              states: { "1,2": "active", "1,0": "compare" },
            },
            { kind: "calc", left: "matrix[1][0]", op: "==", right: "0", result: "True", verdict: "match", verdictText: "row 1 is marked" },
          ],
        },
        {
          title: "(2, 1) sees a column marker",
          body:
            "Here `matrix[2][0] = 1` but `matrix[0][1] = 0` - the column marker alone is enough: `matrix[2][1] = 0`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "2,1": "active", "0,1": "compare", "2,0": "muted" },
            },
            { kind: "calc", left: "matrix[0][1]", op: "==", right: "0", result: "True", verdict: "match", verdictText: "column 1 is marked" },
          ],
        },
        {
          title: "First row and column: nothing to restore",
          body:
            "Both flags are False, so the first row and column need no special clearing - a marker at `(0, j)` already means column `j` is zero, which includes `(0, j)` itself.\n\nIf a flag were True, the entire first line would be zeroed now. The matrix is final.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,1": "found" },
            },
            { kind: "vars", items: [{ name: "first_row", value: "False" }, { name: "first_col", value: "False" }] },
            { kind: "answer", label: "return", value: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]", sub: "O(m · n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
