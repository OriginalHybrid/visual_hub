import type { Lesson } from "../../lib/types";

export const sortTheMatrixDiagonally: Lesson = {
  question: 1329,
  statement:
    "A matrix diagonal is a run of cells that starts on the top row or the left column and steps down-right until it leaves the `m × n` matrix. Given an integer matrix `mat`, sort every diagonal in ascending order and return the resulting matrix.",
  example: {
    input: "mat = [[3,3,1,1],[2,2,1,2],[1,1,1,2]]",
    output: "[[1,1,1,1],[1,2,2,2],[1,2,3,3]]",
    explanation:
      "The main diagonal holds 3, 2, 1 and becomes 1, 2, 3; every other diagonal is sorted the same way. Diagonals never share a cell, so they can be handled independently.",
  },
  tags: ["Array", "Sorting", "Matrix"],
  approaches: [
    {
      id: "collect-sort-write",
      name: "Collect, sort, write back",
      tagline: "For each diagonal: walk it, collect its values, sort them, then walk it again to write them back.",
      time: "O(m · n · log(min(m, n)))",
      space: "O(min(m, n))",
      pseudocode: [
        "for every cell (i, j) on the top row or left column:",
        "    values = []",
        "    r, c = i, j",
        "    while r < m and c < n:",
        "        values.append(mat[r][c])",
        "        r, c = r + 1, c + 1",
        "    values.sort()",
        "    r, c = i, j",
        "    for v in values:",
        "        mat[r][c] = v",
        "        r, c = r + 1, c + 1",
        "return mat",
      ],
      code: `def diagonal_sort(mat):
    m, n = len(mat), len(mat[0])
    for i in range(m):
        for j in range(n):
            if i == 0 or j == 0:              # (i, j) starts a diagonal
                values, r, c = [], i, j
                while r < m and c < n:        # collect the diagonal
                    values.append(mat[r][c])
                    r, c = r + 1, c + 1
                values.sort()
                r, c = i, j
                for v in values:              # write it back sorted
                    mat[r][c] = v
                    r, c = r + 1, c + 1
    return mat`,
      steps: [
        {
          title: "Diagonals start on an edge",
          body:
            "Cells on the same diagonal share `i - j`: from any cell the next one is `(r + 1, c + 1)` and that difference never changes.\n\nEvery diagonal therefore begins either on the top row or on the left column - exactly the cells the `if` accepts. The example is 3 × 4, so `m = 3` and `n = 4`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "0,0": "active" },
              caption: "from (0,0) the diagonal is (0,0) → (1,1) → (2,2)",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Collect the main diagonal",
          body:
            "Start at `(0, 0)` and keep stepping down-right while the cell is inside the grid: `(0,0) = 3`, `(1,1) = 2`, `(2,2) = 1`.\n\nThey land in `values` in that order. Nothing is sorted yet - this step only gathers.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "0,0": "active", "1,1": "compare", "2,2": "compare" },
            },
            { kind: "array", label: "values", values: [3, 2, 1] },
          ],
        },
        {
          title: "Sort the collected values",
          body:
            "`values.sort()` turns `[3, 2, 1]` into `[1, 2, 3]`. This is the entire problem - the rest is only bookkeeping about which cells belong together.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values (collected)",
              values: [3, 2, 1],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Write 1, 2, 3 back",
          body:
            "Reset `r, c` to `(0, 0)` and walk the same cells again, writing the sorted list in order: `(0,0) = 1`, `(1,1) = 2`, `(2,2) = 3`.\n\nThe main diagonal is now ascending.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 3, 2],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
              caption: "diagonal d = 0 finished: 1, 2, 3",
            },
          ],
        },
        {
          title: "Next start: (0,1)",
          body:
            "`j` advances along the top row, so the next diagonal starts at `(0, 1)`: cells `(0,1) = 3`, `(1,2) = 1`, `(2,3) = 2`.\n\nCollect them into `values` - again in walk order, not sorted yet.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 3, 2],
              ],
              states: { "0,1": "active", "1,2": "compare", "2,3": "compare" },
            },
            { kind: "array", label: "values", values: [3, 1, 2] },
          ],
        },
        {
          title: "Sort and write: 1, 2, 3",
          body:
            "`[3, 1, 2]` sorts to `[1, 2, 3]`, and the same cells receive them in order: `(0,1) = 1`, `(1,2) = 2`, `(2,3) = 3`.\n\nRows 0 and 1 happen to be final already - a coincidence of this example, not a rule.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 1, 1],
                [2, 2, 2, 2],
                [1, 1, 3, 3],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
            },
          ],
        },
        {
          title: "The short diagonals remain",
          body:
            "The same routine handles the rest: `d = -2` has 2 cells, `d = -3` has 1, `d = 1` has 2 and `d = 2` has 1.\n\nOnly `d = 1` actually needs a swap - `(1,0) = 2, (2,1) = 1` becomes `1, 2`. Short diagonals are often already sorted.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 1, 1],
                [2, 2, 2, 2],
                [1, 1, 3, 3],
              ],
              states: {
                "0,2": "compare",
                "1,3": "compare",
                "0,3": "active",
                "1,0": "compare",
                "2,1": "compare",
                "2,0": "active",
              },
              caption: "d = -2 · d = -3 · d = 1 · d = 2",
            },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "Every diagonal is sorted in place and `mat` is returned. Each cell was visited twice (collect + write), and sorting a diagonal of at most `min(m, n)` cells is the only non-linear cost.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 2],
                [1, 2, 3, 3],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,1,1,1],[1,2,2,2],[1,2,3,3]]",
              sub: "every diagonal ascending",
            },
          ],
        },
      ],
    },
    {
      id: "insertion-in-place",
      name: "Insertion sort in place",
      tagline: "Keep a sorted prefix on each diagonal and insert the next cell into it, shifting larger values down-right. No extra lists.",
      time: "O(m · n · min(m, n))",
      space: "O(1)",
      pseudocode: [
        "for every cell (i, j) on the top row or left column:",
        "    for each later cell (r, c) on that diagonal:",
        "        v = mat[r][c]",
        "        while the previous cell is on the diagonal and > v:",
        "            shift it one step down-right",
        "        put v in the hole",
        "return mat",
      ],
      code: `def diagonal_sort(mat):
    m, n = len(mat), len(mat[0])
    for i in range(m):
        for j in range(n):
            if i == 0 or j == 0:                 # (i, j) starts a diagonal
                r, c = i + 1, j + 1
                while r < m and c < n:           # insert this cell into the prefix
                    v, pr, pc = mat[r][c], r - 1, c - 1
                    while pr >= i and pc >= j and mat[pr][pc] > v:
                        mat[pr + 1][pc + 1] = mat[pr][pc]
                        pr, pc = pr - 1, pc - 1
                    mat[pr + 1][pc + 1] = v
                    r, c = r + 1, c + 1
    return mat`,
      steps: [
        {
          title: "Grow a sorted prefix",
          body:
            "Fix one diagonal and treat it as a plain list. The first cell is a sorted prefix of length 1; each next cell is inserted into it, exactly like insertion sort.\n\nWe start on the main diagonal: prefix `[(0,0)]`, about to insert `(1,1)`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "0,0": "visited", "1,1": "active", "2,2": "muted" },
              caption: "prefix = [(0,0)] · inserting (1,1)",
            },
          ],
        },
        {
          title: "v = 2, compare 3 > 2",
          body:
            "The value to insert is `v = mat[1][1] = 2`. Look at the cell just before it on the diagonal, `(0,0) = 3`.\n\nSince `3 > 2`, the 3 cannot stay where it is - the 2 belongs before it.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "0,0": "compare", "1,1": "active" },
            },
            { kind: "calc", label: "mat[0][0] > v", left: "3", op: ">", right: "2", result: "true" },
          ],
        },
        {
          title: "Shift 3 down-right",
          body:
            "Copy the larger value into the hole: `mat[1][1] = 3`. The hole moves up-left to `(0,0)`.\n\nThe copy leaves the old 3 visible in the dashed hole cell - it is overwritten only when the next value is placed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 3, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "0,0": "out", "1,1": "active" },
              caption: "hole at (0,0) · 3 moved to (1,1)",
            },
          ],
        },
        {
          title: "Place 2 in the hole",
          body:
            "The loop stopped because the hole reached the start of the diagonal, so `v = 2` goes into `(0,0)`.\n\nThe diagonal is now `[2, 3, 1]` - the first two cells sorted.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [2, 3, 1, 1],
                [2, 3, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "0,0": "found", "1,1": "found" },
            },
            { kind: "array", label: "main diagonal", values: [2, 3, 1] },
          ],
        },
        {
          title: "Insert 1: compare 3 > 1",
          body:
            "Next cell `(2,2) = 1`. Its predecessor on the diagonal is `(1,1) = 3`, and `3 > 1`, so the 3 must move down-right again.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [2, 3, 1, 1],
                [2, 3, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "0,0": "visited", "1,1": "compare", "2,2": "active" },
            },
            { kind: "calc", label: "mat[1][1] > v", left: "3", op: ">", right: "1", result: "true" },
          ],
        },
        {
          title: "Shift 3 to (2,2)",
          body:
            "`mat[2][2] = 3`, and the hole moves to `(1,1)`. The diagonal reads `[2, _, 3]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [2, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 3, 2],
              ],
              states: { "1,1": "out", "2,2": "active" },
              caption: "hole at (1,1)",
            },
          ],
        },
        {
          title: "Compare again: 2 > 1",
          body:
            "The hole is at `(1,1)`, so the next predecessor is `(0,0) = 2`. Compare it with `v = 1`: `2 > 1` is true, so one more shift is needed.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [2, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 3, 2],
              ],
              states: { "0,0": "compare", "1,1": "out", "2,2": "visited" },
            },
            { kind: "calc", label: "mat[0][0] > v", left: "2", op: ">", right: "1", result: "true" },
          ],
        },
        {
          title: "Shift 2, then place 1",
          body:
            "`mat[1][1] = 2` and the hole reaches `(0,0)`, where `v = 1` is placed.\n\nThe main diagonal is complete: `[1, 2, 3]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 3, 2],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
            },
            { kind: "array", label: "main diagonal", values: [1, 2, 3] },
          ],
        },
        {
          title: "Every other diagonal repeats",
          body:
            "The outer loops restart the same insertion for each diagonal. For instance `d = -1` is `[3, 1, 2]` → insert 1 → `[1, 3, 2]` → insert 2 → `[1, 2, 3]`.\n\nNothing is allocated along the way - all shifts happen inside the matrix itself.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 2],
                [1, 2, 3, 3],
              ],
              states: { "0,1": "compare", "1,2": "compare", "2,3": "compare" },
              caption: "d = -1 ends as 1, 2, 3",
            },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "Each insertion can shift a whole diagonal, so the worst case is `O(m · n · min(m, n))` - slower than sorting, but with `O(1)` extra space.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 2],
                [1, 2, 3, 3],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,1,1,1],[1,2,2,2],[1,2,3,3]]",
              sub: "in place · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-by-difference",
      name: "Bucket by i − j",
      tagline: "One pass groups every cell into a bucket keyed by i − j, sort each bucket once, then refill from the bottom-right with pop().",
      time: "O(m · n · log(min(m, n)))",
      space: "O(m · n)",
      pseudocode: [
        "buckets = defaultdict(list)",
        "for i in range(m):",
        "    for j in range(n):",
        "        buckets[i - j].append(mat[i][j])",
        "for values in buckets.values():",
        "    values.sort()",
        "for i from m-1 down to 0:",
        "    for j from n-1 down to 0:",
        "        mat[i][j] = buckets[i - j].pop()",
        "return mat",
      ],
      code: `from collections import defaultdict
def diagonal_sort(mat):
    m, n = len(mat), len(mat[0])
    buckets = defaultdict(list)
    for i in range(m):
        for j in range(n):
            buckets[i - j].append(mat[i][j])
    for values in buckets.values():
        values.sort()
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            mat[i][j] = buckets[i - j].pop()
    return mat`,
      steps: [
        {
          title: "One key per diagonal: i − j",
          body:
            "Instead of walking each diagonal separately, note that two cells are on the same diagonal exactly when `i - j` is equal. That difference is a perfect dictionary key.\n\nA `defaultdict(list)` creates an empty list the first time a key appears, so we can simply append.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "0,0": "active", "1,1": "active", "2,2": "active" },
              caption: "all three have i − j = 0",
            },
            { kind: "vars", items: [{ name: "buckets", value: "{}" }] },
          ],
        },
        {
          title: "One pass fills six buckets",
          body:
            "Scan every cell once and append it to `buckets[i - j]`. The example produces keys `0, -1, -2, -3, 1, 2` - one bucket per diagonal.\n\nInside a bucket the values keep their top-left → bottom-right order, but they are not sorted yet.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[3, 2, 1]", state: "new" },
                { key: "-1", value: "[3, 1, 2]", state: "new" },
                { key: "-2", value: "[1, 2]", state: "new" },
                { key: "-3", value: "[1]", state: "new" },
                { key: "1", value: "[2, 1]", state: "new" },
                { key: "2", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort every bucket",
          body:
            "Each bucket is now an ordinary list, so `values.sort()` is all it takes. Every diagonal is sorted independently of the others.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "buckets (sorted)",
              entries: [
                { key: "0", value: "[1, 2, 3]", state: "found" },
                { key: "-1", value: "[1, 2, 3]", state: "found" },
                { key: "-2", value: "[1, 2]", state: "found" },
                { key: "-3", value: "[1]", state: "found" },
                { key: "1", value: "[1, 2]", state: "found" },
                { key: "2", value: "[1]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Refill from the bottom-right",
          body:
            "The second double loop walks the matrix backwards: last row right-to-left, then the row above, and so on. Within one diagonal that visits the bottom-right cell first and the top-left cell last.\n\n`pop()` removes the **largest** remaining value, so the largest goes to the bottom-right cell, the next largest one step up-left, and the smallest ends on the top-left cell - ascending order for free.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 1, 2],
              ],
              states: { "2,3": "active" },
              caption: "first cell visited: (2,3), key i − j = -1",
            },
            { kind: "vars", items: [{ name: "pop order", value: "largest first" }] },
          ],
        },
        {
          title: "(2,3): pop 3",
          body:
            "`buckets[-1] = [1, 2, 3]`, so `pop()` returns 3 and stores it at `(2,3)` - the last cell of that diagonal receives its largest value.\n\nThe bucket is left with `[1, 2]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 2, 1, 2],
                [1, 1, 1, 3],
              ],
              states: { "2,3": "found" },
            },
            { kind: "hash", label: "buckets", entries: [{ key: "-1", value: "[1, 2]", state: "active" }] },
          ],
        },
        {
          title: "(1,2): pop 2",
          body:
            "The reverse walk continues; `(1,2)` also belongs to `d = -1`. Its bucket still holds `[1, 2]`, so `pop()` gives 2.\n\nOne step later `(0,1)` will receive the last value, 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 3, 1, 1],
                [2, 2, 2, 2],
                [1, 1, 1, 3],
              ],
              states: { "2,3": "found", "1,2": "found" },
            },
            { kind: "hash", label: "buckets", entries: [{ key: "-1", value: "[1]", state: "active" }] },
          ],
        },
        {
          title: "(0,1): pop 1 - diagonal done",
          body:
            "`(0,1)` gets the final 1. Read top-left to bottom-right, `d = -1` now holds `1, 2, 3`.\n\nEvery other diagonal finishes the same way as the reverse walk passes over its cells.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [3, 1, 1, 1],
                [2, 2, 2, 2],
                [1, 1, 1, 3],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
              caption: "d = -1: 1, 2, 3",
            },
            { kind: "hash", label: "buckets", entries: [{ key: "-1", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "All buckets empty → return",
          body:
            "When the walk reaches `(0,0)` every bucket has been popped empty and each cell holds the right value. `mat` is returned at the end.\n\nThe grouping pass is `O(m · n)` and sorting all buckets is `O(m · n · log(min(m, n)))` in total - the same bound as the first approach, with much shorter code.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 2],
                [1, 2, 3, 3],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,1,1,1],[1,2,2,2],[1,2,3,3]]",
              sub: "the reference solution",
            },
          ],
        },
      ],
    },
  ],
};
