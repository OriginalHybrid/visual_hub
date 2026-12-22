import type { Lesson } from "../../lib/types";

const GRID = [
  [4, 3, 2, -1],
  [3, 2, 1, -1],
  [1, 1, -1, -2],
  [-1, -1, -2, -3],
];

export const countNegativeNumbersInASortedMatrix: Lesson = {
  question: 1351,
  statement:
    "Given an `m x n` matrix `grid` that is sorted in non-increasing order both row-wise and column-wise, return the number of negative numbers in `grid`.",
  example: {
    input: "grid = [[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]",
    output: "8",
    explanation: "The four rows contain 1, 1, 2 and 4 negatives → 8 in total.",
  },
  tags: ["Array", "Binary Search", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Test every cell and count the ones below zero. The sorting is ignored entirely.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for row in grid:",
        "    for value in row:",
        "        if value < 0:",
        "            count += 1",
        "return count",
      ],
      code: `def count_negatives(grid):
    count = 0
    for row in grid:
        for value in row:
            if value < 0:
                count += 1
    return count`,
      steps: [
        {
          title: "Count starts at 0",
          body:
            "The most literal solution: visit every cell and bump a counter whenever the value is negative.\n\nThe matrix has 4 × 4 = **16 cells**, so this plan does 16 comparisons no matter what the ordering guarantees.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "start at the top-left cell",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "cells", value: "16" }] },
          ],
        },
        {
          title: "Row 0, first cell: 4 < 0",
          body:
            "Read `grid[0][0] = 4` and compare it with 0. It is positive, so the counter stays put.\n\nThe next two cells, 3 and 2, fail the same test - nothing is counted yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "compare" },
            },
            { kind: "calc", left: "4", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "Row 0 ends with -1",
          body:
            "The last cell of row 0 is `-1`: `-1 < 0` is True, so `count` becomes 1.\n\nRow 0 contributed exactly one negative.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "compare" },
            },
            {
              kind: "calc",
              left: "−1",
              op: "<",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "negative → count it",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Row 1: one more negative",
          body:
            "Row 1 is `[3, 2, 1, -1]` - again only the final cell is negative, so `count = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "compare",
              },
            },
            {
              kind: "calc",
              left: "−1",
              op: "<",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "count it",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Row 2: two negatives",
          body:
            "Row 2 is `[1, 1, -1, -2]`: the last two cells are both negative (`-1 < 0` and `-2 < 0`), so the counter jumps by two to 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "compare",
                "2,3": "compare",
              },
            },
            {
              kind: "calc",
              left: "−2",
              op: "<",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "the second negative of this row",
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Row 3: all four negative",
          body:
            "The last row `[-1, -1, -2, -3]` is entirely negative, adding four → `count = 8`.\n\nEvery one of the 16 cells has now been tested exactly once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "3,0": "compare",
                "3,1": "compare",
                "3,2": "compare",
                "3,3": "compare",
              },
            },
            { kind: "vars", items: [{ name: "count", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "Both loops are finished, so return `count = 8`.\n\nCorrect - but the sorted rows and columns were never used. A 1000 × 1000 matrix would cost a million comparisons.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID },
            { kind: "answer", label: "return", value: "8", sub: "all 16 cells tested · O(m·n)" },
          ],
        },
      ],
    },
    {
      id: "binary-search-each-row",
      name: "Binary search each row",
      tagline: "Each row is sorted, so binary search it for the first negative instead of scanning it.",
      time: "O(m log n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for row in grid:",
        "    lo, hi = 0, len(row)",
        "    while lo < hi:",
        "        mid = (lo + hi) // 2",
        "        if row[mid] < 0:",
        "            hi = mid",
        "        else:",
        "            lo = mid + 1",
        "    total += len(row) - lo",
        "return total",
      ],
      code: `def count_negatives(grid):
    total = 0
    n = len(grid[0])
    for row in grid:
        lo, hi = 0, n
        while lo < hi:
            mid = (lo + hi) // 2
            if row[mid] < 0:
                hi = mid
            else:
                lo = mid + 1
        total += n - lo
    return total`,
      steps: [
        {
          title: "Each row hides one boundary",
          body:
            "A row like `[4, 3, 2, -1]` is sorted descending, so all non-negatives come first and all negatives after. The row's answer is simply `n - (index of the first negative)`.\n\nInstead of scanning, binary search for that index: `lo` is the candidate answer and `hi` is an exclusive upper bound. Start with the window `[0, 4)` on row 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "searching row 0 first",
            },
            {
              kind: "array",
              label: "row 0",
              values: GRID[0],
              window: { from: 0, to: 3 },
              pointers: [{ name: "lo", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "4" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body:
            "Probe the middle of the window. `(0 + 4) // 2 = 2`, so look at `row[2] = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: GRID[0],
              window: { from: 0, to: 3 },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 4)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "2 < 0 is False → lo = 3",
          body:
            "`row[2] = 2` is not negative, so the first negative must be strictly to the right: `lo = mid + 1 = 3`.\n\nIndices 0, 1 and 2 are all non-negative and can be skipped forever.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: GRID[0],
              states: { 0: "out", 1: "out", 2: "out" },
              window: { from: 3, to: 3 },
              pointers: [{ name: "lo", index: 3 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "not negative - search the right half",
            },
          ],
        },
        {
          title: "mid = (3 + 4) // 2 = 3",
          body:
            "The window `[3, 4)` holds a single candidate. `(3 + 4) // 2 = 3`, so probe `row[3] = -1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: GRID[0],
              states: { 0: "out", 1: "out", 2: "out" },
              window: { from: 3, to: 3 },
              pointers: [
                { name: "lo", index: 3 },
                { name: "mid", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "(3 + 4)", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "-1 < 0 is True → hi = 3",
          body:
            "A negative at `mid` means the first negative is at `mid` or earlier: `hi = mid = 3`.\n\nNow `lo == hi == 3` - the loop ends and 3 is the boundary.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: GRID[0],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              window: { from: 3, to: 3 },
              pointers: [{ name: "mid", index: 3, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "−1",
              op: "<",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "negative - keep it in the window",
            },
            { kind: "vars", items: [{ name: "lo = hi", value: "3" }] },
          ],
        },
        {
          title: "Row 0 adds 4 - 3 = 1",
          body:
            "The boundary is index 3, so cells 3..3 are negative: `n - lo = 4 - 3 = 1`.\n\n`total` becomes 1. Two probes instead of four comparisons.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: GRID[0],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "calc", label: "n - lo", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Row 1: boundary again at 3",
          body:
            "Row 1 is `[3, 2, 1, -1]`: `mid = 2` gives 1 → `lo = 3`, then `mid = 3` gives -1 → `hi = 3`. Adds `4 - 3 = 1`, so `total = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "found", "1,3": "found" },
              caption: "two rows done, two negatives counted",
            },
            {
              kind: "array",
              label: "row 1",
              values: GRID[1],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Row 2: boundary at 2",
          body:
            "Row 2 is `[1, 1, -1, -2]`. First probe `mid = 2` → -1 is negative → `hi = 2`. Second probe `mid = 1` → 1 is not → `lo = 2`.\n\nBoundary 2 → `4 - 2 = 2` negatives, `total = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "found", "1,3": "found", "2,2": "found", "2,3": "found" },
            },
            {
              kind: "array",
              label: "row 2",
              values: GRID[2],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
            },
            { kind: "calc", label: "n - lo", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Row 3: boundary at 0",
          body:
            "Row 3 is all negative, so every probe sends `hi` left: 2 → 1 → 0. The boundary is 0 and `4 - 0 = 4` is added.\n\n`total = 4 + 4 = 8` - each row cost at most log₂4 = 2 probes.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,3": "found",
                "1,3": "found",
                "2,2": "found",
                "2,3": "found",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
                "3,3": "found",
              },
            },
            { kind: "calc", label: "n - lo", left: "4", op: "−", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "All rows processed, return `total = 8`.\n\n`m` rows × `log n` probes each - much better than `m·n`, but the columns' ordering is still unused.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID },
            { kind: "answer", label: "return", value: "8", sub: "O(m log n) · at most 2 probes per row" },
          ],
        },
      ],
    },
    {
      id: "staircase",
      name: "Staircase from the top-right",
      tagline: "Start at the top-right corner: each test discards a whole row or column, so one walk counts everything.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "n = len(grid[0])",
        "count = 0",
        "c = n - 1",
        "for row in grid:",
        "    while c >= 0 and row[c] < 0:",
        "        c -= 1",
        "    count += n - 1 - c",
        "return count",
      ],
      code: `def count_negatives(grid):
    n = len(grid[0])
    count = 0
    c = n - 1
    for row in grid:
        while c >= 0 and row[c] < 0:
            c -= 1
        count += n - 1 - c
    return count`,
      steps: [
        {
          title: "Start at the top-right corner",
          body:
            "Stand on column `c = 3` of the first row. Two consequences of the sorting: everything **to the left** in a row is ≥ this value (rows are descending), and everything **below** in a column is ≤ this value (columns are descending).\n\nThe plan: find the last non-negative column. Every column right of it is negative in this row - and in every row below.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "active" },
              caption: "left is larger, down is smaller",
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "grid[0][3] = -1 → move left",
          body:
            "Test `row[c] = -1`: `-1 < 0` is True, so this cell is negative and so is everything below it in column 3.\n\nShrink: `c = 2`. Column 3 will never be tested again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "compare" },
            },
            {
              kind: "calc",
              left: "−1",
              op: "<",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "negative → c = 2",
            },
          ],
        },
        {
          title: "grid[0][2] = 2 → stop",
          body:
            "Now `row[2] = 2`: `2 < 0` is False. This is the last non-negative cell of row 0, so columns 3..3 are the row's negatives.\n\nThe while loop exits without changing `c`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "out", "0,2": "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "non-negative → stop shrinking",
            },
          ],
        },
        {
          title: "Row 0 adds 1 → count = 1",
          body:
            "Row 0 has `n - 1 - c = 4 - 1 - 2 = 1` negative at column 3.\n\n`count` becomes 1, and the counted cell is marked.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "found", "0,2": "compare" },
            },
            { kind: "calc", label: "n - 1 - c", left: "4 − 1", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }, { name: "c", value: "2" }] },
          ],
        },
        {
          title: "Row 1: 1 < 0 is False",
          body:
            "Next row starts at the same `c = 2`. `grid[1][2] = 1` is not negative, so nothing shrinks.\n\nRow 1 adds `4 - 1 - 2 = 1` as well - column 3 is negative here too, guaranteed by the column ordering, even though we never read it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "found", "1,2": "compare" },
            },
            { kind: "calc", left: "1", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "Row 1 adds 1 → count = 2",
          body:
            "`count += 4 - 1 - 2 = 1`, so `count = 2`.\n\nNotice how cheap a row is when `c` does not move: one comparison.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "found", "1,3": "found", "1,2": "compare" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }, { name: "c", value: "2" }] },
          ],
        },
        {
          title: "Row 2: grid[2][2] = -1 → c = 1",
          body:
            "`-1 < 0` is True again, so column 2 is discarded: `c = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "found", "1,3": "found", "2,2": "compare" },
            },
            {
              kind: "calc",
              left: "−1",
              op: "<",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "negative → c = 1",
            },
          ],
        },
        {
          title: "Row 2: grid[2][1] = 1 → stop",
          body:
            "`1 < 0` is False - the boundary of row 2 is column 2.\n\nRow 2 contributes `4 - 1 - 1 = 2` negatives.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "found", "1,3": "found", "2,2": "out", "2,1": "compare" },
            },
            { kind: "calc", left: "1", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "Row 2 adds 2 → count = 4",
          body: "`count = 2 + 2 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,3": "found", "1,3": "found", "2,2": "found", "2,3": "found", "2,1": "compare" },
            },
            { kind: "calc", label: "n - 1 - c", left: "4 − 1", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "active" }, { name: "c", value: "1" }] },
          ],
        },
        {
          title: "Row 3: grid[3][1] = -1 → c = 0",
          body: "The last row is mostly negative, so `c` keeps shrinking: `-1 < 0` → `c = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,3": "found",
                "1,3": "found",
                "2,2": "found",
                "2,3": "found",
                "3,1": "compare",
              },
            },
            { kind: "calc", left: "−1", op: "<", right: "0", result: "True", verdict: "match", verdictText: "c = 0" },
          ],
        },
        {
          title: "Row 3: grid[3][0] = -1 → c = -1",
          body:
            "Still negative → `c = -1`. Now the while condition `c >= 0` fails on the next check (short-circuit: `row[c]` is never read), so the loop ends.\n\nEvery column of row 3 is negative.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,3": "found",
                "1,3": "found",
                "2,2": "found",
                "2,3": "found",
                "3,0": "compare",
                "3,1": "out",
              },
            },
            { kind: "calc", left: "−1", op: "<", right: "0", result: "True", verdict: "match", verdictText: "c = -1 · loop ends" },
          ],
        },
        {
          title: "Row 3 adds 4 → return 8",
          body:
            "`n - 1 - c = 4 - 1 - (-1) = 4`, so `count = 4 + 4 = 8`.\n\nThe final picture is the proof: every counted cell is negative, and `c` only moved left - at most `n` moves plus one visit per row, hence O(m + n).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,3": "found",
                "1,3": "found",
                "2,2": "found",
                "2,3": "found",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
                "3,3": "found",
              },
            },
            { kind: "calc", label: "n - 1 - c", left: "4 − 1", op: "−", right: "(−1)", result: "4" },
            { kind: "answer", label: "return", value: "8", sub: "O(m + n) · c moved 4 times total" },
          ],
        },
      ],
    },
  ],
};
