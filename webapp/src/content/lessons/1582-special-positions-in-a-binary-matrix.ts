import type { Lesson } from "../../lib/types";

export const specialPositionsInABinaryMatrix: Lesson = {
  question: 1582,
  statement:
    "Given an `m × n` binary matrix `mat`, return the number of special positions in it. A position `(i, j)` is special when `mat[i][j] == 1` and every other element in its row `i` and its column `j` is `0`.",
  example: {
    input: "mat = [[1,0,0],[0,0,1],[1,0,0]]",
    output: "1",
    explanation: "The 1 at (1, 2) is the only one alone in its row and column.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every 1, rescan its whole row and column and hope nobody else is there.",
      time: "O(m · n · (m + n))",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for each cell (i, j) with mat[i][j] == 1:",
        "    check that every other cell in row i is 0",
        "    check that every other cell in column j is 0",
        "    if both checks pass: count += 1",
        "return count",
      ],
      code: `def num_special(mat):
    m, n = len(mat), len(mat[0])
    count = 0
    for i in range(m):
        for j in range(n):
            if mat[i][j] != 1:
                continue
            row_ok = all(mat[i][c] == 0 for c in range(n) if c != j)
            col_ok = all(mat[r][j] == 0 for r in range(m) if r != i)
            if row_ok and col_ok:
                count += 1
    return count`,
      steps: [
        {
          title: "Every 1 is a candidate",
          body:
            "A special position must hold a `1` that is alone in its row and alone in its column. The two outer loops visit all 9 cells, and a `0` is skipped at once - only the three 1s will be examined.\n\nFor each 1 we run two checks: the rest of its row, then the rest of its column.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(0,0): row 0 is clean",
          body:
            "The first 1 sits at `(0, 0)`. Row 0 is `[1, 0, 0]` - apart from the cell itself every entry is 0, so `row_ok = True`.\n\nNow the same question for its column.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,0": "active", "0,1": "compare", "0,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_ok", value: "True", state: "found" },
                { name: "col_ok", value: "?" },
              ],
            },
          ],
        },
        {
          title: "(0,0): column 0 has a rival",
          body:
            "Column 0 is `[1, 0, 1]`: the 1 at `(2, 0)` is also in this column, so `(0, 0)` is not alone and `col_ok = False`.\n\n`row_ok and col_ok` is false → not special, nothing is counted.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "compare", "2,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_ok", value: "True" },
                { name: "col_ok", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(1,2): row 1 is clean",
          body:
            "Next 1 at `(1, 2)`. Row 1 is `[0, 0, 1]` - nothing else in the row, so `row_ok = True` again.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,0": "compare", "1,1": "compare", "1,2": "active" },
            },
            {
              kind: "vars",
              items: [{ name: "row_ok", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "(1,2): column 2 is clean too",
          body:
            "Column 2 is `[0, 1, 0]` - the only 1 in it is the cell itself, so `col_ok = True` as well.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,2": "compare", "1,2": "active", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [{ name: "col_ok", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "Both checks pass → count = 1",
          body:
            "`row_ok and col_ok` is true, so `(1, 2)` is special and the counter rises from 0 to 1.\n\nThat matches the example: the 1 at `(1, 2)` is the only one alone in its row and column.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,2": "found" },
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "(2,0): column 0 fails again",
          body:
            "The last 1 is at `(2, 0)`. Its row `[1, 0, 0]` is clean, but column 0 still contains the 1 at `(0, 0)` - the same column scanned before, rejected again.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "2,0": "active", "0,0": "compare", "1,0": "compare" },
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "All 9 cells scanned, and only `(1, 2)` survived both checks.\n\nEvery 1 re-scans up to a full row and column, so the worst case is O(m·n·(m+n)) - on a 100×100 grid full of ones that is about 2 million cell reads.",
          pseudoLine: 6,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "The same column is scanned again for every 1 in it. Counting row and column totals up front removes that repetition.",
          },
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "one special position" },
          ],
        },
      ],
    },
    {
      id: "row-sums-then-column-scan",
      name: "Row sums + column scan",
      tagline: "A row with more than one 1 can never contain a special cell - so only verify columns of single-1 rows.",
      time: "O(m · n + m²)",
      space: "O(m)",
      pseudocode: [
        "row_ones = number of 1s in each row",
        "count = 0",
        "for each row i:",
        "    if row_ones[i] != 1: skip it",
        "    j = the only column with a 1 in row i",
        "    if column j contains exactly one 1: count += 1",
        "return count",
      ],
      code: `def num_special(mat):
    m, n = len(mat), len(mat[0])
    row_ones = [sum(row) for row in mat]
    count = 0
    for i in range(m):
        if row_ones[i] != 1:
            continue
        j = mat[i].index(1)
        if sum(mat[r][j] for r in range(m)) == 1:
            count += 1
    return count`,
      steps: [
        {
          title: "Count the 1s in each row first",
          body:
            "A special position needs its row to contain exactly one 1 - the cell itself. One pass over the rows gives `[1, 1, 1]`: all three rows qualify here.\n\nAny row with 0 or 2+ ones can be discarded immediately - no cell in it can ever be special.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              caption: "row sums: 1, 1, 1",
            },
            {
              kind: "vars",
              items: [{ name: "row_ones", value: "[1, 1, 1]" }],
            },
          ],
        },
        {
          title: "Row 0 → candidate (0,0)",
          body:
            "`row_ones[0] == 1`, so the only possible special cell in row 0 is its single 1, found with `mat[0].index(1)` → `j = 0`.\n\nAll that is left is to verify column 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Verify column 0: 1 + 0 + 1 = 2",
          body:
            "Scan the column: `mat[0][0] + mat[1][0] + mat[2][0] = 1 + 0 + 1 = 2` ones, but a special cell needs the column total to be exactly 1. Rejected.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "compare", "2,0": "compare" },
            },
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 ≠ 1 → reject (0,0)",
            },
          ],
        },
        {
          title: "Row 1 → candidate (1,2)",
          body:
            "`row_ones[1] == 1` and the 1 is at column 2, so `(1, 2)` is the next candidate.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Verify column 2: 0 + 1 + 0 = 1",
          body:
            "Column 2 holds exactly one 1 - the cell itself - so this candidate is special and `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,2": "compare", "1,2": "active", "2,2": "compare" },
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "equals 1 → count = 1",
            },
          ],
        },
        {
          title: "Row 2 → candidate (2,0), reject",
          body:
            "The last candidate is `(2, 0)`. Column 0 is scanned a second time and still adds up to 2 ones.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "2,0": "active", "0,0": "compare", "1,0": "compare" },
            },
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 ≠ 1 → reject (2,0)",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Three candidate rows, one column total equal to 1 → 1 special position.\n\nThe row filter skipped rows with many 1s, but the same column can still be scanned several times - column 0 was scanned twice.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Next step",
            text: "Store the column totals once and every check becomes a single comparison.",
          },
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "one special position" },
          ],
        },
      ],
    },
    {
      id: "row-and-column-sums",
      name: "Row + column sums",
      tagline: "Count the 1s per row and per column once, then every cell is judged in O(1).",
      time: "O(m · n)",
      space: "O(m + n)",
      pseudocode: [
        "row_ones, col_ones = one counter per row and column, starting at 0",
        "for every cell (i, j) equal to 1:",
        "    row_ones[i] += 1",
        "    col_ones[j] += 1",
        "count = 0",
        "for every cell (i, j):",
        "    if mat[i][j] == 1 and row_ones[i] == 1 and col_ones[j] == 1:",
        "        count += 1",
        "return count",
      ],
      code: `def num_special(mat):
    m, n = len(mat), len(mat[0])
    row_ones, col_ones = [0] * m, [0] * n
    for i in range(m):
        for j in range(n):
            if mat[i][j] == 1:
                row_ones[i] += 1
                col_ones[j] += 1
    count = 0
    for i in range(m):
        for j in range(n):
            if mat[i][j] == 1 and row_ones[i] == 1 and col_ones[j] == 1:
                count += 1
    return count`,
      steps: [
        {
          title: "One counter per row and column",
          body:
            "Instead of scanning rows and columns again and again, keep a total for each of them: `row_ones` has one slot per row, `col_ones` one slot per column, all starting at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row_ones", value: "[0, 0, 0]" },
                { name: "col_ones", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "The first 1 bumps two counters",
          body:
            "Visit `(0, 0)`: it is a 1, so `row_ones[0]` and `col_ones[0]` both go up by one.\n\nEvery 1 does exactly this - one increment in its row, one in its column - so a single pass fills everything.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_ones", value: "[1, 0, 0]" },
                { name: "col_ones", value: "[1, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "After the pass: totals for everything",
          body:
            "The three 1s give `row_ones = [1, 1, 1]` and `col_ones = [2, 1, 1]`.\n\nColumn 0 collected two hits - from `(0, 0)` and `(2, 0)` - while columns 1 and 2 collected one each.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,0": "visited", "1,2": "visited", "2,0": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_ones", value: "[1, 1, 1]" },
                { name: "col_ones", value: "[2, 1, 1]" },
              ],
            },
          ],
        },
        {
          title: "Check (0,0) in O(1)",
          body:
            "Now a cell is special exactly when `mat[i][j] == 1` and both totals are 1. For `(0, 0)`: the cell is 1 and its row total is 1, but `col_ones[0] = 2` → rejected.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mat[0][0]", value: "1" },
                { name: "row_ones[0]", value: "1" },
                { name: "col_ones[0]", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", left: "col_ones[0]", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Check (1,2): all three are 1",
          body:
            "`mat[1][2] = 1`, `row_ones[1] = 1` and `col_ones[2] = 1` - every condition holds, so `count` becomes 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,2": "found" },
            },
            {
              kind: "calc",
              left: "col_ones[2]",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "all three are 1 → special",
            },
          ],
        },
        {
          title: "Check (2,0): column 0 is 2 again",
          body:
            "`(2, 0)` passes the row test but `col_ones[0] = 2` - the same total that rejected `(0, 0)`, now read instantly instead of rescanning the column.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "2,0": "active" },
            },
            { kind: "calc", left: "col_ones[0]", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Return 1",
          body:
            "One pass to count, one pass to judge, every cell in O(1) → **O(m·n)** time with O(m+n) extra space. That is the optimal approach.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 0, 0],
              ],
              states: { "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(m·n) time · O(m+n) space" },
          ],
        },
      ],
    },
  ],
};
