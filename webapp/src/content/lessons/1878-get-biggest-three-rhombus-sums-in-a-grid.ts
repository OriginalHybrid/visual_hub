import type { Lesson } from "../../lib/types";

export const getBiggestThreeRhombusSums: Lesson = {
  question: 1878,
  statement:
    "Given an `m x n` grid of positive integers, a **rhombus** is a diamond (a square rotated 45 degrees) whose four corners sit on grid cells. Its **sum** is the total of the cells on its border - a radius-0 rhombus is a single cell. Return the three biggest distinct rhombus sums in descending order, or all of them if fewer than three distinct sums exist.",
  example: {
    input: "grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
    output: "[20, 9, 8]",
    explanation:
      "The radius-1 diamond centered at 5 has border 2 + 6 + 8 + 4 = 20; the next distinct sums are the single cells 9 and 8.",
  },
  tags: ["Array", "Math", "Matrix", "Prefix Sum"],
  approaches: [
    {
      id: "walk-every-border",
      name: "Walk every border",
      tagline: "Enumerate every center and radius, and literally walk around the diamond.",
      time: "O(m · n · min(m, n)²)",
      space: "O(m · n)",
      pseudocode: [
        "sums = empty set",
        "for each center (i, j):",
        "    for each radius k that fits:",
        "        sums.add(border(i, j, k))",
        "return the 3 largest values of sums",
        "border(i, j, k):",
        "    if k == 0: return grid[i][j]",
        "    total = 0",
        "    for t = 0..k-1: total += grid[i-k+t][j+t]   # top -> right",
        "    for t = 0..k-1: total += grid[i+t][j+k-t]   # right -> bottom",
        "    for t = 0..k-1: total += grid[i+k-t][j-t]   # bottom -> left",
        "    for t = 0..k-1: total += grid[i-t][j-k+t]   # left -> top",
        "    return total",
      ],
      code: `def get_biggest_three(grid):
    m, n = len(grid), len(grid[0])
    sums = set()
    for i in range(m):
        for j in range(n):
            for k in range(min(i, j, m - 1 - i, n - 1 - j) + 1):
                sums.add(border(grid, i, j, k))
    return sorted(sums, reverse=True)[:3]


def border(grid, i, j, k):
    if k == 0:
        return grid[i][j]
    total = 0
    for t in range(k):                        # top -> right
        total += grid[i - k + t][j + t]
    for t in range(k):                        # right -> bottom
        total += grid[i + t][j + k - t]
    for t in range(k):                        # bottom -> left
        total += grid[i + k - t][j - t]
    for t in range(k):                        # left -> top
        total += grid[i - t][j - k + t]
    return total`,
      steps: [
        {
          title: "Radius 0: single cells",
          body:
            "A rhombus of radius 0 is just one cell, so every cell already gives a rhombus sum. Collect all nine values `{1, 2, ..., 9}` into a set.\n\nA set keeps only distinct values, so repeated sums collapse automatically.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
              },
              caption: "every cell is a radius-0 rhombus",
            },
            { kind: "vars", items: [{ name: "sums", value: "{1, 2, ..., 9}" }] },
          ],
        },
        {
          title: "Radius 1 around the center",
          body:
            "For center `(1, 1)` and `k = 1` the rhombus has corners `(0, 1)`, `(1, 2)`, `(2, 1)` and `(1, 0)`.\n\nThe radius limit `min(i, j, m-1-i, n-1-j)` guarantees all four corners stay inside the grid.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "1,1": "active",
                "0,1": "compare",
                "1,2": "compare",
                "2,1": "compare",
                "1,0": "compare",
              },
              caption: "center (1,1) · radius 1",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "1" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Start at the top corner",
          body:
            "`border` walks the four edges. The first loop moves down-right from the top corner, adding `grid[0][1] = 2`.\n\nIt runs `k` times, so it stops before the right corner - the next loop starts there.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "muted", "0,1": "active" },
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Add the right corner: 2 + 6",
          body:
            "The second loop starts at the right corner and moves down-left: `grid[1][2] = 6`.\n\n`total = 2 + 6 = 8`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "muted", "0,1": "found", "1,2": "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "6", result: "8" },
          ],
        },
        {
          title: "Add the bottom corner: 8 + 8",
          body:
            "Moving up-left along the bottom edge adds `grid[2][1] = 8`.\n\n`total = 8 + 8 = 16`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "muted", "0,1": "found", "1,2": "found", "2,1": "active" },
            },
            { kind: "calc", left: "8", op: "+", right: "8", result: "16" },
          ],
        },
        {
          title: "Add the left corner: 16 + 4",
          body:
            "The last loop climbs to the left corner: `grid[1][0] = 4`.\n\n`total = 16 + 4 = 20` - the border is complete.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "1,1": "muted",
                "0,1": "found",
                "1,2": "found",
                "2,1": "found",
                "1,0": "active",
              },
            },
            { kind: "calc", left: "16", op: "+", right: "4", result: "20" },
          ],
        },
        {
          title: "Return the border sum",
          body:
            "All four corners were added exactly once: each loop stops one cell before its end corner, and the next loop starts there.\n\n`border` returns 20.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,1": "found", "1,2": "found", "2,1": "found", "1,0": "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Add 20 to the set",
          body:
            "`sums.add(20)` turns the set into `{1, 2, ..., 9, 20}`.\n\nThe same walk repeats for every center and radius - here the only radius-1 rhombus is the one at the center.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,1": "found", "1,2": "found", "2,1": "found", "1,0": "found" },
            },
            { kind: "vars", items: [{ name: "sums", value: "{1, ..., 9, 20}", state: "new" }] },
          ],
        },
        {
          title: "Take the top three",
          body:
            "Sort the distinct sums descending and keep three: `[20, 9, 8]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[20, 9, 8]",
              sub: "20 from the diamond · 9 and 8 from single cells",
            },
          ],
        },
      ],
    },
    {
      id: "diagonal-prefix",
      name: "Diagonal prefix sums",
      tagline: "Precompute running sums along both diagonals so every edge is one subtraction.",
      time: "O(m · n · min(m, n))",
      space: "O(m · n)",
      pseudocode: [
        "down[i][j] = grid[i][j] + down[i-1][j-1]",
        "up[i][j] = grid[i][j] + up[i-1][j+1]",
        "sums = every single cell value",
        "for each center (i, j):",
        "    for each radius k >= 1 that fits:",
        "        tr = down segment from top to right",
        "        rb = up segment from right to bottom",
        "        bl = down segment from bottom to left",
        "        lt = up segment from left to top",
        "        border = tr + rb + bl + lt - corners",
        "        sums.add(border)",
        "return the 3 largest values",
      ],
      code: `def get_biggest_three(grid):
    m, n = len(grid), len(grid[0])
    down = [[0] * (n + 2) for _ in range(m + 1)]  # down-right prefix
    up = [[0] * (n + 2) for _ in range(m + 1)]    # up-right prefix
    for i in range(m):
        for j in range(n):
            down[i + 1][j + 1] = grid[i][j] + down[i][j]
            up[i + 1][j + 1] = grid[i][j] + up[i][j + 2]
    sums = {grid[i][j] for i in range(m) for j in range(n)}
    for i in range(m):
        for j in range(n):
            for k in range(1, min(i, j, m - 1 - i, n - 1 - j) + 1):
                tr = down[i + 1][j + k + 1] - down[i - k][j]
                rb = up[i + k + 1][j + 1] - up[i][j + k + 2]
                bl = down[i + k + 1][j + 1] - down[i][j - k]
                lt = up[i + 1][j - k + 1] - up[i - k][j + 2]
                corners = (grid[i - k][j] + grid[i][j + k] +
                           grid[i + k][j] + grid[i][j - k])
                sums.add(tr + rb + bl + lt - corners)
    return sorted(sums, reverse=True)[:3]`,
      steps: [
        {
          title: "Prefix sums down-right",
          body:
            "Every rhombus edge is a piece of a diagonal, so precompute running sums along both diagonal directions. `down[i][j] = grid[i][j] + down[i-1][j-1]` walks down-right.\n\nIn the padded table `(1, 1)` is stored at `[2][2]`: `down[2][2] = 5 + down[1][1] = 5 + 1 = 6`, the whole down-right diagonal ending there.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "1,1": "active" },
              caption: "down-right diagonal through (1,1)",
            },
            { kind: "calc", label: "down at (1,1)", left: "5", op: "+", right: "1", result: "6" },
          ],
        },
        {
          title: "Prefix sums up-right",
          body:
            "The other direction: `up[i][j] = grid[i][j] + up[i-1][j+1]` moves down-left, accumulating from the top-right side.\n\nAt `(1, 1)`: `up[2][2] = 5 + up[1][3] = 5 + 3 = 8`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,2": "visited", "1,1": "active" },
              caption: "up-right diagonal through (1,1)",
            },
            { kind: "calc", label: "up at (1,1)", left: "5", op: "+", right: "3", result: "8" },
          ],
        },
        {
          title: "Single cells are rhombi too",
          body:
            "Radius 0 needs no edges, so seed the set with every cell value: `{1, 2, ..., 9}`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
              },
            },
            { kind: "vars", items: [{ name: "sums", value: "{1, ..., 9}" }] },
          ],
        },
        {
          title: "The k = 1 diamond at (1,1)",
          body:
            "The radius loop starts at `k = 1` because singles are already collected. For center `(1, 1)` the corners are top 2, right 6, bottom 8, left 4.\n\nWe sum the four edges one at a time.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "1,1": "active",
                "0,1": "compare",
                "1,2": "compare",
                "2,1": "compare",
                "1,0": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "1" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Top to right edge: 2 + 6",
          body:
            "The down-right diagonal through the top corner ends at the right corner. With prefixes: `down[2][3] - down[0][1] = 8 - 0 = 8`.\n\nSubtracting the prefix just before the top corner leaves exactly the cells 2 and 6.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,1": "active", "1,2": "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "6", result: "8" },
            { kind: "vars", items: [{ name: "tr", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Right to bottom edge: 6 + 8",
          body:
            "The up-right diagonal through the right corner reaches the bottom corner: `up[3][2] - up[1][4] = 14 - 0 = 14`.\n\n`up[1][4]` lies outside the grid - the extra zero column makes that lookup return 0.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,2": "active", "2,1": "found" },
            },
            { kind: "calc", left: "6", op: "+", right: "8", result: "14" },
            { kind: "vars", items: [{ name: "rb", value: "14", state: "new" }] },
          ],
        },
        {
          title: "Bottom to left edge: 8 + 4",
          body:
            "Back along a down-right diagonal, now from the left corner to the bottom corner: `down[3][2] - down[1][0] = 12 - 0 = 12`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,0": "active", "2,1": "found" },
            },
            { kind: "calc", left: "8", op: "+", right: "4", result: "12" },
            { kind: "vars", items: [{ name: "bl", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Left to top edge: 4 + 2",
          body:
            "The last edge climbs from the left corner to the top corner: `up[2][1] - up[0][3] = 6 - 0 = 6`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,0": "active", "0,1": "found" },
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "lt", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Corners were counted twice",
          body:
            "`8 + 14 + 12 + 6 = 40` counts each corner twice - once at the end of one edge and once at the start of the next.\n\nThe four corners are `2 + 6 + 8 + 4 = 20`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,1": "active", "1,2": "active", "2,1": "active", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "edges", value: "8 + 14 + 12 + 6 = 40" },
                { name: "corners", value: "20" },
              ],
            },
          ],
        },
        {
          title: "Border = 40 − 20 = 20",
          body:
            "Subtract the duplicated corners and add the result to the set: `40 - 20 = 20`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "40", op: "−", right: "20", result: "20", verdict: "match", verdictText: "true border sum" },
            { kind: "vars", items: [{ name: "sums", value: "{1, ..., 9, 20}", state: "new" }] },
          ],
        },
        {
          title: "Answer: [20, 9, 8]",
          body:
            "After every center and radius, sort the distinct sums descending and keep three. The diamond gives 20, and single cells give 9 and 8.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[20, 9, 8]",
              sub: "O(m · n · min(m, n)) with O(m · n) prefix tables",
            },
          ],
        },
      ],
    },
  ],
};
