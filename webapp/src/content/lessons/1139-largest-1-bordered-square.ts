import type { Lesson } from "../../lib/types";

const GRID: number[][] = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];

export const largest1BorderedSquare: Lesson = {
  question: 1139,
  statement:
    "Given an `m × n` binary `grid`, return the area of the largest square subgrid whose four borders consist only of `1`s. The cells inside the square can be anything. If no such square exists, return `0`.",
  example: {
    input: "grid = [[1,1,1],[1,0,1],[1,1,1]]",
    output: "9",
    explanation: "The 3×3 border is all 1s - the center 0 sits inside, which is allowed - so the area is 3 × 3 = 9.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "every-square",
      name: "Every square, every border",
      tagline: "Enumerate each top-left corner and size, then scan the border cell by cell.",
      time: "O(m · n · L²), L = min(m, n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in rows:",
        "    for j in columns:",
        "        for size in 1 .. min(m-i, n-j):",
        "            ok = True",
        "            for k in 0 .. size-1:",
        "                if a top or bottom cell is 0: ok = False",
        "                if a left or right cell is 0: ok = False",
        "            if ok:",
        "                best = max(best, size * size)",
        "return best",
      ],
      code: `def largest1_bordered_square(grid):
    m, n = len(grid), len(grid[0])
    best = 0
    for i in range(m):
        for j in range(n):
            for size in range(1, min(m - i, n - j) + 1):
                ok = True
                for k in range(size):
                    if grid[i][j + k] == 0 or grid[i + size - 1][j + k] == 0:
                        ok = False
                    if grid[i + k][j] == 0 or grid[i + k][j + size - 1] == 0:
                        ok = False
                if ok:
                    best = max(best, size * size)
    return best`,
      steps: [
        {
          title: "Every square is (i, j, size)",
          body:
            "A square is fixed by its top-left corner `(i, j)` and its size. The largest size that still fits there is `min(m - i, n - j)`, so the three loops enumerate every candidate.\n\nFor each candidate the inner loop visits the `4 * size` border cells. Start: `best = 0` on a 3×3 grid.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "top-left corner (0, 0) · the largest size here is 3",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "max size", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Size 1 at (0,0): always a border",
          body:
            "A 1×1 square has a single border cell, `(0,0) = 1`, so `ok` stays true and `best = 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "found" } },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Size 2: check the border cells",
          body:
            "The 2×2 border at `(0,0)` is the top row `(0,0),(0,1)`, the bottom row `(1,0),(1,1)`, the left column `(0,0),(1,0)` and the right column `(0,1),(1,1)`.\n\nThe bottom-right `(1,1)` is 0, so `ok` flips to false - `best` stays 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "out" },
              caption: "2×2 border around (0, 0)",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }, { name: "ok", value: "False" }] },
          ],
        },
        {
          title: "Size 3: top and bottom rows",
          body:
            "Now size 3 at `(0,0)`: top row `(0,0)-(0,2)` is `1,1,1` and bottom row `(2,0)-(2,2)` is `1,1,1` - both edges are all ones.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
              caption: "top and bottom edges of the 3×3",
            },
          ],
        },
        {
          title: "Size 3: left and right columns",
          body:
            "The left column `(0,0)-(2,0)` and the right column `(0,2)-(2,2)` are all ones as well (shared corners are checked twice, which is harmless).\n\n`ok = True`, so `best = max(1, 9) = 9`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "found",
                "1,0": "found",
                "2,0": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "found",
              },
              caption: "left and right edges - the center 0 is never touched",
            },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
          ],
        },
        {
          title: "The rest cannot beat 9",
          body:
            "Every other top-left corner has a smaller maximum size (`(0,1)` fits at most 2, `(2,2)` only 1), so no later square can exceed area 9.\n\n`best` stays 9 and the loops finish.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "found",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "only (0, 0) can reach size 3",
            },
            { kind: "vars", items: [{ name: "best", value: "9" }] },
          ],
        },
        {
          title: "Return 9",
          body:
            "Correct - but expensive: every border is rescanned cell by cell, for every size, at every corner. The next approach replaces each scan with a subtraction.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "3 × 3 border" }],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Row + column prefix sums",
      tagline: "Store running 1-counts per row and per column: any border becomes one subtraction.",
      time: "O(m · n · L)",
      space: "O(m · n)",
      pseudocode: [
        "h[i][j] = 1s in row i before column j",
        "v[i][j] = 1s in column j before row i",
        "for i in rows:",
        "    for j in columns:",
        "        h[i][j+1] = h[i][j] + grid[i][j]",
        "        v[i+1][j] = v[i][j] + grid[i][j]",
        "best = 0",
        "for i, j, size:",
        "    top = h[i][j+size] - h[i][j]",
        "    bottom = h[i+size-1][j+size] - h[i+size-1][j]",
        "    left = v[i+size][j] - v[i][j]",
        "    right = v[i+size][j+size-1] - v[i][j+size-1]",
        "    if top == bottom == left == right == size:",
        "        best = max(best, size * size)",
        "return best",
      ],
      code: `def largest1_bordered_square(grid):
    m, n = len(grid), len(grid[0])
    h = [[0] * (n + 1) for _ in range(m)]     # prefix sums along each row
    v = [[0] * n for _ in range(m + 1)]       # prefix sums along each column
    for i in range(m):
        for j in range(n):
            h[i][j + 1] = h[i][j] + grid[i][j]
            v[i + 1][j] = v[i][j] + grid[i][j]
    best = 0
    for i in range(m):
        for j in range(n):
            for size in range(1, min(m - i, n - j) + 1):
                e, f = i + size, j + size
                rows = h[i][f] - h[i][j] == size and h[e - 1][f] - h[e - 1][j] == size
                cols = v[e][j] - v[i][j] == size and v[e][f - 1] - v[i][f - 1] == size
                if rows and cols:
                    best = max(best, size * size)
    return best`,
      steps: [
        {
          title: "Count once, subtract later",
          body:
            "If each row stores running 1-counts `h` and each column stores running 1-counts `v`, then the number of 1s on any straight segment is `end - start` - one subtraction.\n\nA square border is four such segments: top row, bottom row, left column, right column.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" } },
            {
              kind: "vars",
              items: [
                { name: "h", value: "prefix per row →" },
                { name: "v", value: "prefix per column ↓" },
              ],
            },
          ],
        },
        {
          title: "Build h: row prefix counts",
          body:
            "`h[i][j + 1] = h[i][j] + grid[i][j]` - each row gets an extra leading 0, so no index needs a special case.\n\nRow 1 is `1 0 1`, so its prefix row is `0 1 1 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "h",
              rows: [
                [0, 1, 2, 3],
                [0, 1, 1, 2],
                [0, 1, 2, 3],
              ],
              states: { "1,2": "active" },
              caption: "h[1][2] = 1 → one 1 in row 1 before column 2",
            },
          ],
        },
        {
          title: "Build v: column prefix counts",
          body:
            "`v[i + 1][j] = v[i][j] + grid[i][j]`, padded with a zero row on top. Column 1 is `1 0 1`, so column 1 of `v` reads `0 1 1 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "v",
              rows: [
                [0, 0, 0],
                [1, 1, 1],
                [2, 1, 2],
                [3, 2, 3],
              ],
              states: { "2,1": "active" },
              caption: "v[2][1] = 1 → one 1 in column 1 above row 2",
            },
          ],
        },
        {
          title: "Size 2: the top row is fine",
          body:
            "For `(0,0)` with size 2: top row = `h[0][2] - h[0][0] = 2 - 0 = 2`, exactly the size. One subtraction replaced two cell comparisons.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "top row = h[0][2] − h[0][0]",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "2 ones = size 2",
            },
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "found", "0,1": "found" } },
          ],
        },
        {
          title: "Size 2: the bottom row fails",
          body:
            "Bottom row = `h[1][2] - h[1][0] = 1 - 0 = 1`, but the size is 2 - the `0` at `(1,1)` is missing. Reject size 2; `best` stays 1.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "bottom row = h[1][2] − h[1][0]",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 one < size 2",
            },
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "out" },
            },
          ],
        },
        {
          title: "Size 3: four subtractions, all 3",
          body:
            "Top `h[0][3] - h[0][0] = 3`, bottom `h[2][3] - h[2][0] = 3`, left `v[3][0] - v[0][0] = 3`, right `v[3][2] - v[0][2] = 3`.\n\nAll four equal the size, so the border exists and `best = 9`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "3" },
                { name: "bottom", value: "3" },
                { name: "left", value: "3" },
                { name: "right", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Keep the best area",
          body:
            "`rows and cols` is true, so `best = max(1, 9) = 9`. The remaining corners are too small to beat it.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [{ kind: "vars", items: [{ name: "best", value: "9", state: "found" }] }],
        },
        {
          title: "Return 9",
          body:
            "Each border check is now O(1) instead of O(size), so the whole search is `O(m · n · L)`. It still tries every size at every corner - the last approach stops at the first hit instead.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "O(m · n · L) time · O(m · n) space" }],
        },
      ],
    },
    {
      id: "runs-largest-first",
      name: "Runs + largest size first",
      tagline: "One DP pass of consecutive-1 runs, then try sizes from biggest to smallest and stop at the first hit.",
      time: "O(m · n · L)",
      space: "O(m · n)",
      pseudocode: [
        "top[i][j] = run of 1s ending at (i, j) going up",
        "left[i][j] = run of 1s ending at (i, j) going left",
        "for each cell (i, j) that is 1:",
        "    top[i][j] = top[i-1][j] + 1",
        "    left[i][j] = left[i][j-1] + 1",
        "for size from min(m, n) down to 1:",
        "    for each top-left (i, j) that fits:",
        "        ok = min(top[bottom][j], top[bottom][right],",
        "                 left[i][right], left[bottom][right])",
        "        if ok >= size:",
        "            return size * size",
        "return 0",
      ],
      code: `def largest1_bordered_square(grid):
    m, n = len(grid), len(grid[0])
    top = [row[:] for row in grid]      # run of 1s ending at (i, j) going up
    left = [row[:] for row in grid]     # run of 1s ending at (i, j) going left
    for i in range(m):
        for j in range(n):
            if grid[i][j]:
                top[i][j] = (top[i - 1][j] if i else 0) + 1
                left[i][j] = (left[i][j - 1] if j else 0) + 1
    for size in range(min(m, n), 0, -1):
        for i in range(m - size + 1):
            for j in range(n - size + 1):
                ok = min(top[i + size - 1][j],
                         top[i + size - 1][j + size - 1],
                         left[i][j + size - 1],
                         left[i + size - 1][j + size - 1])
                if ok >= size:
                    return size * size
    return 0`,
      steps: [
        {
          title: "Runs instead of sums",
          body:
            "`top[i][j]` is how many consecutive 1s end at `(i, j)` going up; `left[i][j]` is the same going left. Both start as copies of the grid and grow by 1 from their neighbor.\n\nOne pass builds them, and then a single run value describes a whole border.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" } },
            {
              kind: "vars",
              items: [
                { name: "top", value: "up-runs" },
                { name: "left", value: "left-runs" },
              ],
            },
          ],
        },
        {
          title: "Fill top",
          body:
            "For every 1: `top[i][j] = top[i-1][j] + 1` (0 on the first row).\n\n`top[2][0] = 3` says the whole left column above `(2,0)` is ones.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "top",
              rows: [
                [1, 1, 1],
                [2, 0, 2],
                [3, 1, 3],
              ],
              states: { "2,0": "active" },
              caption: "consecutive 1s ending here, going up",
            },
          ],
        },
        {
          title: "Fill left",
          body:
            "Same idea along rows: `left[i][j] = left[i][j-1] + 1`.\n\n`left[0][2] = 3` - the top row is three ones.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "left",
              rows: [
                [1, 2, 3],
                [1, 0, 1],
                [1, 2, 3],
              ],
              states: { "0,2": "active" },
              caption: "consecutive 1s ending here, going left",
            },
          ],
        },
        {
          title: "Try the largest size first",
          body:
            "The size loop counts **down** from `min(m, n) = 3`. The first size that passes is the answer - no `best` bookkeeping needed, we can return on the spot.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active", "0,2": "active", "2,0": "active", "2,2": "active" },
              caption: "try size 3 before size 2 or 1",
            },
            { kind: "vars", items: [{ name: "size", value: "3" }] },
          ],
        },
        {
          title: "Four corners answer four borders",
          body:
            "For top-left `(i, j)` and size `l`, the bottom-right is `(i+l-1, j+l-1)`. Each border is one run at a corner: `top` at the bottom-left is the left border, `top` at the bottom-right is the right border, `left` at the top-right is the top border, `left` at the bottom-right is the bottom border.\n\nAt `(0,0)`, size 3: `min(3, 3, 3, 3) = 3`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "active",
                "0,1": "found",
                "0,2": "active",
                "1,0": "found",
                "1,2": "found",
                "2,0": "active",
                "2,1": "found",
                "2,2": "active",
              },
              caption: "corners carry the four border runs",
            },
            {
              kind: "vars",
              label: "the four corner runs",
              items: [
                { name: "top[2][0]", value: "3" },
                { name: "top[2][2]", value: "3" },
                { name: "left[0][2]", value: "3" },
                { name: "left[2][2]", value: "3" },
                { name: "min", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 ≥ 3 → the check passes",
          body:
            "`ok = 3` is at least the size 3, so the square exists. If it had failed, size 2 would be tried next, and so on.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "ok ≥ size",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "the 3×3 border is all 1s",
            },
            { kind: "vars", items: [{ name: "size", value: "3" }, { name: "ok", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 9",
          body:
            "Return `3 * 3 = 9` immediately. Worst case is still `O(m · n · L)`, but the descending loop typically exits after one size - here after a single check. Space is `O(m · n)` for the two run tables.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "3 × 3 border · O(m · n · L)" }],
        },
      ],
    },
  ],
};
