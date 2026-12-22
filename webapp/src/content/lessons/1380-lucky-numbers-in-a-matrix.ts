import type { Lesson } from "../../lib/types";

export const luckyNumbersInAMatrix: Lesson = {
  question: 1380,
  statement:
    "Given an `m x n` matrix of distinct numbers, return all lucky numbers in the matrix in any order. A lucky number is an element that is the minimum element in its row and the maximum element in its column.",
  example: {
    input: "matrix = [[3,7,8],[9,11,13],[15,16,17]]",
    output: "[15]",
    explanation:
      "15 is the smallest value in row 2 and the largest value in column 0, so it is the only lucky number.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every cell, rescan its whole row and column to test both conditions.",
      time: "O(m·n·(m+n))",
      space: "O(1)",
      pseudocode: [
        "lucky = []",
        "for r in range(m):",
        "    for c in range(n):",
        "        v = matrix[r][c]",
        "        row_ok = all(v <= x for x in matrix[r])",
        "        col_ok = all(v >= row[c] for row in matrix)",
        "        if row_ok and col_ok:",
        "            lucky.append(v)",
        "return lucky",
      ],
      code: `def lucky_numbers(matrix):
    m, n = len(matrix), len(matrix[0])
    lucky = []
    for r in range(m):
        for c in range(n):
            v = matrix[r][c]
            row_ok = all(v <= x for x in matrix[r])
            col_ok = all(v >= row[c] for row in matrix)
            if row_ok and col_ok:
                lucky.append(v)
    return lucky`,
      steps: [
        {
          title: "Check every cell",
          body:
            "A lucky number must pass **two** tests: it is the smallest value in its row and the largest value in its column. The most literal plan is to take each cell and run both tests by rescanning its row and column.\n\nStart at `(0, 0)` with an empty result list.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "active" },
              caption: "start at (0, 0)",
            },
            {
              kind: "vars",
              items: [
                { name: "lucky", value: "[]" },
                { name: "r, c", value: "0, 0" },
              ],
            },
          ],
        },
        {
          title: "Read matrix[0][0] = 3",
          body:
            "Pick up the cell under the cursors: `v = 3`. Nothing is decided yet - the next two steps test it against its row and its column.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "active" },
              caption: "value = matrix[0][0] = 3",
            },
            { kind: "vars", items: [{ name: "v", value: "3" }] },
          ],
        },
        {
          title: "Row test: 3 is row 0's min",
          body:
            "Rescan row 0: `[3, 7, 8]`. Every value is at least 3, so `row_ok` is True - in other words, 3 equals the row minimum.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "active", "0,1": "compare", "0,2": "compare" },
              caption: "scanning row 0",
            },
            {
              kind: "calc",
              label: "row_ok",
              left: "3",
              op: "==",
              right: "min(row 0) = 3",
              result: "True",
              verdict: "match",
              verdictText: "3 is the row minimum",
            },
          ],
        },
        {
          title: "Column test: 3 vs column 0",
          body:
            "Now rescan column 0: `[3, 9, 15]`. The cell would need to be the largest here, but 15 beats 3, so `col_ok` is False. `(0, 0)` cannot be lucky.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "active", "1,0": "compare", "2,0": "compare" },
              caption: "scanning column 0",
            },
            {
              kind: "calc",
              label: "col_ok",
              left: "3",
              op: "==",
              right: "max(col 0) = 15",
              result: "False",
              verdict: "too-small",
              verdictText: "3 < 15",
            },
          ],
        },
        {
          title: "c = 1: 7 fails the row test",
          body:
            "Move right: `v = 7`. Row 0's minimum is still 3 and `7 == 3` is False. Python's `and` short-circuits - the column scan is skipped entirely.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "muted", "0,1": "active", "0,2": "muted" },
            },
            {
              kind: "calc",
              left: "7",
              op: "==",
              right: "min(row 0) = 3",
              result: "False",
            },
          ],
        },
        {
          title: "c = 2: 8 fails too",
          body:
            "`v = 8` is again not row 0's minimum. Row 0 is finished with no lucky number.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "active" },
            },
            {
              kind: "calc",
              left: "8",
              op: "==",
              right: "min(row 0) = 3",
              result: "False",
            },
          ],
        },
        {
          title: "Row 1: 9 passes the row, fails the column",
          body:
            "Row 1 is `[9, 11, 13]`: only 9 is its minimum, so only `(1, 0)` reaches the column test. Column 0's maximum is 15 and `9 == 15` is False - and 11 and 13 already failed the row test.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "muted", "1,0": "active", "1,1": "out", "1,2": "out", "2,0": "compare" },
            },
            {
              kind: "calc",
              left: "9",
              op: "==",
              right: "max(col 0) = 15",
              result: "False",
              verdict: "too-small",
              verdictText: "9 < 15",
            },
          ],
        },
        {
          title: "Row 2: read 15",
          body:
            "Move down. `(2, 0)` holds `v = 15` - same procedure: the row test first, then the column test.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,0": "active" },
            },
            { kind: "vars", items: [{ name: "v", value: "15" }] },
          ],
        },
        {
          title: "Row test: 15 is row 2's min",
          body:
            "Row 2 is `[15, 16, 17]`, minimum 15. `15 == 15` → True.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "2,0": "active", "2,1": "compare", "2,2": "compare" },
            },
            {
              kind: "calc",
              label: "row_ok",
              left: "15",
              op: "==",
              right: "min(row 2) = 15",
              result: "True",
              verdict: "match",
            },
          ],
        },
        {
          title: "Column test: 15 is column 0's max",
          body:
            "Column 0 is `[3, 9, 15]`, maximum 15. `15 == 15` → True. Both tests pass, so 15 is lucky.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "2,0": "found", "0,0": "compare", "1,0": "compare" },
            },
            {
              kind: "calc",
              label: "col_ok",
              left: "15",
              op: "==",
              right: "max(col 0) = 15",
              result: "True",
              verdict: "match",
              verdictText: "both tests pass",
            },
          ],
        },
        {
          title: "Append 15 - nothing else passes",
          body:
            "`lucky = [15]`. The remaining cells 16 and 17 are not row minima, so nothing else is added.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "2,0": "found", "2,1": "out", "2,2": "out" },
            },
            { kind: "vars", items: [{ name: "lucky", value: "[15]", state: "found" }] },
          ],
        },
        {
          title: "Return [15]",
          body:
            "The function returns `[15]` - the only cell that is both its row's minimum and its column's maximum.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
                "2,0": "found",
                "2,1": "out",
                "2,2": "out",
              },
            },
            { kind: "answer", label: "return", value: "[15]", sub: "lucky number" },
          ],
        },
      ],
    },
    {
      id: "precompute-min-max",
      name: "Precompute row mins + column maxes",
      tagline: "Summarise each row and column once, then every cell is two O(1) comparisons.",
      time: "O(m·n)",
      space: "O(m + n)",
      pseudocode: [
        "row_min = [min(row) for row in matrix]",
        "col_max = [max of each column]",
        "lucky = []",
        "for r in range(m):",
        "    for c in range(n):",
        "        if matrix[r][c] == row_min[r] == col_max[c]:",
        "            lucky.append(matrix[r][c])",
        "return lucky",
      ],
      code: `def lucky_numbers(matrix):
    m, n = len(matrix), len(matrix[0])
    row_min = [min(row) for row in matrix]
    col_max = [max(matrix[r][c] for r in range(m)) for c in range(n)]
    lucky = []
    for r in range(m):
        for c in range(n):
            if matrix[r][c] == row_min[r] == col_max[c]:
                lucky.append(matrix[r][c])
    return lucky`,
      steps: [
        {
          title: "Pass 1: the minimum of each row",
          body:
            "Instead of rescanning a row for every cell, compute each row's minimum once: row 0 → 3, row 1 → 9, row 2 → 15.\n\nStore them in a list indexed by row number.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
              caption: "one minimum per row",
            },
            {
              kind: "vars",
              items: [{ name: "row_min", value: "[3, 9, 15]", state: "new" }],
            },
          ],
        },
        {
          title: "Pass 2: the maximum of each column",
          body:
            "Same idea down the columns: column 0 → 15, column 1 → 16, column 2 → 17. Now every row and every column is summarised by a single number, and `lucky` starts empty.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "one maximum per column",
            },
            {
              kind: "vars",
              items: [
                { name: "col_max", value: "[15, 16, 17]", state: "new" },
                { name: "lucky", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Scan (0,0) = 3",
          body:
            "Each cell is now a pair of O(1) comparisons: is it its row's minimum and its column's maximum? For `(0, 0)`: `3 == row_min[0] = 3` is True, but `3 == col_max[0] = 15` is False.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "calc",
              label: "row check",
              left: "3",
              op: "==",
              right: "row_min[0] = 3",
              result: "True",
              verdict: "match",
            },
            {
              kind: "calc",
              label: "column check",
              left: "3",
              op: "==",
              right: "col_max[0] = 15",
              result: "False",
              verdict: "too-small",
            },
          ],
        },
        {
          title: "Row 0: 7 and 8 fail the first test",
          body:
            "`(0, 1)` = 7 and `(0, 2)` = 8 are not row 0's minimum, so both fail immediately: `7 == 3` is False.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "out", "0,1": "active", "0,2": "compare" },
            },
            {
              kind: "calc",
              left: "7",
              op: "==",
              right: "row_min[0] = 3",
              result: "False",
            },
          ],
        },
        {
          title: "Row 1: 9 is a row min, not a column max",
          body:
            "`(1, 0)` = 9 equals `row_min[1]`, but column 0's maximum is 15: `9 == 15` is False. And 11 and 13 fail the row test anyway.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "1,0": "active", "1,1": "out", "1,2": "out" },
            },
            {
              kind: "calc",
              left: "9",
              op: "==",
              right: "col_max[0] = 15",
              result: "False",
              verdict: "too-small",
            },
          ],
        },
        {
          title: "Row 2: 15 tests True twice",
          body:
            "`(2, 0)` = 15 is row 2's minimum **and** column 0's maximum. Both comparisons are True, so append it: `lucky = [15]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "2,0": "found" },
            },
            {
              kind: "calc",
              left: "15",
              op: "==",
              right: "row_min[2] = 15",
              result: "True",
              verdict: "match",
            },
            {
              kind: "calc",
              left: "15",
              op: "==",
              right: "col_max[0] = 15",
              result: "True",
              verdict: "match",
              verdictText: "both hold → append",
            },
          ],
        },
        {
          title: "Return [15]",
          body:
            "16 and 17 are not row minima, so the scan is over. Each cell was touched once in the precompute and once in the check - O(m·n) overall.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[15]", sub: "O(m·n) time · O(m + n) space" },
          ],
        },
      ],
    },
    {
      id: "set-intersection",
      name: "Set intersection",
      tagline: "A lucky number is a row minimum AND a column maximum - so intersect the two sets.",
      time: "O(m·n)",
      space: "O(m + n)",
      pseudocode: [
        "row_min = {min(row) for row in matrix}",
        "col_max = {max(col) for col in zip(*matrix)}",
        "return list(row_min & col_max)",
      ],
      code: `def lucky_numbers(matrix):
    row_min = {min(row) for row in matrix}
    col_max = {max(col) for col in zip(*matrix)}
    return list(row_min & col_max)`,
      steps: [
        {
          title: "Row 0's minimum as a set member",
          body:
            "The first set collects each row's minimum. Row 0 is `[3, 7, 8]`, so its minimum is 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "vars", items: [{ name: "min(row 0)", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Rows 1 and 2 → {3, 9, 15}",
          body:
            "Row 1 → 9, row 2 → 15. As a set: `{3, 9, 15}`. Sets drop duplicates automatically, so equal minima would collapse.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
            },
            {
              kind: "hash",
              label: "row_min",
              entries: [
                { key: "3", value: "row 0" },
                { key: "9", value: "row 1" },
                { key: "15", value: "row 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Transpose: columns become rows",
          body:
            "`zip(*matrix)` turns the matrix into tuples of columns: column 0 `[3, 9, 15]` becomes the first row, and so on. Nothing is computed yet - just a change of viewpoint.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "zip(*matrix)",
              rows: [
                [3, 9, 15],
                [7, 11, 16],
                [8, 13, 17],
              ],
              caption: "each row is one original column",
            },
          ],
        },
        {
          title: "Column maxima → {15, 16, 17}",
          body:
            "Take the maximum of each transposed row: `max([3, 9, 15]) = 15`, `16`, `17`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "zip(*matrix)",
              rows: [
                [3, 9, 15],
                [7, 11, 16],
                [8, 13, 17],
              ],
              states: { "0,2": "found", "1,2": "found", "2,2": "found" },
            },
            {
              kind: "hash",
              label: "col_max",
              entries: [
                { key: "15", value: "col 0", state: "new" },
                { key: "16", value: "col 1" },
                { key: "17", value: "col 2" },
              ],
            },
          ],
        },
        {
          title: "Intersect the two sets",
          body:
            "A lucky number is exactly a value that is **both** a row minimum and a column maximum, so it must appear in both sets. `{3, 9, 15} & {15, 16, 17} = {15}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "row_min",
              entries: [
                { key: "3", value: "row 0", state: "muted" },
                { key: "9", value: "row 1", state: "muted" },
                { key: "15", value: "row 2", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "col_max",
              entries: [
                { key: "15", value: "col 0", state: "found" },
                { key: "16", value: "col 1", state: "muted" },
                { key: "17", value: "col 2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "intersection", value: "{15}", state: "found" }] },
          ],
        },
        {
          title: "Return [15]",
          body:
            "Wrap the set in a list: `[15]`. With all values distinct there can be at most one lucky number, so the set never hides duplicates.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: "[15]", sub: "O(m·n) time · O(m + n) space" },
          ],
        },
      ],
    },
    {
      id: "single-candidate",
      name: "Single candidate",
      tagline: "If a lucky number exists it must be the largest row minimum - find it, verify its column, done.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "best = max(min(row) for row in matrix)",
        "for r, row in enumerate(matrix):",
        "    if best in row:",
        "        c = row.index(best)",
        "        break",
        "if best == max(row[c] for row in matrix):",
        "    return [best]",
        "return []",
      ],
      code: `def lucky_numbers(matrix):
    best = max(min(row) for row in matrix)
    for r, row in enumerate(matrix):
        if best in row:
            c = row.index(best)
            break
    if best == max(row[c] for row in matrix):
        return [best]
    return []`,
      steps: [
        {
          title: "Row minima: 3, 9, 15",
          body:
            "A shortcut starts from a bold claim: **if** a lucky number exists, it must be the largest of the row minima. So first compute the row minima.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare" },
            },
            {
              kind: "bars",
              label: "row minima",
              values: [3, 9, 15],
              caption: "one bar per row",
            },
          ],
        },
        {
          title: "best = max(3, 9, 15) = 15",
          body:
            "`best = 15`. Why must the lucky number be this? A lucky number is some row's minimum, so it cannot exceed the largest row minimum - and a short argument shows it cannot be smaller either.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "row minima",
              values: [3, 9, 15],
              states: { 2: "found" },
              pointers: [{ name: "max", index: 2 }],
              caption: "the largest row minimum",
            },
            { kind: "vars", items: [{ name: "best", value: "15", state: "new" }] },
          ],
        },
        {
          title: "Which row holds 15? r = 2",
          body:
            "Walk the rows until one contains `best`: row 0 `[3, 7, 8]` no, row 1 `[9, 11, 13]` no, row 2 yes. So `r = 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,0": "active" },
            },
            { kind: "vars", items: [{ name: "r", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Position inside the row: c = 0",
          body:
            "`matrix[2].index(15)` finds the column: `c = 0`. The candidate cell is `(2, 0)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "2,0": "active" },
            },
            { kind: "vars", items: [{ name: "c", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Verify: is 15 column 0's max?",
          body:
            "The candidate is already row 2's minimum, so only the column condition is left. Column 0 is `[3, 9, 15]`, maximum 15 - equal to `best`. If it were larger, we would return `[]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [3, 7, 8],
                [9, 11, 13],
                [15, 16, 17],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "found" },
            },
            {
              kind: "calc",
              left: "15",
              op: "==",
              right: "max(col 0) = 15",
              result: "True",
              verdict: "match",
              verdictText: "the candidate is lucky",
            },
          ],
        },
        {
          title: "Return [15]",
          body:
            "The candidate passed, so return `[15]`. Only the row minima and one column scan were needed - O(m·n) time with O(1) extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "[15]", sub: "O(m·n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
