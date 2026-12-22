import type { Lesson } from "../../lib/types";

export const imageSmoother: Lesson = {
  question: 661,
  statement:
    "Given an `m × n` integer matrix `img`, return a new matrix where every cell is the floor of the average of the 3×3 neighbourhood centred on it. Cells outside the matrix are ignored, so corners average 4 values, edges 6, and inner cells 9.",
  example: {
    input: "img = [[100,200,100],[200,50,200],[100,200,100]]",
    output: "[[137,141,137],[141,138,141],[137,141,137]]",
    explanation: "The centre averages all nine values: 1250 // 9 = 138. A corner averages four: 550 // 4 = 137.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "rescan-matrix",
      name: "Rescan the whole matrix",
      tagline: "For every output cell, walk every input cell and keep the ones within one row and one column.",
      time: "O((mn)²)",
      space: "O(mn)",
      pseudocode: [
        "m, n = shape of img",
        "result = new m x n grid",
        "for each cell (i, j):",
        "    total, count = 0, 0",
        "    for every cell (r, c) of img:",
        "        if |r - i| <= 1 and |c - j| <= 1:",
        "            total += img[r][c]",
        "            count += 1",
        "    result[i][j] = total // count",
        "return result",
      ],
      code: `def image_smoother(img):
    m, n = len(img), len(img[0])
    result = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            total, count = 0, 0
            for r in range(m):
                for c in range(n):
                    if abs(r - i) <= 1 and abs(c - j) <= 1:
                        total += img[r][c]
                        count += 1
            result[i][j] = total // count
    return result`,
      steps: [
        {
          title: "Allocate the output grid",
          body:
            "The problem asks for a new matrix of the same shape, so first create `result` filled with zeros.\n\nFor the example image both dimensions are 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "img", rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]] },
            {
              kind: "matrix",
              label: "result",
              rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
              caption: "nothing written yet",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Aim at cell (0, 0)",
          body:
            "The outer loops visit every output cell in row-major order, starting at the top-left corner `(i, j) = (0, 0)`.\n\nFor this one cell we are about to rescan the entire image - even though only nearby cells can contribute.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: { "0,0": "active" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "compare" },
              caption: "the cell being computed",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "Scan all 9 cells, keep 4",
          body:
            "`r` and `c` run over the whole image. A cell is kept only when `|r − 0| ≤ 1` and `|c − 0| ≤ 1` - rows 0-1, columns 0-1.\n\nFour cells pass: 100, 200, 200 and 50. The other five are rejected.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: {
                "0,0": "active",
                "0,1": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "kept", value: "4", state: "found" },
                { name: "rejected", value: "5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Add the survivors: 550",
          body:
            "Every kept cell is added to `total` and bumps `count` by one:\n\n`100 + 200 + 200 + 50 = 550` with `count = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: {
                "0,0": "active",
                "0,1": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "total", value: "550", state: "active" }, { name: "count", value: "4" }] },
          ],
        },
        {
          title: "Average: 550 // 4 = 137",
          body:
            "Only now divide - integer division floors the result: `550 / 4 = 137.5` becomes **137**. Write it into `result[0][0]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[137, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "found" },
            },
            {
              kind: "calc",
              left: "550",
              op: "//",
              right: "4",
              result: "137",
              verdictText: "137.5 floored",
            },
          ],
        },
        {
          title: "Centre (1, 1): nine neighbours",
          body:
            "At the middle cell every one of the 9 cells passes the bounds check, so all of them are summed:\n\n`1250 // 9 = 138` (138.88 floored). Corners average 4 cells, edges 6, the centre 9.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "active",
                "1,2": "compare",
                "2,0": "compare",
                "2,1": "compare",
                "2,2": "compare",
              },
            },
            { kind: "calc", left: "1250", op: "//", right: "9", result: "138" },
          ],
        },
        {
          title: "Repeat, then return",
          body:
            "The remaining cells repeat the same rescan, and the grid fills up.\n\nThe work is the problem: each of the `m·n` output cells scans all `m·n` input cells, so the time is O((mn)²). The next approaches cut that to O(mn).",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[137, 141, 137], [141, 138, 141], [137, 141, 137]],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[137,141,137],[141,138,141],[137,141,137]]",
              sub: "O((mn)²) time · O(mn) space",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "2D prefix sums",
      tagline: "Precompute every rectangle sum once, then each 3×3 window is four lookups.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "m, n = shape of img",
        "pref = (m+1) x (n+1) grid of zeros",
        "for i in range(m):",
        "    for j in range(n):",
        "        pref[i+1][j+1] = img[i][j] + pref[i][j+1] + pref[i+1][j] - pref[i][j]",
        "for i in range(m):",
        "    for j in range(n):",
        "        r1, r2 = max(0, i-1), min(m, i+2)",
        "        c1, c2 = max(0, j-1), min(n, j+2)",
        "        total = pref[r2][c2] - pref[r1][c2] - pref[r2][c1] + pref[r1][c1]",
        "        out[i][j] = total // ((r2-r1) * (c2-c1))",
        "return out",
      ],
      code: `def image_smoother(img):
    m, n = len(img), len(img[0])
    pref = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for j in range(n):
            pref[i+1][j+1] = img[i][j] + pref[i][j+1] + pref[i+1][j] - pref[i][j]
    out = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            r1, r2 = max(0, i-1), min(m, i+2)
            c1, c2 = max(0, j-1), min(n, j+2)
            total = pref[r2][c2] - pref[r1][c2] - pref[r2][c1] + pref[r1][c1]
            out[i][j] = total // ((r2-r1) * (c2-c1))
    return out`,
      steps: [
        {
          title: "Precompute rectangle sums",
          body:
            "A prefix table answers *sum of any rectangle* with four lookups. `pref[i+1][j+1]` will store the sum of rows `0..i`, columns `0..j` of `img`.\n\nOne extra zero row and column make border queries work without special cases.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
              caption: "4 × 4 for a 3 × 3 image",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Fill the table cell by cell",
          body:
            "The recurrence: take `img[i][j]`, add the block above and the block to the left, then subtract the top-left overlap because it was counted twice.\n\nAfter the loops the table holds:",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [[0, 0, 0, 0], [0, 100, 300, 400], [0, 300, 550, 850], [0, 400, 850, 1250]],
              caption: "pref[3][3] = 1250, the sum of everything",
            },
          ],
        },
        {
          title: "One entry by hand: pref[2][2]",
          body:
            "For `i = 1, j = 1`: the cell is 50, above is 300, left is 300, and the overlap is 100.\n\n`50 + 300 + 300 − 100 = 550` - exactly `100 + 200 + 200 + 50`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [[0, 0, 0, 0], [0, 100, 300, 400], [0, 300, 550, 850], [0, 400, 850, 1250]],
              states: { "2,2": "active", "1,2": "compare", "2,1": "compare", "1,1": "muted" },
            },
            { kind: "calc", left: "50 + 300 + 300", op: "−", right: "100", result: "550" },
          ],
        },
        {
          title: "Window for (0, 0): clamp the bounds",
          body:
            "For each output cell the window is rows `i−1..i+1`, columns `j−1..j+1`, clamped to the matrix. At `(0, 0)`: `r1 = 0, r2 = 2, c1 = 0, c2 = 2`.\n\nThe four corners of that rectangle in `pref` are all we need.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "pref",
              rows: [[0, 0, 0, 0], [0, 100, 300, 400], [0, 300, 550, 850], [0, 400, 850, 1250]],
              states: { "0,0": "compare", "0,2": "compare", "2,0": "compare", "2,2": "active" },
              caption: "corners of the clamped window",
            },
            {
              kind: "vars",
              items: [
                { name: "r1, r2", value: "0, 2" },
                { name: "c1, c2", value: "0, 2" },
              ],
            },
          ],
        },
        {
          title: "Rectangle sum: 550",
          body:
            "Bottom-right minus top-right minus bottom-left plus top-left:\n\n`pref[2][2] − pref[0][2] − pref[2][0] + pref[0][0] = 550 − 0 − 0 + 0 = 550`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "550 − 0 − 0", op: "+", right: "0", result: "550" },
            {
              kind: "matrix",
              label: "pref",
              rows: [[0, 0, 0, 0], [0, 100, 300, 400], [0, 300, 550, 850], [0, 400, 850, 1250]],
              states: { "0,0": "compare", "0,2": "compare", "2,0": "compare", "2,2": "active" },
            },
          ],
        },
        {
          title: "Count and divide: 137",
          body:
            "The clamped rectangle is `2 × 2`, so `count = (r2−r1)·(c2−c1) = 4`.\n\n`550 // 4 = 137`, so `out[0][0] = 137`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "550", op: "//", right: "(2 × 2)", result: "137" },
            {
              kind: "matrix",
              label: "out",
              rows: [[137, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "Centre: 1250 // 9 = 138",
          body:
            "At `(1, 1)` nothing is clamped: `r1 = 0, r2 = 3, c1 = 0, c2 = 3`, so `count = 9`.\n\n`1250 // 9 = 138`. Every cell now costs O(1) no matter how big the window is.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1250", op: "//", right: "9", result: "138" },
            {
              kind: "matrix",
              label: "pref",
              rows: [[0, 0, 0, 0], [0, 100, 300, 400], [0, 300, 550, 850], [0, 400, 850, 1250]],
              states: { "0,0": "compare", "0,3": "compare", "3,0": "compare", "3,3": "active" },
            },
          ],
        },
        {
          title: "Return the smoothed image",
          body:
            "Every output cell ran the same four-lookup query, so the whole job is O(mn) - and it stays O(mn) even for a 101×101 window, which is why prefix sums generalize. The price is the O(mn) table.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "out",
              rows: [[137, 141, 137], [141, 138, 141], [137, 141, 137]],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[137,141,137],[141,138,141],[137,141,137]]",
              sub: "O(mn) time · O(mn) space",
            },
          ],
        },
      ],
    },
    {
      id: "neighbour-loop",
      name: "Neighbour loop",
      tagline: "Exactly nine offsets per cell, bounds-checked - O(mn) time with no extra table.",
      time: "O(mn)",
      space: "O(1) extra",
      pseudocode: [
        "m, n = shape of img",
        "result = new m x n grid",
        "for i in range(m):",
        "    for j in range(n):",
        "        total, count = 0, 0",
        "        for r in (-1, 0, 1):",
        "            for c in (-1, 0, 1):",
        "                ii, jj = i + r, j + c",
        "                if 0 <= ii < m and 0 <= jj < n:",
        "                    total += img[ii][jj]",
        "                    count += 1",
        "        result[i][j] = total // count",
        "return result",
      ],
      code: `def image_smoother(img):
    m, n = len(img), len(img[0])
    result = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            total, count = 0, 0
            for r in (-1, 0, 1):
                for c in (-1, 0, 1):
                    ii, jj = i + r, j + c
                    if 0 <= ii < m and 0 <= jj < n:
                        total += img[ii][jj]
                        count += 1
            result[i][j] = total // count
    return result`,
      steps: [
        {
          title: "Only nine cells can matter",
          body:
            "Instead of rescanning the image, visit exactly the 3×3 neighbourhood: row offsets `r ∈ {−1, 0, 1}` and column offsets `c ∈ {−1, 0, 1}`.\n\nThat is 9 candidates per cell - constant work, no matter how large the image is.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "candidates", value: "9" }] },
          ],
        },
        {
          title: "Corner (0, 0): five rejected",
          body:
            "For `(0, 0)` each candidate is `(ii, jj) = (0 + r, 0 + c)`. Any negative index is outside the matrix, so `0 <= ii < m and 0 <= jj < n` rejects it.\n\nFour survive: (0,0), (0,1), (1,0), (1,1).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "kept", value: "4", state: "found" },
                { name: "rejected", value: "5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Sum the survivors: 550",
          body:
            "The four in-bounds values: `100 + 200 + 200 + 50 = 550`, with `count = 4`.\n\nAn out-of-bounds offset contributes nothing - not a zero, nothing.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "vars", items: [{ name: "total", value: "550", state: "active" }, { name: "count", value: "4" }] },
          ],
        },
        {
          title: "Average: 550 // 4 = 137",
          body: "`550 // 4 = 137`. Store it in the output and move on to the next cell.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "550", op: "//", right: "4", result: "137" },
            {
              kind: "matrix",
              label: "result",
              rows: [[137, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "Centre (1, 1): all nine inside",
          body:
            "At the centre no offset leaves the grid, so `count = 9`.\n\n`100+200+100 + 200+50+200 + 100+200+100 = 1250`, and `1250 // 9 = 138`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "active",
                "1,2": "compare",
                "2,0": "compare",
                "2,1": "compare",
                "2,2": "compare",
              },
            },
            { kind: "calc", left: "1250", op: "//", right: "9", result: "138" },
          ],
        },
        {
          title: "Edge (0, 1): six neighbours",
          body:
            "An edge cell keeps two rows and three columns:\n\n`100+200+100 + 200+50+200 = 850` over 6 cells, so `850 // 6 = 141` (141.66 floored). The same two loops handle corners, edges and the middle.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "img",
              rows: [[100, 200, 100], [200, 50, 200], [100, 200, 100]],
              states: {
                "0,0": "compare",
                "0,1": "active",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
              },
            },
            { kind: "calc", left: "850", op: "//", right: "6", result: "141" },
          ],
        },
        {
          title: "Return the smoothed image",
          body:
            "Every cell does at most 9 additions and one division: O(mn) time, and O(1) extra space beyond the output grid. That is the optimal shape for a fixed 3×3 window.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[137, 141, 137], [141, 138, 141], [137, 141, 137]],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[137,141,137],[141,138,141],[137,141,137]]",
              sub: "O(mn) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
