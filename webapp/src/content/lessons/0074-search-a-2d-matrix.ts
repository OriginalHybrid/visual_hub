import type { Lesson } from "../../lib/types";

export const searchA2DMatrix: Lesson = {
  question: 74,
  statement:
    "You are given an `m x n` integer matrix with two guarantees: every row is sorted left to right, and the first value of each row is greater than the last value of the row above it. Given `target`, return `True` if it appears in the matrix, otherwise `False` - in `O(log(m·n))` time.",
  example: {
    input: "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3",
    output: "True",
    explanation: "3 sits in row 0 at column 1. Searching for 13 would return False.",
  },
  tags: ["Array", "Binary Search", "Matrix"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ignore the ordering and compare every cell, row by row.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "for r in range(m):",
        "    for c in range(n):",
        "        if matrix[r][c] == target:",
        "            return True",
        "return False",
      ],
      code: `def search_matrix(matrix, target):
    for r in range(len(matrix)):
        for c in range(len(matrix[0])):
            if matrix[r][c] == target:
                return True
    return False`,
      steps: [
        {
          title: "Two loops, row by row",
          body:
            "The most literal search: visit every cell in row-major order and compare it with the target.\n\nAt the start `r = 0, c = 0` - the top-left cell.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,0": "active" },
              caption: "start at (0,0)",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 0" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Read matrix[0][0] = 1",
          body:
            "Grab the cell under the cursors. Nothing is decided yet - we only have a value to compare against `target = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,0": "active" },
              caption: "value = matrix[0][0] = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "1" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "1 == 3 is False → keep going",
          body:
            "The comparison fails, so the inner loop moves `c` one step right. Row 0 still has three more cells to try.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,0": "compare" },
            },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "c = 1: next cell in the row",
          body:
            "Only the column cursor changes - `r` stays 0. This is the whole mechanics of a nested loop: the inner index sweeps a row before the outer index moves down.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,0": "visited", "0,1": "active" },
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
          title: "matrix[0][1] = 3 → match",
          body:
            "This time the comparison is `3 == 3`, which is True. The cell is found and the function can return immediately.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,0": "visited", "0,1": "compare" },
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "return True",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The match returns True without looking at the remaining ten cells.\n\nHad no cell matched, both loops would have finished after 3 × 4 = 12 comparisons and returned False. Correct - but the sorted structure was never used.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,0": "visited", "0,1": "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "found at (0, 1) after 2 comparisons" },
          ],
        },
      ],
    },
    {
      id: "staircase",
      name: "Staircase from the top-right",
      tagline: "Start where one neighbour is always smaller and the other always larger, and discard a whole row or column per step.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "r, c = 0, n - 1",
        "while r < m and c >= 0:",
        "    value = matrix[r][c]",
        "    if value == target:",
        "        return True",
        "    if value > target:",
        "        c -= 1",
        "    else:",
        "        r += 1",
        "return False",
      ],
      code: `def search_matrix(matrix, target):
    m, n = len(matrix), len(matrix[0])
    r, c = 0, n - 1
    while r < m and c >= 0:
        value = matrix[r][c]
        if value == target:
            return True
        if value > target:
            c -= 1
        else:
            r += 1
    return False`,
      steps: [
        {
          title: "Start at the top-right corner",
          body:
            "Stand on `(0, 3)`, the largest value of the first row. Two facts follow from the row and column ordering: everything **to the left** is smaller, and everything **below** is larger (the next row starts above this row's last value).\n\nSo every comparison can eliminate a whole direction.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "active" },
              caption: "left is smaller, down is larger",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 3" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Read matrix[0][3] = 7",
          body: "The staircase starts with the corner value. Read it before comparing anything.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "compare" },
              caption: "value = matrix[0][3] = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "7" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "7 > 3: too big",
          body:
            "Compare the corner value with the target: `7 > 3` is True. The target, if present, must be smaller than 7 - so it cannot be anywhere below (values only grow downward).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "compare" },
            },
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "target is smaller - move left",
            },
          ],
        },
        {
          title: "Discard column 3: c = 2",
          body:
            "Since 7 is too large, the entire last column is useless (its values are all ≥ 7 in row 0 and larger below). Drop it and step left.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "out", "0,2": "active" },
              caption: "column 3 is discarded",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 2" },
                { name: "discarded", value: "column 3" },
              ],
            },
          ],
        },
        {
          title: "Read matrix[0][2] = 5",
          body: "Same corner logic in the new column: read the value before deciding anything.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "out", "0,2": "compare" },
              caption: "value = matrix[0][2] = 5",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "5" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "5 > 3: still too big",
          body: "`5 > 3` is True again, so the target cannot be at or below this cell either.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "out", "0,2": "compare" },
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "move left again",
            },
          ],
        },
        {
          title: "Discard column 2: c = 1",
          body: "Two columns gone in two steps - each comparison threw away n cells without looking at them.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "out", "0,2": "out", "0,1": "active" },
              caption: "column 2 is discarded",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 1" },
                { name: "discarded", value: "columns 2 and 3" },
              ],
            },
          ],
        },
        {
          title: "Read matrix[0][1] = 3",
          body: "The next corner value is 3 - exactly the target.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "out", "0,2": "out", "0,1": "compare" },
              caption: "value = matrix[0][1] = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "3" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "3 == 3: found",
          body: "The equality check succeeds, so the function returns True right away.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "out", "0,2": "out", "0,1": "compare" },
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "return True",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Four comparisons instead of twelve. If the staircase walked off the grid (`r = m` or `c < 0`) the loop would end and return False.\n\nWorst case it takes at most m + n steps - one full row plus one full column.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "0,3": "out", "0,2": "out", "0,1": "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(m + n) · 4 comparisons" },
          ],
        },
      ],
    },
    {
      id: "flattened-binary-search",
      name: "Binary search on the flattened index",
      tagline: "Read the matrix row by row and it is one sorted array - binary search it, using mid // n and mid % n as the address.",
      time: "O(log(m·n))",
      space: "O(1)",
      pseudocode: [
        "m, n = rows, cols",
        "lo, hi = 0, m * n - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    row, col = mid // n, mid % n",
        "    value = matrix[row][col]",
        "    if value == target:",
        "        return True",
        "    if value < target:",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return False",
      ],
      code: `def search_matrix(matrix, target):
    m, n = len(matrix), len(matrix[0])
    lo, hi = 0, m * n - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        row, col = divmod(mid, n)
        value = matrix[row][col]
        if value == target:
            return True
        if value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,
      steps: [
        {
          title: "One sorted array in disguise",
          body:
            "Because each row is sorted and each row starts above the previous row's end, reading the matrix row by row gives a fully sorted array of `m·n = 12` values.\n\nIndex `i` maps to the cell `(i // 4, i % 4)` - so a plain binary search over 0..11 works. The labels under the cells show that address.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "flattened (row-major)",
              values: [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60],
              indexLabels: ["0,0", "0,1", "0,2", "0,3", "1,0", "1,1", "1,2", "1,3", "2,0", "2,1", "2,2", "2,3"],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 11, tone: "mint" },
              ],
              caption: "the small label under each cell is its (row, col)",
            },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              caption: "the same 12 values, 3 rows of 4",
            },
            {
              kind: "vars",
              items: [
                { name: "m, n", value: "3, 4" },
                { name: "lo, hi", value: "0, 11" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 11) // 2 = 5",
          body:
            "Binary search always probes the middle of the live range. `(0 + 11) // 2 = 5`.\n\nThe index is not a matrix address yet - it is just a position in the flattened array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "flattened (row-major)",
              values: [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 5, tone: "mint" },
                { name: "hi", index: 11, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "(0 + 11)",
              op: "//",
              right: "2",
              result: "5",
            },
          ],
        },
        {
          title: "Address of index 5: row 1, col 1",
          body:
            "Convert the flat index into a cell with `divmod(mid, n)`. Each full row holds `n = 4` values, so `5 // 4 = 1` says row 1 and `5 % 4 = 1` says column 1.\n\nThe matrix highlight jumps to that cell.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "1,1": "active" },
              caption: "index 5 → (1, 1)",
            },
            { kind: "calc", label: "row", left: "5", op: "//", right: "4", result: "1" },
            { kind: "calc", label: "col", left: "5", op: "%", right: "4", result: "1" },
          ],
        },
        {
          title: "matrix[1][1] = 11 vs target 3",
          body:
            "Read the addressed cell. Compare it with 3: `11 < 3` is False, which means 11 is too big.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "1,1": "compare" },
            },
            {
              kind: "calc",
              left: "11",
              op: "<",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "11 is too big - search the left half",
            },
          ],
        },
        {
          title: "hi = mid - 1 = 4",
          body:
            "The target can only be smaller than 11, so every index from 5 to 11 is discarded. The live range shrinks to 0..4.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "flattened (row-major)",
              values: [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60],
              states: { 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 5, tone: "muted" },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "1,1": "out" },
              caption: "row 1, col 1 and everything after it is out",
            },
            {
              kind: "vars",
              items: [
                { name: "lo, hi", value: "0, 4" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2 → (0, 2)",
          body:
            "Probe the middle of the new range: `(0 + 4) // 2 = 2`. Address it: `2 // 4 = 0` and `2 % 4 = 2`, so the cell is `(0, 2)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "flattened (row-major)",
              values: [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60],
              states: { 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 4 },
              ],
            },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "1,1": "out", "0,2": "active" },
              caption: "index 2 → (0, 2)",
            },
            { kind: "calc", label: "row", left: "2", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "col", left: "2", op: "%", right: "4", result: "2" },
          ],
        },
        {
          title: "matrix[0][2] = 5 vs target 3",
          body: "`5 < 3` is False again - 5 is still too big.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "1,1": "out", "0,2": "compare" },
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "discard indices 2..4",
            },
          ],
        },
        {
          title: "hi = 1",
          body: "Discard the upper part of the range: `hi = 2 - 1 = 1`. Only indices 0 and 1 remain - both in row 0.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "flattened (row-major)",
              values: [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60],
              states: { 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "muted" },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo, hi", value: "0, 1" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0 → (0, 0)",
          body:
            "The range has two entries, so integer division picks the left one: `(0 + 1) // 2 = 0`. Its address is `0 // 4 = 0`, `0 % 4 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "flattened (row-major)",
              values: [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60],
              states: { 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 1 },
              ],
            },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "1,1": "out", "0,2": "out", "0,0": "active" },
              caption: "index 0 → (0, 0)",
            },
            { kind: "calc", label: "row", left: "0", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "col", left: "0", op: "%", right: "4", result: "0" },
          ],
        },
        {
          title: "matrix[0][0] = 1 vs target 3",
          body:
            "Now `1 < 3` is True - the value is too small. The target can only be to the right, so the lower half is discarded instead.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "1,1": "out", "0,2": "out", "0,0": "compare" },
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "1 is too small - search the right half",
            },
          ],
        },
        {
          title: "lo = mid + 1 = 1",
          body: "Index 0 is discarded. The live range is the single index 1.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "flattened (row-major)",
              values: [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60],
              states: {
                0: "out",
                2: "out",
                3: "out",
                4: "out",
                5: "out",
                6: "out",
                7: "out",
                8: "out",
                9: "out",
                10: "out",
                11: "out",
              },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 0, tone: "muted" },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo, hi", value: "1, 1" },
              ],
            },
          ],
        },
        {
          title: "mid = 1 → (0, 1): 3 == 3",
          body:
            "The last probe: `(1 + 1) // 2 = 1`, address `(1 // 4, 1 % 4) = (0, 1)`. The value is 3, and `3 == 3` is True.\n\nFour probes for 12 cells: 2⁴ = 16 ≥ 12. That is the `O(log(m·n))` payoff.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flattened (row-major)",
              values: [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60],
              states: { 0: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 1: "found" },
              pointers: [{ name: "mid", index: 1, tone: "mint" }],
            },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60],
              ],
              states: { "1,1": "out", "0,2": "out", "0,0": "out", "0,1": "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "return True",
            },
            { kind: "answer", label: "return", value: "True", sub: "index 1 → (0, 1) · O(log(m·n))" },
          ],
        },
      ],
    },
  ],
};
