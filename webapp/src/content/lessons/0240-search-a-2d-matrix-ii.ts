import type { Lesson } from "../../lib/types";

export const searchA2DMatrixII: Lesson = {
  question: 240,
  statement:
    "Write an efficient algorithm that searches for `target` in an `m x n` integer matrix with two guarantees: every row is sorted left to right, and every column is sorted top to bottom. Return `True` if `target` is in the matrix, otherwise `False`.",
  example: {
    input:
      "matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5",
    output: "True",
    explanation: "5 sits at row 1, column 1. Searching for 20 would return False.",
  },
  tags: ["Array", "Binary Search", "Divide and Conquer", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Ignore both sort orders and compare every cell with the target.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "for row in matrix:",
        "    for value in row:",
        "        if value == target:",
        "            return True",
        "return False",
      ],
      code: `def search_matrix(matrix, target):
    for row in matrix:
        for value in row:
            if value == target:
                return True
    return False`,
      steps: [
        {
          title: "Row by row, cell by cell",
          body:
            "The most literal search: walk the matrix in row-major order and compare every cell with the target, using neither sort order.\n\nStart at (0, 0) - the first value is 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "active" },
              caption: "start at (0, 0)",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 0" },
                { name: "target", value: "5" },
              ],
            },
          ],
        },
        {
          title: "1 == 5 is False → move right",
          body:
            "Compute the comparison first: `1 == 5` is False, so the inner loop advances to the next column.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "compare", "0,1": "active" },
              caption: "r = 0, c = 1",
            },
            { kind: "calc", left: "1", op: "==", right: "5", result: "False" },
          ],
        },
        {
          title: "Row 0: 4, 7, 11, 15 all miss",
          body:
            "The rest of row 0 is compared the same way: `4 == 5`, `7 == 5`, `11 == 5`, `15 == 5` - every one False. When the row ends, the outer loop moves to row 1, column 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited", "1,0": "active" },
              caption: "row 0 exhausted, wrap to (1, 0)",
            },
            { kind: "calc", left: "4", op: "==", right: "5", result: "False" },
            { kind: "calc", left: "7", op: "==", right: "5", result: "False" },
            { kind: "vars", items: [{ name: "cells checked", value: "5" }] },
          ],
        },
        {
          title: "(1, 0) = 2 ≠ 5 → right",
          body: "Row 1 starts with 2: `2 == 5` is False, so the column cursor moves to 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited", "1,0": "compare", "1,1": "active" },
            },
            { kind: "calc", left: "2", op: "==", right: "5", result: "False" },
          ],
        },
        {
          title: "(1, 1) = 5 → match",
          body: "This time `5 == 5` is True - the target is found at row 1, column 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited", "1,0": "visited", "1,1": "compare" },
            },
            { kind: "calc", left: "5", op: "==", right: "5", result: "True", verdict: "match", verdictText: "return True" },
          ],
        },
        {
          title: "Return True",
          body:
            "Return True immediately - the remaining 18 cells are never touched.\n\nBut when the target is missing, every one of the 25 cells is compared: `m·n` work, and both sort guarantees went unused.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited", "1,0": "visited", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "found at (1, 1)" },
          ],
        },
      ],
    },
    {
      id: "binary-search-each-row",
      name: "Binary search each row",
      tagline: "Every row is sorted, so search it in O(log n) instead of scanning it - O(m log n) overall.",
      time: "O(m log n)",
      space: "O(1)",
      pseudocode: [
        "for row in matrix:",
        "    lo, hi = 0, n - 1",
        "    while lo <= hi:",
        "        mid = (lo + hi) // 2",
        "        if row[mid] == target: return True",
        "        if row[mid] < target: lo = mid + 1",
        "        else: hi = mid - 1",
        "return False",
      ],
      code: `def search_matrix(matrix, target):
    for row in matrix:
        lo, hi = 0, len(row) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if row[mid] == target:
                return True
            if row[mid] < target:
                lo = mid + 1
            else:
                hi = mid - 1
    return False`,
      steps: [
        {
          title: "Each row is sorted",
          body:
            "A sorted row can be searched in `O(log n)` instead of `O(n)`: do that for all m rows and the matrix search costs `O(m log n)`.\n\nRow 0 is [1, 4, 7, 11, 15], so `lo = 0` and `hi = 4`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "active" },
              caption: "search row 0",
            },
            {
              kind: "array",
              label: "row 0",
              values: [1, 4, 7, 11, 15],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2 → 7",
          body: "Probe the middle of the row: `(0 + 4) // 2 = 2`, and `row[2] = 7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 4, 7, 11, 15],
              states: { 2: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 4 },
              ],
            },
            { kind: "calc", left: "(0 + 4)", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "row[mid]", value: "7" }] },
          ],
        },
        {
          title: "7 < 5 is False → too big",
          body:
            "`7 < 5` is False, so 7 is too big: the target can only be to the left. `hi = mid - 1 = 1`, discarding indices 2..4.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 4, 7, 11, 15],
              states: { 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "7", op: "<", right: "5", result: "False", verdict: "too-big", verdictText: "discard indices 2..4" },
            { kind: "matrix", label: "matrix", rows: [[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], states: { "0,2": "out", "0,3": "out", "0,4": "out" } },
          ],
        },
        {
          title: "mid = 0 → 1 < 5 → lo = 1",
          body:
            "`(0 + 1) // 2 = 0` and `row[0] = 1`. Compute `1 < 5`: True → too small, so `lo = 0 + 1 = 1`. Index 0 is discarded.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 4, 7, 11, 15],
              states: { 0: "out", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "discard index 0" },
          ],
        },
        {
          title: "mid = 1 → 4 < 5 → lo = 2",
          body:
            "`row[1] = 4`, and `4 < 5` is True again → `lo = 2`. Now `lo > hi`, so the while loop ends: row 0 is exhausted without finding 5.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 4, 7, 11, 15],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "lo = 2 > hi = 1 → row done" },
          ],
        },
        {
          title: "Row 1: reset lo and hi",
          body: "The outer loop moves to row 1 = [2, 5, 8, 12, 19] and resets `lo = 0`, `hi = 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited", "1,0": "active" },
              caption: "row 0 is finished, search row 1",
            },
            {
              kind: "array",
              label: "row 1",
              values: [2, 5, 8, 12, 19],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "mid = 2 → 8 > 5 → hi = 1",
          body:
            "`(0 + 4) // 2 = 2` and `row[2] = 8`. `8 < 5` is False → too big → `hi = 1`. Indices 2..4 are gone again.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "row 1",
              values: [2, 5, 8, 12, 19],
              states: { 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "8", op: "<", right: "5", result: "False", verdict: "too-big", verdictText: "discard indices 2..4" },
          ],
        },
        {
          title: "mid = 0 → 2 < 5 → lo = 1",
          body: "`(0 + 1) // 2 = 0`, value 2, and `2 < 5` is True → `lo = 1`. Index 0 is discarded.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "row 1",
              values: [2, 5, 8, 12, 19],
              states: { 0: "out", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "discard index 0" },
          ],
        },
        {
          title: "mid = 1 → 5 == 5 → found",
          body:
            "`(1 + 1) // 2 = 1`, `row[1] = 5`, and `5 == 5` is True → return True.\n\nRow 1 took three probes; in the worst case each row takes log₂ n.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "row 1",
              values: [2, 5, 8, 12, 19],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 1, tone: "mint" },
                { name: "hi", index: 1 },
              ],
            },
            { kind: "calc", left: "5", op: "==", right: "5", result: "True", verdict: "match", verdictText: "return True" },
            { kind: "answer", label: "return", value: "True", sub: "O(m log n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "staircase-top-right",
      name: "Staircase from the top-right",
      tagline: "Start where one neighbour is always smaller and the other always larger - every comparison discards a full row or column.",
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
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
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
            "At (0, 4) the value 15 is the largest of row 0 and the smallest of column 4 - a perfect decision point.\n\nIf 15 is too big, the whole column can go; if it is too small, the whole row can go.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,4": "active" },
              caption: "left is smaller, down is larger",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 4" },
                { name: "target", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Read matrix[0][4] = 15",
          body: "The staircase starts on the corner cell. Read its value before comparing anything.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,4": "compare" },
              caption: "value = matrix[0][4] = 15",
            },
            { kind: "vars", items: [{ name: "value", value: "15" }, { name: "target", value: "5" }] },
          ],
        },
        {
          title: "15 > 5 → discard column 4",
          body:
            "`15 > 5` is True. Everything below 15 in column 4 is even larger, and 15 itself is too big - so column 4 cannot contain 5.\n\n`c = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "0,3": "active" },
              caption: "column 4 is discarded",
            },
            { kind: "calc", left: "15", op: ">", right: "5", result: "True", verdict: "too-big", verdictText: "target is smaller → move left" },
            { kind: "vars", items: [{ name: "r, c", value: "0, 3" }] },
          ],
        },
        {
          title: "Read matrix[0][3] = 11",
          body: "Same corner logic in the new column: read the value first.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "0,3": "compare" },
              caption: "value = matrix[0][3] = 11",
            },
            { kind: "vars", items: [{ name: "value", value: "11" }, { name: "target", value: "5" }] },
          ],
        },
        {
          title: "11 > 5 → discard column 3",
          body: "`11 > 5` is True again, so column 3 is useless too. `c = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "0,3": "out", "1,3": "out", "2,3": "out", "3,3": "out", "4,3": "out", "0,2": "active" },
              caption: "column 3 is discarded",
            },
            { kind: "calc", left: "11", op: ">", right: "5", result: "True", verdict: "too-big", verdictText: "move left again" },
          ],
        },
        {
          title: "Read matrix[0][2] = 7",
          body: "The next corner value is 7.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "0,3": "out", "1,3": "out", "2,3": "out", "3,3": "out", "4,3": "out", "0,2": "compare" },
              caption: "value = matrix[0][2] = 7",
            },
            { kind: "vars", items: [{ name: "value", value: "7" }, { name: "target", value: "5" }] },
          ],
        },
        {
          title: "7 > 5 → discard column 2",
          body: "`7 > 5` is True → `c = 1`. Three columns gone in three comparisons.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "0,3": "out", "1,3": "out", "2,3": "out", "3,3": "out", "4,3": "out", "0,2": "out", "1,2": "out", "2,2": "out", "3,2": "out", "4,2": "out", "0,1": "active" },
              caption: "column 2 is discarded",
            },
            { kind: "calc", left: "7", op: ">", right: "5", result: "True", verdict: "too-big", verdictText: "move left again" },
          ],
        },
        {
          title: "Read matrix[0][1] = 4",
          body: "The corner is now 4 - the first value smaller than the target.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "0,3": "out", "1,3": "out", "2,3": "out", "3,3": "out", "4,3": "out", "0,2": "out", "1,2": "out", "2,2": "out", "3,2": "out", "4,2": "out", "0,1": "compare" },
              caption: "value = matrix[0][1] = 4",
            },
            { kind: "vars", items: [{ name: "value", value: "4" }, { name: "target", value: "5" }] },
          ],
        },
        {
          title: "4 > 5 is False → discard row 0",
          body:
            "`4 > 5` is False, so the else branch runs: everything to the left of 4 in row 0 is even smaller, so row 0 cannot contain 5. `r = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "0,3": "out", "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "1,3": "out", "2,3": "out", "3,3": "out", "4,3": "out", "1,2": "out", "2,2": "out", "3,2": "out", "4,2": "out", "1,1": "active" },
              caption: "row 0 is discarded",
            },
            { kind: "calc", left: "4", op: ">", right: "5", result: "False", verdict: "too-small", verdictText: "target is larger → move down" },
            { kind: "vars", items: [{ name: "r, c", value: "1, 1" }] },
          ],
        },
        {
          title: "Read matrix[1][1] = 5",
          body: "One row down, same column: the value is 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "0,3": "out", "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "1,3": "out", "2,3": "out", "3,3": "out", "4,3": "out", "1,2": "out", "2,2": "out", "3,2": "out", "4,2": "out", "1,1": "compare" },
              caption: "value = matrix[1][1] = 5",
            },
            { kind: "vars", items: [{ name: "value", value: "5" }, { name: "target", value: "5" }] },
          ],
        },
        {
          title: "5 == 5 → found",
          body:
            "The equality check succeeds → return True.\n\nEvery step threw away a full row or column, so at most `m + n = 10` cells are ever visited - the optimal bound for this problem.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 4, 7, 11, 15],
                [2, 5, 8, 12, 19],
                [3, 6, 9, 16, 22],
                [10, 13, 14, 17, 24],
                [18, 21, 23, 26, 30],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "0,3": "out", "0,4": "out", "1,4": "out", "2,4": "out", "3,4": "out", "4,4": "out", "1,3": "out", "2,3": "out", "3,3": "out", "4,3": "out", "1,2": "out", "2,2": "out", "3,2": "out", "4,2": "out", "1,1": "found" },
            },
            { kind: "calc", left: "5", op: "==", right: "5", result: "True", verdict: "match", verdictText: "return True" },
            { kind: "answer", label: "return", value: "True", sub: "O(m + n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
