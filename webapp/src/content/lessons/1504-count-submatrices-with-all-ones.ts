import type { Lesson } from "../../lib/types";

const mat = [
  ["1", "0", "1"],
  ["1", "1", "0"],
  ["1", "1", "0"],
];

export const countSubmatricesWithAllOnes: Lesson = {
  question: 1504,
  statement:
    "Given an `m × n` binary matrix `mat`, return how many submatrices contain only `1`s. A submatrix is any contiguous block of rows and columns.",
  example: {
    input: "mat = [[1,0,1],[1,1,0],[1,1,0]]",
    output: "13",
    explanation: "Six 1×1 blocks, two 1×2, three 2×1, one 2×2 and one 3×1: 6 + 2 + 3 + 1 + 1 = 13.",
  },
  tags: ["Array", "Dynamic Programming", "Stack", "Matrix"],
  approaches: [
    {
      id: "grow-from-corner",
      name: "Grow from every corner",
      tagline: "For each top-left corner, extend the bottom edge downward and keep the widest all-ones strip.",
      time: "O(m²n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for top in range(m):",
        "    for left in range(n):",
        "        width = n - left",
        "        for bottom in range(top, m):",
        "            run = 1s run of row bottom starting at left",
        "            width = min(width, run)",
        "            total += width",
        "return total",
      ],
      code: `def count_submatrices(mat):
    m, n = len(mat), len(mat[0])
    total = 0
    for top in range(m):
        for left in range(n):
            width = n - left
            for bottom in range(top, m):
                run = 0
                while run < width and mat[bottom][left + run] == 1:
                    run += 1
                width = min(width, run)
                total += width
    return total`,
      steps: [
        {
          title: "Every top-left corner",
          body:
            "A submatrix is pinned by its top-left corner `(top, left)` and its bottom row. Once those are fixed, every right edge up to `width` gives one valid block, where `width` is the longest all-ones run shared by all rows of the strip.\n\nStart with `total = 0` and try every corner, growing the bottom edge downward.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "mat", rows: mat },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "(0,0): first row, width 1",
          body:
            "Corner `(0,0)`, `bottom = 0`: row 0 is `1 0 1`, so the run starting at column 0 is just `1`. `width` starts at `n - left = 3` and becomes `min(3, 1) = 1`.\n\nThis strip adds `width = 1` submatrix - the cell `(0,0)` itself.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "0,0": "active" } },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "left", value: "0" },
                { name: "bottom", value: "0" },
                { name: "width", value: "1" },
              ],
            },
            { kind: "calc", label: "total += width", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Grow down: width can only shrink",
          body:
            "`bottom = 1`: row 1 from column 0 is `1 1` - run 2. But the strip already includes row 0, which is only 1 wide: `width = min(1, 2) = 1`.\n\nOne more 2×1 block is added: `total = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "min, never max",
            text: "Adding rows can only make the shared run shorter, so width is monotonically non-increasing as bottom moves down.",
          },
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "0,0": "visited", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "bottom", value: "1" },
                { name: "run", value: "2" },
                { name: "width", value: "1" },
              ],
            },
            { kind: "calc", label: "total += width", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "(0,0): bottom row 2 → 3",
          body:
            "Row 2 also starts with `1 1`, so `width` stays 1 and the 3×1 column is valid: `total = 3`.\n\nCorner `(0,0)` is finished - it contributed exactly three blocks, one per height.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active" },
            },
            { kind: "vars", items: [{ name: "bottom", value: "2" }, { name: "width", value: "1" }] },
            { kind: "calc", label: "total += width", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Corner (0,1): blocked by a zero",
          body:
            "Move `left` to 1: row 0 starts with `0`, so the run is 0 and `width` drops to 0 immediately. Every bottom row below adds `0`.\n\nA strip that starts on a zero can never be all ones. `total` stays 3.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "0,1": "out" } },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "run", value: "0" }, { name: "width", value: "0" }] },
          ],
        },
        {
          title: "Corner (0,2): one cell",
          body:
            "Row 0 at column 2 is a single `1`, so `bottom = 0` adds 1: `total = 4`.\n\nThe rows below have a `0` at column 2, so `width` becomes 0 and nothing more is added from this corner.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "0,2": "active", "1,2": "out", "2,2": "out" },
            },
            { kind: "vars", items: [{ name: "left", value: "2" }, { name: "width", value: "1" }] },
            { kind: "calc", label: "total += width", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Corner (1,0): two wide rows",
          body:
            "Now `top = 1`. Rows 1 and 2 start with `1 1 0`, so the run is 2 and `width = 2`. Bottom 1 adds 2 blocks: `total = 6`.\n\nBottom 2 keeps the run at 2, so 2 more at height 2: `total = 8`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            { kind: "vars", items: [{ name: "top", value: "1" }, { name: "left", value: "0" }, { name: "width", value: "2" }] },
            { kind: "calc", label: "total += width", left: "6", op: "+", right: "2", result: "8" },
          ],
        },
        {
          title: "Corner (1,1): narrower",
          body:
            "At `left = 1` the run of rows 1-2 is only `1` wide (column 1), so `width = 1`. Bottom 1 adds 1: `total = 9`.\n\nBottom 2 adds 1 more: `total = 10`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "1,1": "visited", "2,1": "active" },
            },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "width", value: "1" }] },
            { kind: "calc", label: "total += width", left: "9", op: "+", right: "1", result: "10" },
          ],
        },
        {
          title: "Last row finishes the count",
          body:
            "`top = 2`: from column 0 the run is 2, adding 2 → `total = 12`. From column 1 it is 1, adding 1 → `total = 13`.\n\nColumn 2 has no run, so nothing more is added. Every corner has been tried, and every submatrix was counted exactly once - by its top-left corner and its height.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "2,0": "visited", "2,1": "active", "2,2": "out" },
            },
            { kind: "calc", label: "total += width", left: "12", op: "+", right: "1", result: "13" },
            { kind: "answer", label: "return", value: "13", sub: "counted once per top-left corner and height" },
          ],
        },
      ],
    },
    {
      id: "row-pairs",
      name: "Fix two rows",
      tagline: "For every top and bottom row, collapse the columns to all-ones and count 1-runs.",
      time: "O(m²n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for top in range(m):",
        "    col = [1] * n",
        "    for bottom in range(top, m):",
        "        run = 0",
        "        for c in range(n):",
        "            col[c] &= mat[bottom][c]",
        "            run = run + 1 if col[c] else 0",
        "            total += run",
        "return total",
      ],
      code: `def count_submatrices(mat):
    m, n = len(mat), len(mat[0])
    total = 0
    for top in range(m):
        col = [1] * n
        for bottom in range(top, m):
            run = 0
            for c in range(n):
                col[c] &= mat[bottom][c]
                run = run + 1 if col[c] else 0
                total += run
    return total`,
      steps: [
        {
          title: "Fix the top row",
          body:
            "Instead of a corner, fix a **pair of rows**: `top` and `bottom`. For each column `c`, `col[c]` is 1 exactly when every row between them has a 1 at `c`.\n\nThen any run of 1s in `col` describes rows of submatrices that span all of `top..bottom`: a run of length `r` contains `r(r+1)/2` of them.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "mat", rows: mat },
            { kind: "array", label: "col", values: [1, 1, 1], caption: "all columns assumed good before any row is ANDed in" },
          ],
        },
        {
          title: "top = 0, bottom = 0 → 2",
          body:
            "AND row 0 into `col`: `[1, 0, 1]`. Scanning left to right, `run` is 1 at column 0 (+1), resets to 0 at column 1, and is 1 at column 2 (+1).\n\nSo this strip contributes 2 one-row blocks: the 1×1 at `(0,0)` and the 1×1 at `(0,2)`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "0,0": "active", "0,1": "out", "0,2": "active" },
            },
            { kind: "array", label: "col", values: [1, 0, 1], states: { 0: "active", 1: "out", 2: "active" } },
            { kind: "calc", label: "total += run", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "bottom = 1: column 2 dies",
          body:
            "Add row 1 into the mask: `col` becomes `[1, 0, 0]`. The scan gives `run = 1` at column 0 only, so `total = 3`.\n\nThe new 2×1 block at column 0 is exactly the extra 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "0,0": "visited", "1,0": "active", "0,2": "out", "1,2": "out" },
            },
            { kind: "array", label: "col", values: [1, 0, 0], states: { 0: "active", 1: "out", 2: "out" } },
            { kind: "calc", label: "total += run", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "bottom = 2: same mask",
          body:
            "Row 2 is identical to row 1, so `col` stays `[1, 0, 0]` and the scan adds 1 again: `total = 4`.\n\nTop row 0 is exhausted - the mask will be rebuilt from scratch for `top = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active" },
            },
            { kind: "array", label: "col", values: [1, 0, 0], states: { 0: "active", 1: "out", 2: "out" } },
            { kind: "calc", label: "total += run", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "top = 1: columns 0 and 1 survive",
          body:
            "Reset `col = [1, 1, 1]` and AND row 1: `[1, 1, 0]`. The scan sees a run of 2, adding `1 + 2 = 3`: `total = 7`.\n\nThe run of 2 at column 1 counts two blocks (1×1 and 1×2), and column 0 counted one more 1×1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "1,0": "visited", "1,1": "active", "1,2": "out" },
            },
            { kind: "array", label: "col", values: [1, 1, 0], states: { 0: "visited", 1: "active", 2: "out" } },
            { kind: "calc", label: "total += run", left: "4", op: "+", right: "3", result: "7" },
          ],
        },
        {
          title: "bottom = 2: same run, taller",
          body:
            "Row 2 matches row 1, so `col` stays `[1, 1, 0]` and 3 more blocks are added - this time 2 rows tall: `total = 10`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            { kind: "array", label: "col", values: [1, 1, 0], states: { 0: "active", 1: "active", 2: "out" } },
            { kind: "calc", label: "total += run", left: "7", op: "+", right: "3", result: "10" },
          ],
        },
        {
          title: "top = 2 → 13",
          body:
            "The last pair is `top = bottom = 2`: `col = [1, 1, 0]`, adding 3 → `total = 13`.\n\nEvery submatrix has exactly one row span `top..bottom`, so the pair loop never double counts.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: mat,
              states: { "2,0": "active", "2,1": "active", "2,2": "out" },
            },
            { kind: "array", label: "col", values: [1, 1, 0], states: { 0: "active", 1: "active", 2: "out" } },
            { kind: "calc", label: "total += run", left: "10", op: "+", right: "3", result: "13" },
            { kind: "answer", label: "return", value: "13", sub: "sum over every row pair" },
          ],
        },
      ],
    },
    {
      id: "histogram-stack",
      name: "Histogram + stack",
      tagline: "Heights of consecutive 1s per column; a monotonic stack counts rectangles ending at each column in amortized O(1).",
      time: "O(mn)",
      space: "O(n)",
      pseudocode: [
        "heights = [0] * n",
        "total = 0",
        "for each row:",
        "    heights[j] = heights[j] + 1 if row[j] else 0",
        "    stack = []; ending = 0",
        "    for j, h in enumerate(heights):",
        "        count = 1",
        "        while stack top height >= h:",
        "            pop (old_h, old_count)",
        "            ending -= old_h * old_count",
        "            count += old_count",
        "        push (h, count)",
        "        ending += h * count",
        "        total += ending",
        "return total",
      ],
      code: `def count_submatrices(mat):
    m, n = len(mat), len(mat[0])
    heights = [0] * n
    total = 0
    for row in mat:
        for j in range(n):
            heights[j] = heights[j] + 1 if row[j] == 1 else 0
        stack = []      # (height, how many columns share it)
        ending = 0      # submatrices ending at this column
        for h in heights:
            count = 1
            while stack and stack[-1][0] >= h:
                old_h, old_count = stack.pop()
                ending -= old_h * old_count
                count += old_count
            stack.append((h, count))
            ending += h * count
            total += ending
    return total`,
      steps: [
        {
          title: "Heights turn the matrix into histograms",
          body:
            "`heights[j]` is the run of 1s ending at the current row in column `j`. A submatrix whose bottom-right corner is `(row, j)` is exactly a choice of a left edge plus a height that fits under every bar in between.\n\nSo `ending` at column `j` equals the sum of the minimum of `heights[q..j]` over all left edges `q`. The stack stores (height, how many left edges share that minimum) with heights increasing from bottom to top.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "mat", rows: mat },
            { kind: "array", label: "heights", values: [0, 0, 0] },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Row 0 · j = 0: heights 1, 0, 1",
          body:
            "Row 0 is `1 0 1`, so `heights = [1, 0, 1]`. At `j = 0`, `h = 1`: the stack is empty, so it becomes `[(1, 1)]`.\n\nOne left edge with minimum 1 → `ending = 1`, `total = 1`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "0,0": "active" } },
            { kind: "array", label: "heights", values: [1, 0, 1], states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "1 × 1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "ending", value: "1" }, { name: "total", value: "1" }] },
          ],
        },
        {
          title: "j = 1: a zero pops the 1",
          body:
            "`h = 0` is lower than the stack top `1`, so pop it: `ending -= 1 × 1` → 0, and `count` grows to 2.\n\nPush `(0, 2)`: both left edges now have minimum 0. `total` stays 1.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "0,0": "visited", "0,1": "active" } },
            { kind: "array", label: "heights", values: [1, 0, 1], states: { 0: "visited", 1: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "0 × 2" }], topLabel: "top" },
            { kind: "calc", label: "ending −= 1 × 1", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "j = 2: push 1 on top",
          body:
            "`h = 1` is above the top `0`, so it is simply pushed as `(1, 1)`. Stack: `[(0,2), (1,1)]`.\n\n`ending = 0 + 1×1 = 1`, so `total = 2`. Row 0 is complete.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "0,0": "visited", "0,1": "out", "0,2": "active" } },
            { kind: "array", label: "heights", values: [1, 0, 1], states: { 0: "visited", 1: "out", 2: "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0 × 2" }, { value: "1 × 1" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "ending", value: "1" }, { name: "total", value: "2" }] },
          ],
        },
        {
          title: "Row 1 · heights 2, 1, 0",
          body:
            "Row 1 is `1 1 0`, so `heights = [2, 1, 0]` and the stack starts fresh. At `j = 0`, `h = 2` → `[(2,1)]`, `ending = 2`.\n\nTwo blocks end here: heights 1 and 2 in column 0. `total = 4`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "1,0": "active" } },
            { kind: "array", label: "heights", values: [2, 1, 0], states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "2 × 1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "ending", value: "2" }, { name: "total", value: "4" }] },
          ],
        },
        {
          title: "j = 1: 1 pops 2",
          body:
            "`h = 1` pops `(2, 1)`: `ending = 2 − 2 = 0`, `count = 2`. Push `(1, 2)` → `ending = 1 × 2 = 2`.\n\nTwo left edges (columns 0 and 1) now share minimum 1. `total = 6`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "1,0": "visited", "1,1": "active" } },
            { kind: "array", label: "heights", values: [2, 1, 0], states: { 0: "visited", 1: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "1 × 2" }], topLabel: "top" },
            { kind: "calc", label: "ending", left: "0", op: "+", right: "1 × 2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "j = 2: zero clears the stack",
          body:
            "`h = 0` pops `(1, 2)`: `ending = 2 − 2 = 0`. Stack becomes `[(0, 3)]` - all three left edges have minimum 0.\n\nNothing ends here, `total` stays 6. Row 1 done.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "1,0": "visited", "1,1": "visited", "1,2": "out" } },
            { kind: "array", label: "heights", values: [2, 1, 0], states: { 0: "visited", 1: "visited", 2: "out" } },
            { kind: "stack", label: "stack", items: [{ value: "0 × 3" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "ending", value: "0" }, { name: "total", value: "6" }] },
          ],
        },
        {
          title: "Row 2 · heights 3, 2, 0",
          body:
            "Row 2 is `1 1 0`, so `heights = [3, 2, 0]`. At `j = 0`, `h = 3` → `ending = 3` (heights 1, 2, 3), `total = 9`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "2,0": "active" } },
            { kind: "array", label: "heights", values: [3, 2, 0], states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "3 × 1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "ending", value: "3" }, { name: "total", value: "9" }] },
          ],
        },
        {
          title: "j = 1: 2 pops 3 → 13",
          body:
            "`h = 2` pops `(3, 1)`: `ending = 3 − 3 = 0`, `count = 2`. Push `(2, 2)` → `ending = 2 × 2 = 4`.\n\nFour blocks end at column 1: two left edges, each with minimum height 2, so 2 + 2 = 4. `total = 13`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "2,0": "visited", "2,1": "active" } },
            { kind: "array", label: "heights", values: [3, 2, 0], states: { 0: "visited", 1: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "2 × 2" }], topLabel: "top" },
            { kind: "calc", label: "ending", left: "0", op: "+", right: "2 × 2", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "13" }] },
          ],
        },
        {
          title: "j = 2: nothing left to count",
          body:
            "`h = 0` pops `(2, 2)`: `ending = 4 − 4 = 0`. `total` remains 13.\n\nEvery row and column was processed once, and each pop happens at most once per bar - that is why the whole scan is `O(mn)`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "mat", rows: mat, states: { "2,0": "visited", "2,1": "visited", "2,2": "out" } },
            { kind: "array", label: "heights", values: [3, 2, 0], states: { 0: "visited", 1: "visited", 2: "out" } },
            { kind: "stack", label: "stack", items: [{ value: "0 × 3" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "13", sub: "O(mn) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
