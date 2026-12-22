import type { Lesson } from "../../lib/types";

export const leftmostColumnWithAtLeastAOne: Lesson = {
  question: 1428,
  statement:
    "A binary matrix is given through the `BinaryMatrix` interface: `binaryMatrix.get(row, col)` returns the cell at `(row, col)` and `binaryMatrix.dimensions()` returns `[rows, cols]`. Every row is sorted - some 0s, then some 1s. Return the index of the leftmost column that contains at least one 1, or `-1` if there is none. `get` may be called at most 1000 times.",
  example: {
    input: "mat = [[0,0],[0,1]]",
    output: "1",
    explanation: "The only 1 is at (1, 1), so the leftmost column containing a 1 is column 1.",
  },
  tags: ["Array", "Binary Search", "Matrix", "Interactive"],
  approaches: [
    {
      id: "scan-all",
      name: "Scan every cell",
      tagline: "Probe all m · n cells and remember the smallest column that returned a 1.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "m, n = dimensions()",
        "best = n                     # no 1 seen yet",
        "for r in 0..m-1:",
        "    for c in 0..n-1:",
        "        if get(r, c) == 1:",
        "            best = min(best, c)",
        "return best if best < n else -1",
      ],
      code: `def left_most_column(binary_matrix):
    m, n = binary_matrix.dimensions()
    best = n                     # no 1 seen yet
    for r in range(m):
        for c in range(n):
            if binary_matrix.get(r, c) == 1:
                best = min(best, c)
    return best if best < n else -1`,
      steps: [
        {
          title: "Ask every cell",
          body:
            "The matrix can only be read through `get`, and each call is a probe. The literal solution ignores the sorted rows and probes all m · n cells, remembering the smallest column that ever returned 1.\n\n`dimensions()` gives `m = 2` rows and `n = 2` columns; `best` starts at `n`, meaning \"no 1 seen yet\".",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "mat", rows: [[0, 0], [0, 1]] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "n", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(0,0) = 0 - nothing to record",
          body:
            "`get(0, 0)` returns 0, so the inner `if` is false and `best` stays 2.\n\nProbed cells stay marked - the grid slowly fills up.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[0, 0], [0, 1]], states: { "0,0": "active" } },
            {
              kind: "vars",
              items: [
                { name: "get(0, 0)", value: "0" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(0,1) = 0 - row 0 is empty",
          body:
            "The second cell of row 0 is also 0, so row 0 contributes nothing at all.\n\nThe outer loop moves to row 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "get(0, 1)", value: "0" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(1,0) = 0 - still nothing",
          body:
            "Row 1 starts with a 0 as well. `best` is still untouched.\n\nOnly the last cell can change anything now.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "get(1, 0)", value: "0" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(1,1) = 1 - first hit",
          body:
            "`get(1, 1)` returns 1. The probe only reports the value; updating `best` is the next line, so it happens in the next step.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "get(1, 1)", value: "1", state: "active" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "best = min(2, 1) = 1",
          body:
            "Column 1 beats the current best, so `best` shrinks from 2 to 1.\n\nNo 1 was seen before this one, so 1 is now the leftmost column found.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "2 → 1", state: "found" }] },
          ],
        },
        {
          title: "best < n → return 1",
          body:
            "`best = 1` is smaller than `n = 2`, so the answer is column 1. If no 1 had been found, `best` would still be 2 and the expression would return -1.\n\nThis cost m · n = 4 calls here - but a 100 × 100 matrix would need 10,000 calls, far over the 1000-call limit.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Correct but too many calls",
            text: "The interface allows at most 1000 get calls. Scanning every cell of a 100 × 100 matrix is 10,000 - the brute force is correct yet can violate the limit.",
          },
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "leftmost column with a 1" },
          ],
        },
      ],
    },
    {
      id: "binary-search-rows",
      name: "Binary search each row",
      tagline: "Each row is sorted, so find its first 1 in O(log n) probes and keep the smallest.",
      time: "O(m log n)",
      space: "O(1)",
      pseudocode: [
        "m, n = dimensions()",
        "best = n",
        "for r in 0..m-1:",
        "    lo, hi = 0, n                  # first 1 in [lo, hi)",
        "    while lo < hi:",
        "        mid = (lo + hi) // 2",
        "        if get(r, mid) == 1: hi = mid",
        "        else: lo = mid + 1",
        "    best = min(best, lo)",
        "return best if best < n else -1",
      ],
      code: `def left_most_column(binary_matrix):
    m, n = binary_matrix.dimensions()
    best = n
    for r in range(m):
        lo, hi = 0, n                 # first 1 in [lo, hi)
        while lo < hi:
            mid = (lo + hi) // 2
            if binary_matrix.get(r, mid) == 1:
                hi = mid
            else:
                lo = mid + 1
        best = min(best, lo)
    return best if best < n else -1`,
      steps: [
        {
          title: "Sorted rows → binary search",
          body:
            "Each row looks like `0 0 ... 0 1 1 ... 1`, so the 1s form a suffix. The first 1 in a row (or `n` if there is none) can be found in O(log n) probes with a binary search.\n\nThe answer is the smallest such index over all rows. `best` starts at `n`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "mat", rows: [[0, 0], [0, 1]] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Row 0: mid = 1, get = 0",
          body:
            "`lo = 0`, `hi = n = 2`, so `mid = (0 + 2) // 2 = 1`. Probe `get(0, 1)`.\n\nIt returns 0 - the first 1, if any, must be strictly right of `mid`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat", rows: [[0, 0], [0, 1]], states: { "0,1": "active" } },
            { kind: "calc", label: "mid", left: "(0 + 2)", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "2" },
                { name: "get", value: "0" },
              ],
            },
          ],
        },
        {
          title: "0 → lo = mid + 1 = 2",
          body:
            "The probe was 0, so discard `mid` and everything left of it: `lo = 1 + 1 = 2`.\n\nNow `lo == hi == 2` - the search space is empty, and index 2 means \"no 1 in row 0\".",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "mat", rows: [[0, 0], [0, 1]], states: { "0,0": "compare", "0,1": "visited" } },
            { kind: "calc", label: "lo = mid + 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Row 0 → best stays 2",
          body:
            "`best = min(2, 2) = 2`. Row 0 had no 1, so nothing improves.\n\nThe row is eliminated and we move to row 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "mat", rows: [[0, 0], [0, 1]], states: { "0,0": "out", "0,1": "out" } },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Row 1: mid = 1, get = 1",
          body:
            "Reset `lo = 0`, `hi = 2` for row 1 and compute `mid = 1` again. This time `get(1, 1)` returns 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,1": "active" },
            },
            { kind: "calc", label: "mid", left: "(0 + 2)", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "2" },
                { name: "get", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "1 → hi = mid = 1",
          body:
            "A 1 at `mid` means the first 1 is at `mid` or further left: keep `mid` as a candidate and shrink from the right, `hi = 1`.\n\nColumn 1 is now known to contain a 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Row 1: mid = 0, get = 0",
          body: "`mid = (0 + 1) // 2 = 0`. Probe `get(1, 0)` - it returns 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,1": "found", "1,0": "active" },
            },
            { kind: "calc", label: "mid", left: "(0 + 1)", op: "//", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "1" },
                { name: "get", value: "0" },
              ],
            },
          ],
        },
        {
          title: "0 → lo = mid + 1 = 1",
          body:
            "0 at index 0 means the first 1 is at index 1 or later: `lo = 0 + 1 = 1`.\n\n`lo == hi` ends the search - the first 1 of row 1 is at index 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,1": "found", "1,0": "visited" },
            },
            { kind: "calc", label: "lo = mid + 1", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "1" },
              ],
            },
          ],
        },
        {
          title: "best = min(2, 1) = 1",
          body:
            "Row 1's first 1 is at column 1, better than `best = 2`.\n\n`best` becomes 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,0": "out", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "2 → 1", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "`best = 1 < n = 2`, so the answer is 1.\n\nAt most m · (log₂ n + 1) probes: 800 for a 100 × 100 matrix - inside the 1000-call budget.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "best first-1 index across the rows" },
          ],
        },
      ],
    },
    {
      id: "staircase",
      name: "Staircase from the top-right",
      tagline: "Start at the top-right corner: a 0 eliminates its row, a 1 moves you left.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "m, n = dimensions()",
        "r, c = 0, n - 1                  # start at the top-right corner",
        "while r < m and c >= 0:",
        "    if get(r, c) == 0:",
        "        r += 1                  # this row has no 1 at or left of c",
        "    else:",
        "        c -= 1                  # c has a 1; try further left",
        "return c + 1 if c + 1 != n else -1",
      ],
      code: `def left_most_column(binary_matrix):
    m, n = binary_matrix.dimensions()
    r, c = 0, n - 1
    while r < m and c >= 0:
        if binary_matrix.get(r, c) == 0:
            r += 1          # row r has no 1 at columns <= c
        else:
            c -= 1          # column c has a 1; try further left
    return c + 1 if c + 1 != n else -1`,
      steps: [
        {
          title: "Start at the top-right corner",
          body:
            "From the top-right corner both outcomes are informative: if the cell is 0, the whole row to its left is 0; if it is 1, the column has a 1 and we can look further left.\n\nEvery probe either eliminates a row or moves us one column left, so the walk visits at most m + n cells.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,1": "active" },
              caption: "start at (0, 1)",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "(0,1) = 0 - probe first",
          body:
            "Compute the probe before acting: `get(0, 1)` returns 0.\n\nWhat that means for the search is the next step.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "mat", rows: [[0, 0], [0, 1]], states: { "0,1": "active" } },
            {
              kind: "vars",
              items: [
                { name: "get(0, 1)", value: "0" },
                { name: "r", value: "0" },
                { name: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "0 → this row is useless",
          body:
            "Row 0 is sorted, so if its **last** cell is 0 then every cell in the row is 0. Row 0 can be discarded: `r = 1`.\n\nWe keep the same column - row 1 might have a 1 there.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out" },
              caption: "row 0 eliminated without probing its other cells",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "(1,1) = 1 - a hit",
          body: "`get(1, 1)` returns 1 - the column has a 1. Again just the value; the move follows.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "get(1, 1)", value: "1", state: "active" },
                { name: "r", value: "1" },
                { name: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 → try further left",
          body:
            "Column 1 contains a 1, so the answer is at most 1. Record it by moving `c` left to 0 - we now hunt for something even further left.\n\nThe 1 stays marked as the best candidate found so far.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(1,0) = 0 - last probe",
          body: "`get(1, 0)` returns 0.\n\nRow 1 has no 1 at column 0 or left of it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,1": "found", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "get(1, 0)", value: "0" },
                { name: "r", value: "1" },
                { name: "c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "0 → r = 2, loop ends",
          body:
            "Same logic: row 1 is 0 up to `c`, so `r = 2`. Now `r == m` and the loop stops.\n\nEvery column at or left of `c = 0` is all-zero in every row, and column `c + 1 = 1` was shown to contain a 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "out", "0,1": "out", "1,0": "out", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "2" },
                { name: "c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return c + 1 = 1",
          body:
            "`c + 1 = 1` is not `n = 2`, so return 1 - the leftmost column with a 1.\n\nHad no probe ever returned 1, `c` would still be `n - 1 = 1` and `c + 1 = 2 == n` would correctly return -1. Only 3 probes were needed, well inside the 1000-call budget.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why c + 1 is the answer",
            text: "The walk keeps c one column left of a known 1: columns 0..c are all-zero in every row, and column c+1 contains a 1. If no 1 exists, c never moves and c+1 == n signals -1.",
          },
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[0, 0], [0, 1]],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "found" },
            },
            { kind: "calc", label: "c + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "3 probes instead of 4 cells" },
          ],
        },
      ],
    },
  ],
};
