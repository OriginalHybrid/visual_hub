import type { CellState, Lesson } from "../../lib/types";

const grid4x4 = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

/** Ring 0 of the 4x4 example: the 12 border cells, inner cells faded. */
const outerRing: Record<string, CellState> = {
  "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active",
  "1,3": "active", "2,3": "active", "3,3": "active", "3,2": "active",
  "3,1": "active", "3,0": "active", "2,0": "active", "1,0": "active",
  "1,1": "muted", "1,2": "muted", "2,1": "muted", "2,2": "muted",
};

/** The border once it is finished - everything faded. */
const outerRingDone: Record<string, CellState> = {
  "0,0": "muted", "0,1": "muted", "0,2": "muted", "0,3": "muted",
  "1,3": "muted", "2,3": "muted", "3,3": "muted", "3,2": "muted",
  "3,1": "muted", "3,0": "muted", "2,0": "muted", "1,0": "muted",
};

/** Ring 1: the four inner cells. */
const innerRing: Record<string, CellState> = {
  "1,1": "active", "1,2": "active", "2,2": "active", "2,1": "active",
};

/** Ring 0 of the 4x4 example, clockwise from (0,0). */
const ring0 = [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5];

/** Ring 1 of the 4x4 example, clockwise from (1,1). */
const ring1 = [6, 7, 11, 10];

export const cyclicallyRotatingAGrid: Lesson = {
  question: 1914,
  statement:
    "Given an `m x n` integer matrix `grid` (both dimensions even) and an integer `k`, cyclically rotate every layer of the matrix `k` times. One rotation moves each element of a layer into the place of its neighbour in the counter-clockwise direction. Return the grid after all rotations.",
  example: {
    input: "grid = [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]], k = 2",
    output: "[[3,4,8,12],[2,11,10,16],[1,7,6,15],[5,9,13,14]]",
    explanation:
      "The outer ring (12 cells) and the inner ring (4 cells) each move 2 steps counter-clockwise.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "one-rotation-at-a-time",
      name: "One rotation at a time",
      tagline: "Do exactly what the statement says: turn every ring once, then repeat k times.",
      time: "O(k · m · n)",
      space: "O(1)",
      pseudocode: [
        "repeat k times:",
        "    for each layer p, outer → inner:",
        "        tmp = grid[top][left]",
        "        top row ← its right neighbour",
        "        right column ← the cell below",
        "        bottom row ← its left neighbour",
        "        left column ← the cell above",
        "        grid[top+1][left] = tmp",
        "return grid",
      ],
      code: `def rotate_grid(grid, k):
    m, n = len(grid), len(grid[0])
    for _ in range(k):
        for p in range(min(m, n) // 2):
            top, left = p, p
            bottom, right = m - 1 - p, n - 1 - p
            tmp = grid[top][left]
            for j in range(left, right):
                grid[top][j] = grid[top][j + 1]
            for i in range(top, bottom):
                grid[i][right] = grid[i + 1][right]
            for j in range(right, left, -1):
                grid[bottom][j] = grid[bottom][j - 1]
            for i in range(bottom, top, -1):
                grid[i][left] = grid[i - 1][left]
            grid[top + 1][left] = tmp
    return grid`,
      steps: [
        {
          title: "One rotation = one ring shift",
          body:
            "Think of each layer as a ring of cells. One rotation moves every element one place **counter-clockwise**: each cell receives the value of its clockwise neighbour.\n\nFor `grid = [[40,10],[30,20]]` and `k = 1` there is exactly one ring of four cells, so a single pass does the job.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [40, 10],
                [30, 20],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "one layer: all four cells form the ring",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "rings", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Save the corner: tmp = 40",
          body:
            "We overwrite cells in place, so the first value we are about to destroy must be parked somewhere: `tmp = grid[0][0] = 40`.\n\nAt the end of the walk this saved value drops into the last gap.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [40, 10],
                [30, 20],
              ],
              states: { "0,0": "found", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "40 is copied out before anything overwrites it",
            },
            { kind: "vars", items: [{ name: "tmp", value: "40", state: "active" }] },
          ],
        },
        {
          title: "Top row ← right neighbour",
          body:
            "`grid[0][0] = grid[0][1]`, so 10 slides left onto the corner. The grid now shows two 10s - the old 40 is safe in `tmp`.\n\nEvery following write works the same way: take from the next cell clockwise, which has not been overwritten yet.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [10, 10],
                [30, 20],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "active", "1,1": "active" },
              caption: "the duplicate 10 is temporary",
            },
            { kind: "vars", items: [{ name: "tmp", value: "40" }] },
          ],
        },
        {
          title: "Right column ← the cell below",
          body:
            "`grid[0][1] = grid[1][1]`: 20 climbs up the right edge. The 10 that was there has already moved on.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [10, 20],
                [30, 20],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "compare" },
            },
          ],
        },
        {
          title: "Bottom row ← left neighbour",
          body: "`grid[1][1] = grid[1][0]`: 30 moves right along the bottom edge.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [10, 20],
                [30, 30],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "active" },
            },
          ],
        },
        {
          title: "Left column ← above",
          body:
            "`grid[1][0] = grid[0][0]` copies the **new** corner value 10 down the left edge.\n\nThat is expected: the true value for this cell is the one we saved in `tmp`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [10, 20],
                [10, 30],
              ],
              states: { "0,0": "compare", "0,1": "active", "1,0": "active", "1,1": "active" },
            },
          ],
        },
        {
          title: "tmp closes the ring: 40",
          body:
            "`grid[top+1][left] = tmp` writes 40 into the final gap. Check the result: every value moved one place counter-clockwise.\n\nThis is correct, but `k` can be 10⁹ - repeating the whole walk k times is hopeless. The next approach turns each ring once by the right amount.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [10, 20],
                [40, 30],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "one rotation done",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[10,20],[40,30]]",
              sub: "grid after k = 1 rotation",
            },
          ],
        },
      ],
    },
    {
      id: "ring-list",
      name: "Ring by ring with a list",
      tagline: "Flatten each ring once, shift it by k mod length, and write it back.",
      time: "O(m · n)",
      space: "O(m + n)",
      pseudocode: [
        "for each layer p, outer → inner:",
        "    cells = ring of layer p, clockwise from top-left",
        "    vals = values on those cells",
        "    shift = k mod len(vals)",
        "    rotated = vals[shift:] + vals[:shift]",
        "    write rotated back onto cells",
        "return grid",
      ],
      code: `def ring_cells(p, m, n):
    return ([(p, j) for j in range(p, n - p - 1)]
            + [(i, n - p - 1) for i in range(p, m - p - 1)]
            + [(m - p - 1, j) for j in range(n - p - 1, p, -1)]
            + [(i, p) for i in range(m - p - 1, p, -1)])

def rotate_grid(grid, k):
    m, n = len(grid), len(grid[0])
    for p in range(min(m, n) // 2):
        cells = ring_cells(p, m, n)
        vals = [grid[r][c] for r, c in cells]
        shift = k % len(vals)
        vals = vals[shift:] + vals[:shift]
        for (r, c), v in zip(cells, vals):
            grid[r][c] = v
    return grid`,
      steps: [
        {
          title: "Two rings in the 4x4",
          body:
            "A 4x4 grid has `min(4,4)/2 = 2` layers: the 12-cell border and the 4-cell centre. Rings never mix, so each can be rotated on its own.\n\nFor `k = 2` the border and the centre each turn twice.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid4x4,
              states: { ...outerRing, ...innerRing },
              caption: "ring 0 = border (12 cells) · ring 1 = centre (4 cells)",
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "0" },
                { name: "rings", value: "2" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Ring 0 read clockwise",
          body:
            "Walking the border clockwise from `(0,0)` gives `[1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5]` - top row, right column, bottom row, left column.\n\nA rotation is just a shift of this flat strip.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: grid4x4, states: outerRing, caption: "ring 0 highlighted" },
            {
              kind: "array",
              label: "ring 0 values",
              values: ring0,
              caption: "clockwise from the top-left corner",
            },
          ],
        },
        {
          title: "Shift = k mod 12 = 2",
          body:
            "After `k` rotations the value at strip index `i` is the old value at `(i + k) mod 12`, so the strip is a left shift by `k mod 12`. Here `2 mod 12 = 2`.\n\nThe first two values (1, 2) move to the end.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "shift", left: "k = 2", op: "mod", right: "12", result: "2" },
            {
              kind: "array",
              label: "ring 0 shifted",
              values: [3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 1, 2],
              caption: "index i now holds the old value from (i + 2) mod 12",
            },
          ],
        },
        {
          title: "Write ring 0 back",
          body:
            "Put the shifted strip back along the same clockwise path. The border is now `3 4 8 12 / 2 · · 16 / 1 · · 15 / 5 9 13 14`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 4, 8, 12],
                [2, 6, 7, 16],
                [1, 10, 11, 15],
                [5, 9, 13, 14],
              ],
              states: outerRing,
              caption: "ring 0 written back",
            },
          ],
        },
        {
          title: "Ring 1 read: 4 cells",
          body:
            "Now the centre ring, clockwise from `(1,1)`: `[6, 7, 11, 10]`. Its length is 4.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 4, 8, 12],
                [2, 6, 7, 16],
                [1, 10, 11, 15],
                [5, 9, 13, 14],
              ],
              states: { ...outerRingDone, ...innerRing },
              caption: "ring 0 is done, ring 1 is next",
            },
            { kind: "array", label: "ring 1 values", values: ring1, caption: "clockwise from (1,1)" },
          ],
        },
        {
          title: "Shift ring 1: 2 mod 4 = 2",
          body:
            "The centre strip `[6, 7, 11, 10]` shifts by `2 mod 4 = 2`, becoming `[11, 10, 6, 7]`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "shift", left: "k = 2", op: "mod", right: "4", result: "2" },
            {
              kind: "array",
              label: "ring 1 shifted",
              values: [11, 10, 6, 7],
              caption: "was 6, 7, 11, 10",
            },
          ],
        },
        {
          title: "Write it back - done",
          body:
            "The centre becomes `11 10 / 7 6`. Every ring is rotated, so return the grid.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 4, 8, 12],
                [2, 11, 10, 16],
                [1, 7, 6, 15],
                [5, 9, 13, 14],
              ],
              states: { ...outerRing, ...innerRing },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[3,4,8,12],[2,11,10,16],[1,7,6,15],[5,9,13,14]]",
              sub: "O(m·n) time · O(m+n) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "three-reversals",
      name: "In-place with three reversals",
      tagline: "Rotating by k equals reverse, reverse, reverse - so the ring never leaves the matrix.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "for each layer p, outer → inner:",
        "    total = ring length",
        "    kk = k mod total",
        "    reverse ring positions 0 … kk-1",
        "    reverse ring positions kk … total-1",
        "    reverse ring positions 0 … total-1",
        "return grid",
      ],
      code: `def rotate_grid(grid, k):
    m, n = len(grid), len(grid[0])

    def cell(r, c, i):                       # ring index → (row, col)
        if i < c - 1:         return 0, i
        if i < r + c - 2:     return i - c + 1, c - 1
        if i < r + 2 * c - 3: return r - 1, r + 2 * c - 3 - i
        return 2 * r + 2 * c - 4 - i, 0

    def reverse(r, c, p, lo, hi):
        while lo < hi:
            a, b = cell(r, c, lo)
            d, e = cell(r, c, hi)
            grid[p+a][p+b], grid[p+d][p+e] = grid[p+d][p+e], grid[p+a][p+b]
            lo, hi = lo + 1, hi - 1

    for p in range(min(m, n) // 2):
        r, c = m - 2 * p, n - 2 * p
        total = 2 * (r + c) - 4
        kk = k % total
        reverse(r, c, p, 0, kk - 1)
        reverse(r, c, p, kk, total - 1)
        reverse(r, c, p, 0, total - 1)
    return grid`,
      steps: [
        {
          title: "Rotate = reverse, reverse, reverse",
          body:
            "Reversing a strip is easy and needs no extra memory. And a rotation is just three reversals: reverse the first `kk` cells, reverse the rest, then reverse everything.\n\nWhy it works: the first reversal puts the `kk` cells that must wrap around at the front, the second fixes the remainder, and the last flips both blocks back into order. Here `kk = 2 mod 12 = 2` for ring 0.",
          pseudoLine: 3,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid · ring 0", rows: grid4x4, states: outerRing },
            { kind: "array", label: "ring 0", values: ring0 },
            {
              kind: "vars",
              items: [
                { name: "total", value: "12" },
                { name: "kk", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Reverse 0…1: swap 1 and 2",
          body:
            "First reversal: positions 0 to `kk-1 = 1`. Two cells trade places, so `[1, 2, 3, 4, …]` becomes `[2, 1, 3, 4, …]`.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 1, 3, 4],
                [5, 6, 7, 8],
                [9, 10, 11, 12],
                [13, 14, 15, 16],
              ],
              states: { ...outerRing, "0,0": "compare", "0,1": "found" },
              caption: "the two ends of the segment are swapped",
            },
            {
              kind: "array",
              label: "ring 0",
              values: [2, 1, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5],
              states: { 0: "compare", 1: "found" },
            },
          ],
        },
        {
          title: "Reverse 2…11: swap from both ends",
          body:
            "The second reversal covers the other ten cells. Its ends swap inward: `(3,5)`, `(4,9)`, `(8,13)`, `(12,14)`, `(16,15)`.\n\nThe strip becomes `[2, 1, 5, 9, 13, 14, 15, 16, 12, 8, 4, 3]`.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 1, 5, 9],
                [3, 6, 7, 13],
                [4, 10, 11, 14],
                [8, 12, 16, 15],
              ],
              states: {
                ...outerRing,
                "0,2": "compare", "0,3": "compare", "1,3": "compare", "2,3": "compare", "3,3": "compare",
                "3,2": "found", "3,1": "found", "3,0": "found", "2,0": "found", "1,0": "found",
              },
              caption: "compare = left end · found = matching right end",
            },
            {
              kind: "array",
              label: "ring 0",
              values: [2, 1, 5, 9, 13, 14, 15, 16, 12, 8, 4, 3],
              states: { 2: "compare", 3: "compare", 4: "compare", 5: "compare", 6: "compare", 7: "found", 8: "found", 9: "found", 10: "found", 11: "found" },
            },
          ],
        },
        {
          title: "Reverse everything: the final ring",
          body:
            "The last reversal flips the whole strip `[2, 1, 5, 9, 13, 14, 15, 16, 12, 8, 4, 3]` into `[3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 1, 2]`.\n\nCompare with the official k = 2 border `3 4 8 12 / 2 · · 16 / 1 · · 15 / 5 9 13 14` - it matches.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 4, 8, 12],
                [2, 6, 7, 16],
                [1, 10, 11, 15],
                [5, 9, 13, 14],
              ],
              states: outerRing,
              caption: "ring 0 after three reversals",
            },
            {
              kind: "array",
              label: "ring 0",
              values: [3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 1, 2],
            },
          ],
        },
        {
          title: "Inner ring: total = 4",
          body:
            "`p = 1` gives a 2x2 ring: `r, c = 2, 2`, so `total = 2·(2+2) − 4 = 4` and `kk = 2 mod 4 = 2`.\n\nRead clockwise from `(1,1)`: `[6, 7, 11, 10]`.",
          pseudoLine: 2,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "grid", rows: [
              [3, 4, 8, 12],
              [2, 6, 7, 16],
              [1, 10, 11, 15],
              [5, 9, 13, 14],
            ], states: { ...outerRingDone, ...innerRing } },
            { kind: "calc", label: "ring length", left: "2·(2+2)", op: "−", right: "4", result: "4" },
            {
              kind: "array",
              label: "ring 1",
              values: ring1,
              indexLabels: ["(1,1)", "(1,2)", "(2,2)", "(2,1)"],
            },
          ],
        },
        {
          title: "Three reversals on 4 cells",
          body:
            "`[6, 7, 11, 10]` → reverse(0…1) → `[7, 6, 11, 10]` → reverse(2…3) → `[7, 6, 10, 11]` → reverse(0…3) → `[11, 10, 6, 7]`.\n\nThe centre becomes `11 10 / 7 6`, matching the official answer.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 4, 8, 12],
                [2, 11, 10, 16],
                [1, 7, 6, 15],
                [5, 9, 13, 14],
              ],
              states: { ...outerRing, ...innerRing },
            },
            {
              kind: "array",
              label: "ring 1",
              values: [11, 10, 6, 7],
              indexLabels: ["(1,1)", "(1,2)", "(2,2)", "(2,1)"],
            },
          ],
        },
        {
          title: "Done - O(1) extra memory",
          body:
            "Every swap happened directly in the matrix: only `lo`, `hi` and a few indices were ever stored. That is constant extra space, and each cell is touched a constant number of times per reversal set.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 4, 8, 12],
                [2, 11, 10, 16],
                [1, 7, 6, 15],
                [5, 9, 13, 14],
              ],
              states: { ...outerRing, ...innerRing },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[3,4,8,12],[2,11,10,16],[1,7,6,15],[5,9,13,14]]",
              sub: "O(m·n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
