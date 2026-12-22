import type { Lesson } from "../../lib/types";

export const largestSubmatrixWithRearrangements: Lesson = {
  question: 1727,
  statement:
    "Given an `m x n` binary matrix, you may rearrange its columns in any order. Return the area of the largest submatrix made entirely of 1s after the best rearrangement.",
  example: {
    input: "matrix = [[0,0,1],[1,1,1],[1,0,1]]",
    output: "4",
    explanation:
      "Rows 1-2 have 1s in columns 0 and 2; bringing those two columns together gives a 2 x 2 submatrix of 1s.",
  },
  tags: ["Array", "Matrix", "Sorting"],
  approaches: [
    {
      id: "row-pairs",
      name: "Brute force row pairs",
      tagline: "Try every range of rows and count the columns that are 1 in all of them.",
      time: "O(m² · n)",
      space: "O(n)",
      pseudocode: [
        "m, n = shape of matrix",
        "best = 0",
        "for top in 0..m-1:",
        "    ones = [1] * n            # columns still all 1 from top down",
        "    for bottom in top..m-1:",
        "        ones[c] &= matrix[bottom][c] for each c",
        "        width = number of 1s in ones",
        "        best = max(best, width * (bottom - top + 1))",
        "return best",
      ],
      code: `def largest_submatrix(matrix):
    m, n = len(matrix), len(matrix[0])
    best = 0
    for top in range(m):
        ones = [1] * n
        for bottom in range(top, m):
            for c in range(n):
                ones[c] &= matrix[bottom][c]
            width = sum(ones)
            best = max(best, width * (bottom - top + 1))
    return best`,
      steps: [
        {
          title: "Pick a top row, track live columns",
          body:
            "Any submatrix spans a contiguous range of rows `top..bottom`. For a fixed range, a column can join only if it is 1 in every one of those rows.\n\nStart with `top = 0` and `ones = [1, 1, 1]` - every column is still a candidate. `best = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "ones", values: [1, 1, 1] },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "bottom = 0: AND row 0",
          body:
            "Take row 0 into account: `ones[c] &= matrix[0][c]`, so `[1, 1, 1]` becomes `[0, 0, 1]`.\n\nOnly column 2 survives, so `width = 1` and the area is `1 · 1 = 1` - the first candidate.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "found" },
            },
            {
              kind: "array",
              label: "ones",
              values: [0, 0, 1],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "bottom = 1: extend down",
          body:
            "Keep `top = 0` and move `bottom` to 1. Row 1 is `[1, 1, 1]`, so the AND leaves `ones = [0, 0, 1]` unchanged.\n\nThe range is now 2 rows tall: area `1 · 2 = 2`, and `best` becomes 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "found",
                "1,0": "out",
                "1,1": "out",
                "1,2": "found",
              },
            },
            {
              kind: "array",
              label: "ones",
              values: [0, 0, 1],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "height", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "bottom = 2: three rows tall",
          body:
            "Row 2 is `[1, 0, 1]`, so `ones` stays `[0, 0, 1]` - still one column. Area `1 · 3 = 3`, `best = 3`.\n\nWith `top = 0` exhausted, restart one row lower.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "found",
                "1,0": "out",
                "1,1": "out",
                "1,2": "found",
                "2,0": "out",
                "2,1": "out",
                "2,2": "found",
              },
            },
            {
              kind: "array",
              label: "ones",
              values: [0, 0, 1],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "height", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "top = 1: reset ones",
          body:
            "A new `top` resets `ones = [1, 1, 1]` and `bottom` starts at 1. Row 1 is all 1s, so all three columns survive: `width = 3`, area `3 · 1 = 3`.\n\nIt ties the best, so `best` stays 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "array",
              label: "ones",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "3", op: "×", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "top", value: "1" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "top = 1, bottom = 2 → area 4",
          body:
            "And row 2: `[1, 1, 1] & [1, 0, 1] = [1, 0, 1]`, so `width = 2`.\n\nThe range is 2 rows tall: `2 · 2 = 4`, a new best.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: {
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "out",
                "2,2": "found",
              },
            },
            {
              kind: "array",
              label: "ones",
              values: [1, 0, 1],
              states: { 0: "found", 1: "out", 2: "found" },
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "height", value: "2" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "top = 2: last chance",
          body:
            "Only row 2 remains: `ones = [1, 0, 1]`, `width = 2`, area `2 · 1 = 2`. Not better than 4.\n\nEvery row range has now been checked.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ones",
              values: [1, 0, 1],
              states: { 0: "found", 1: "out", 2: "found" },
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "height", value: "1" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The best submatrix has height 2 and width 2, for an area of 4.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "height 2 × width 2",
            },
          ],
        },
      ],
    },
    {
      id: "heights-sort",
      name: "Column heights + sort",
      tagline: "Turn each cell into a tower height, then sort every row so wide and tall line up.",
      time: "O(m · n log n)",
      space: "O(1) extra",
      pseudocode: [
        "m, n = shape of matrix",
        "for c in 0..n-1:",
        "    h = 0",
        "    for r in 0..m-1:",
        "        h = h + 1 if matrix[r][c] == 1 else 0",
        "        matrix[r][c] = h",
        "best = 0",
        "for row in matrix:",
        "    row.sort()",
        "    for c in 0..n-1:",
        "        best = max(best, (n - c) * row[c])",
        "return best",
      ],
      code: `def largest_submatrix(matrix):
    m, n = len(matrix), len(matrix[0])
    for c in range(n):
        h = 0
        for r in range(m):
            h = h + 1 if matrix[r][c] == 1 else 0
            matrix[r][c] = h
    best = 0
    for row in matrix:
        row.sort()
        for c in range(n):
            best = max(best, (n - c) * row[c])
    return best`,
      steps: [
        {
          title: "Column 0: heights 0, 1, 2",
          body:
            "First pass: replace every cell with the number of consecutive 1s ending there, counting upwards. Column 0 reads `0, 1, 1` from top to bottom: the 0 resets, then two 1s build heights `0, 1, 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix becomes heights",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [2, 0, 1],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active" },
              caption: "column 0 has been rewritten in place",
            },
            { kind: "vars", items: [{ name: "h", value: "2" }] },
          ],
        },
        {
          title: "Column 1: 0, 1, 0",
          body:
            "Down column 1 the values are `0, 1, 0`: the middle cell sees one 1 above it, while the bottom cell sits under a 0 and resets to 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix becomes heights",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [2, 0, 1],
              ],
              states: { "0,1": "visited", "1,1": "visited", "2,1": "active" },
            },
            { kind: "vars", items: [{ name: "h", value: "0" }] },
          ],
        },
        {
          title: "Column 2: 1, 2, 3",
          body:
            "Column 2 is all 1s, so the heights just grow: `1, 2, 3`. The matrix is now a grid of column heights.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix becomes heights",
              rows: [
                [0, 0, 1],
                [1, 1, 2],
                [2, 0, 3],
              ],
              states: { "0,2": "visited", "1,2": "visited", "2,2": "active" },
            },
            { kind: "vars", items: [{ name: "h", value: "3" }] },
          ],
        },
        {
          title: "Sort row 0: [0, 0, 1]",
          body:
            "Sort every row ascending. After sorting, every column from `c` to `n - 1` is at least `row[c]` tall, so a suffix of width `n - c` fits under height `row[c]`.\n\nRow 0 is `[0, 0, 1]` - sorting changes nothing here.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why sorting is allowed",
            text: "Columns may be reordered freely, so we can always line the tallest heights up together. Sorting is just choosing that order.",
          },
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [0, 0, 1],
                [1, 1, 2],
                [2, 0, 3],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "bars", label: "row 0 sorted", values: [0, 0, 1], caption: "width = n - c: 3, 2, 1" },
          ],
        },
        {
          title: "Score row 0 → best 1",
          body:
            "Try every position: widths 3, 2, 1 against heights 0, 0, 1. The best is `1 · 1 = 1` at the last column.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "row 0 sorted",
              values: [0, 0, 1],
              states: { 2: "found" },
              caption: "width = n - c: 3, 2, 1",
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Row 1 → best 3",
          body:
            "Sorted row 1 is `[1, 1, 2]`. The leftmost position gives width 3 and height 1: area 3.\n\nThe other positions give `2 · 1 = 2` and `1 · 2 = 2`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "row 1 sorted",
              values: [1, 1, 2],
              states: { 0: "found" },
              caption: "width = n - c: 3, 2, 1",
            },
            { kind: "calc", left: "3", op: "×", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Row 2 → best 4",
          body:
            "Sorted row 2 is `[0, 2, 3]`. At `c = 1` the width is 2 and the height is 2: `2 · 2 = 4`.\n\nThe last position gives `1 · 3 = 3`, so 4 is the final answer.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "row 2 sorted",
              values: [0, 2, 3],
              states: { 1: "found" },
              caption: "width = n - c: 3, 2, 1",
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The best area seen while scanning the sorted rows is 4.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(m · n log n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "heights-counting",
      name: "Column heights + counting sort",
      tagline: "Heights are small integers, so bucket them instead of sorting: linear time.",
      time: "O(m · n)",
      space: "O(n + m)",
      pseudocode: [
        "m, n = shape of matrix",
        "heights = [0] * n",
        "best = 0",
        "for row in matrix:",
        "    for c in 0..n-1:",
        "        heights[c] = heights[c] + 1 if row[c] == 1 else 0",
        "    freq = [0] * (m + 1)",
        "    for h in heights: freq[h] += 1",
        "    width = 0",
        "    for h from m down to 1:",
        "        width += freq[h]",
        "        best = max(best, width * h)",
        "return best",
      ],
      code: `def largest_submatrix(matrix):
    m, n = len(matrix), len(matrix[0])
    heights = [0] * n
    best = 0
    for row in matrix:
        for c in range(n):
            heights[c] = heights[c] + 1 if row[c] == 1 else 0
        freq = [0] * (m + 1)
        for h in heights:
            freq[h] += 1
        width = 0
        for h in range(m, 0, -1):
            width += freq[h]
            best = max(best, width * h)
    return best`,
      steps: [
        {
          title: "Row 0 → heights [0, 0, 1]",
          body:
            "Keep a separate `heights` array instead of rewriting the matrix. For row 0 = `[0, 0, 1]`: a 1 grows its column's height, a 0 resets it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "heights",
              values: [0, 0, 1],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Bucket row 0 → best 1",
          body:
            "Bucket the heights by value: two columns at height 0, one at height 1.\n\nSweep from the tallest height down, adding buckets: at `h = 1` there is 1 column of height at least 1, so area `1 · 1 = 1`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "freq (height → columns)",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 1 → heights [1, 1, 2]",
          body:
            "Row 1 is `[1, 1, 1]`: every height grows by 1, so `heights` becomes `[1, 1, 2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "heights",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
          ],
        },
        {
          title: "Bucket row 1 → best 3",
          body:
            "Buckets: two columns at height 1, one at height 2.\n\nSweep: `h = 2` gives width 1, area 2. Then `h = 1` adds two more columns - width 3, area `3 · 1 = 3`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "freq (height → columns)",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 2 → heights [2, 0, 3]",
          body:
            "Row 2 is `[1, 0, 1]`: column 0 grows `1 → 2`, column 1 resets to 0, column 2 grows `2 → 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 1],
                [1, 1, 1],
                [1, 0, 1],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "array",
              label: "heights",
              values: [2, 0, 3],
              states: { 0: "visited", 1: "out", 2: "found" },
            },
          ],
        },
        {
          title: "Bucket row 2 → best 4",
          body:
            "Buckets: `0 → 1`, `2 → 1`, `3 → 1`.\n\nSweep: `h = 3` gives width 1, area 3; `h = 2` gives width 2, area `2 · 2 = 4`; `h = 1` gives width 2, area 2. Best is 4.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "freq (height → columns)",
              entries: [
                { key: "0", value: "1" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "2" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "No sort needed: each row costs O(n) to bucket plus O(m) to sweep, for O(m · n) overall.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(m · n) time · O(n + m) space",
            },
          ],
        },
      ],
    },
  ],
};
