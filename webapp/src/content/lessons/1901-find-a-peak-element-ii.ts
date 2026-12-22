import type { Lesson } from "../../lib/types";

export const findAPeakElementII: Lesson = {
  question: 1901,
  statement:
    "A **peak** in a 2D grid is a cell that is strictly greater than all of its orthogonal neighbours (up, down, left and right). Given an `m x n` matrix `mat` where no two adjacent cells are equal, return the `[row, col]` index of any peak. Border cells only compare against the neighbours that exist.",
  example: {
    input: "mat = [[10,20,15],[21,30,14],[7,16,32]]",
    output: "[1,1]",
    explanation:
      "30 at [1,1] beats 20, 16, 21 and 14. 32 at [2,2] is also a peak, so [2,2] is accepted too.",
  },
  tags: ["Array", "Binary Search", "Matrix"],
  approaches: [
    {
      id: "scan-every-cell",
      name: "Scan every cell",
      tagline: "Test each cell against its neighbours; the first one that beats them all is a peak.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "for each cell (r, c) in the grid:",
        "    peak = True",
        "    for each in-bounds neighbour (nr, nc):",
        "        if mat[nr][nc] > mat[r][c]: peak = False",
        "    if peak: return [r, c]",
      ],
      code: `def find_peak_grid(mat):
    m, n = len(mat), len(mat[0])
    for r in range(m):
        for c in range(n):
            peak = True
            for nr, nc in ((r-1,c), (r+1,c), (r,c-1), (r,c+1)):
                if 0 <= nr < m and 0 <= nc < n and mat[nr][nc] > mat[r][c]:
                    peak = False
            if peak:
                return [r, c]`,
      steps: [
        {
          title: "Every cell gets a turn",
          body:
            "A peak only has to beat the neighbours that exist: a corner compares against two cells, an edge against three, an interior cell against four. No two adjacent cells are equal, so every comparison is strict.\n\nThe plan is the most literal one: visit cells row by row and keep the first that passes.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              caption: "3 x 3 grid - rows top to bottom",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Check (0,0) = 10",
          body:
            "Top-left corner: only the right neighbour 20 and the bottom neighbour 21 exist. The tallest of them is 21.\n\n21 > 10, so 10 is not a peak - keep scanning.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
              caption: "cell (0,0) = 10 vs neighbours 20, 21",
            },
            {
              kind: "calc",
              label: "tallest neighbour > cell",
              left: "21",
              op: ">",
              right: "10",
              result: "True",
              verdictText: "not a peak → next cell",
            },
          ],
        },
        {
          title: "Check (0,1) = 20",
          body:
            "Top edge, three neighbours: 10 on the left, 15 on the right and 30 below. The tallest is 30.\n\n30 > 20, so this cell fails too.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,1": "active", "0,0": "compare", "0,2": "compare", "1,1": "compare" },
              caption: "cell (0,1) = 20 vs neighbours 10, 15, 30",
            },
            {
              kind: "calc",
              label: "tallest neighbour > cell",
              left: "30",
              op: ">",
              right: "20",
              result: "True",
              verdictText: "not a peak → next cell",
            },
          ],
        },
        {
          title: "Check (0,2) = 15",
          body:
            "Top-right corner: neighbours 20 on the left and 14 below. The tallest is 20.\n\n20 > 15 - still no peak.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,2": "active", "0,1": "compare", "1,2": "compare" },
              caption: "cell (0,2) = 15 vs neighbours 20, 14",
            },
            {
              kind: "calc",
              label: "tallest neighbour > cell",
              left: "20",
              op: ">",
              right: "15",
              result: "True",
              verdictText: "not a peak → next cell",
            },
          ],
        },
        {
          title: "Check (1,0) = 21",
          body:
            "Left edge: neighbours 10 above, 7 below and 30 to the right. The tallest is 30.\n\n30 > 21 - rejected.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "1,0": "active", "0,0": "compare", "2,0": "compare", "1,1": "compare" },
              caption: "cell (1,0) = 21 vs neighbours 10, 7, 30",
            },
            {
              kind: "calc",
              label: "tallest neighbour > cell",
              left: "30",
              op: ">",
              right: "21",
              result: "True",
              verdictText: "not a peak → next cell",
            },
          ],
        },
        {
          title: "Check (1,1) = 30",
          body:
            "Centre cell, four neighbours: 20 above, 16 below, 21 on the left and 14 on the right. The tallest is 21.\n\n21 > 30 is **False** - nothing beats 30, so `peak` stays True.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: {
                "1,1": "active",
                "0,1": "compare",
                "2,1": "compare",
                "1,0": "compare",
                "1,2": "compare",
              },
              caption: "cell (1,1) = 30 vs neighbours 20, 16, 21, 14",
            },
            {
              kind: "calc",
              label: "tallest neighbour > cell",
              left: "21",
              op: ">",
              right: "30",
              result: "False",
              verdictText: "30 is a peak",
            },
          ],
        },
        {
          title: "Return [1,1]",
          body:
            "The first passing cell is returned immediately: `[1,1]`.\n\nIn the worst case every cell is checked, which is why this costs O(m·n).",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "1,1": "found" },
              caption: "30 at row 1, column 1",
            },
            { kind: "answer", label: "return", value: "[1,1]", sub: "O(m·n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "climb-to-a-peak",
      name: "Climb to a peak",
      tagline: "Start anywhere and always step onto a taller neighbour - the walk can only stop on a peak.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "r, c = 0, 0",
        "while True:",
        "    best = the tallest in-bounds neighbour, or (r, c)",
        "    if best is taller than mat[r][c]:",
        "        r, c = best",
        "    else:",
        "        return [r, c]",
      ],
      code: `def find_peak_grid(mat):
    m, n = len(mat), len(mat[0])
    r, c = 0, 0
    while True:
        best = (r, c)
        for nr, nc in ((r-1,c), (r+1,c), (r,c-1), (r,c+1)):
            if 0 <= nr < m and 0 <= nc < n:
                if mat[nr][nc] > mat[best[0]][best[1]]:
                    best = (nr, nc)
        if best == (r, c):
            return [r, c]
        r, c = best`,
      steps: [
        {
          title: "Start in the top-left corner",
          body:
            "Instead of testing every cell, walk. Stand on a cell, look at its neighbours, and step onto the tallest one whenever it beats the current cell.\n\nEvery step strictly increases the value, so the walk can never loop - it must stop, and it can only stop on a peak.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,0": "active" },
              caption: "current cell (0,0) = 10",
            },
            { kind: "vars", items: [{ name: "r, c", value: "0, 0" }] },
          ],
        },
        {
          title: "Look around (0,0): 20 and 21",
          body:
            "Only two neighbours exist in the corner: 20 to the right and 21 below. Gather them first - the tallest neighbour is 21 at (1,0).\n\nNothing is decided yet; we have only collected the candidates.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
              caption: "neighbours of (0,0): 20, 21",
            },
            { kind: "vars", items: [{ name: "tallest neighbour", value: "21 at (1,0)" }] },
          ],
        },
        {
          title: "21 > 10 → step down",
          body:
            "The tallest neighbour beats the current cell, so move there: `r, c = (1, 0)`.\n\nThe old cell is left behind - the walk never needs it again.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,0": "visited", "1,0": "active" },
              caption: "moved to (1,0) = 21",
            },
            { kind: "calc", left: "21", op: ">", right: "10", result: "True", verdictText: "move to (1,0)" },
          ],
        },
        {
          title: "Look around (1,0): 10, 7, 30",
          body:
            "From the left edge there are three neighbours: 10 above, 7 below and 30 to the right. The tallest is 30 at (1,1).",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "1,0": "active", "0,0": "visited", "2,0": "compare", "1,1": "compare" },
              caption: "neighbours of (1,0): 10, 7, 30",
            },
            { kind: "vars", items: [{ name: "tallest neighbour", value: "30 at (1,1)" }] },
          ],
        },
        {
          title: "30 > 21 → step right",
          body:
            "30 beats 21, so the walk moves to (1,1). Two steps so far, and the value has climbed 10 → 21 → 30.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "active" },
              caption: "moved to (1,1) = 30",
            },
            { kind: "calc", left: "30", op: ">", right: "21", result: "True", verdictText: "move to (1,1)" },
          ],
        },
        {
          title: "Look around (1,1): 20, 14, 21, 16",
          body:
            "All four neighbours are now in play. The tallest is 21 on the left - but 21 is smaller than 30.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: {
                "1,1": "active",
                "0,1": "compare",
                "2,1": "compare",
                "1,0": "visited",
                "1,2": "compare",
              },
              caption: "neighbours of (1,1): 20, 14, 21, 16",
            },
            { kind: "vars", items: [{ name: "tallest neighbour", value: "21 at (1,0)" }] },
          ],
        },
        {
          title: "No taller neighbour → return [1,1]",
          body:
            "The comparison fails, so the current cell is a peak: `[1,1]`.\n\nWorst case the walk visits every cell once, so it is O(m·n) - usually much faster, but not guaranteed.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "1,1": "found" },
              caption: "30 is taller than all four neighbours",
            },
            {
              kind: "calc",
              left: "21",
              op: ">",
              right: "30",
              result: "False",
              verdictText: "stop - 30 is a peak",
            },
            { kind: "answer", label: "return", value: "[1,1]", sub: "O(m·n) worst case · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-columns",
      name: "Binary search the columns",
      tagline: "Take the middle column, find its tallest cell, and follow uphill - one half of the columns can always be discarded.",
      time: "O(m log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "while left < right:",
        "    mid = (left + right) // 2",
        "    r = row of the tallest cell in column mid",
        "    if mat[r][mid + 1] > mat[r][mid]: left = mid + 1",
        "    elif mat[r][mid - 1] > mat[r][mid]: right = mid - 1",
        "    else: return [r, mid]",
        "return [row of the tallest cell in column left, left]",
      ],
      code: `def find_peak_grid(mat):
    m, n = len(mat), len(mat[0])
    left, right = 0, n - 1
    while left < right:
        mid = (left + right) // 2
        r = max(range(m), key=lambda i: mat[i][mid])
        if mat[r][mid + 1] > mat[r][mid]:
            left = mid + 1
        elif mid > 0 and mat[r][mid - 1] > mat[r][mid]:
            right = mid - 1
        else:
            return [r, mid]
    r = max(range(m), key=lambda i: mat[i][left])
    return [r, left]`,
      steps: [
        {
          title: "Search columns 0..2",
          body:
            "The grid has 3 columns. Keep a window `left..right` that is guaranteed to contain a peak and halve it each round.\n\nStart with the full range.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              caption: "columns 0..2 are still in play",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 2) // 2 = 1",
          body: "Take the middle column. Everything interesting happens inside it next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
              caption: "mid column = 1",
            },
            {
              kind: "calc",
              label: "mid = (left + right) // 2",
              left: "(0 + 2)",
              op: "//",
              right: "2",
              result: "1",
            },
          ],
        },
        {
          title: "Tallest in column 1: 30",
          body:
            "Scan the column top to bottom: 20, 30, 16. The maximum is 30 at row 1 - the only cell we need to compare horizontally.\n\nA column maximum is automatically taller than its vertical neighbours.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "0,1": "compare", "1,1": "active", "2,1": "compare" },
              caption: "column 1 = [20, 30, 16]",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "max", value: "30", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Right neighbour: 14 > 30?",
          body:
            "Compare 30 with the cell on its right, 14. If the right side were taller, some peak would have to exist over there and we could throw this half away.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "1,1": "active", "1,2": "compare" },
              caption: "right neighbour of 30 is 14",
            },
            { kind: "calc", left: "14", op: ">", right: "30", result: "False", verdictText: "right side is lower" },
          ],
        },
        {
          title: "Left neighbour: 21 > 30?",
          body: "Same check on the left: 21 is also smaller. Neither horizontal neighbour beats 30.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "1,1": "active", "1,0": "compare" },
              caption: "left neighbour of 30 is 21",
            },
            { kind: "calc", left: "21", op: ">", right: "30", result: "False", verdictText: "left side is lower" },
          ],
        },
        {
          title: "Both sides lower → return [1,1]",
          body:
            "30 beats its vertical neighbours (it is the column maximum) and now both horizontal ones - it is a peak, so return `[r, mid] = [1,1]`.\n\nHad one side been taller, the search would jump into that half and repeat. Each round halves the columns, giving O(m log n) overall.",
          pseudoLine: 7,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the discarded half is safe",
            text: "If the right neighbour is taller, the tallest cell of the right half is a peak there: it beats everything inside the half, and its left neighbour is at most the middle column's maximum. So one half always contains a peak.",
          },
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [10, 20, 15],
                [21, 30, 14],
                [7, 16, 32],
              ],
              states: { "1,1": "found" },
              caption: "30 at (1,1) is a peak",
            },
            { kind: "answer", label: "return", value: "[1,1]", sub: "O(m log n) · binary search over columns" },
          ],
        },
      ],
    },
  ],
};
