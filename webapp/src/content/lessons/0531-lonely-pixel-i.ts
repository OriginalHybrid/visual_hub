import type { Lesson } from "../../lib/types";

export const lonelyPixelI: Lesson = {
  question: 531,
  statement:
    "Given an `m x n` `picture` made of 'W' (white) and 'B' (black) pixels, return the number of black lonely pixels. A black pixel at `(r, c)` is lonely when no other black pixel shares its row or its column.",
  example: {
    input: 'picture = [["W","W","B"],["W","B","W"],["B","W","W"]]',
    output: "3",
    explanation: "Each row and each column holds exactly one B, so all three black pixels are lonely.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force per pixel",
      tagline: "For every B, rescan its whole row and column and look for another B.",
      time: "O(m·n·(m+n))",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for r in 0..m-1:",
        "    for c in 0..n-1:",
        "        if picture[r][c] != 'B': continue",
        "        row_ok = (B count of row r == 1)",
        "        col_ok = (B count of column c == 1)",
        "        if row_ok and col_ok:",
        "            result += 1",
        "return result",
      ],
      code: `def find_lonely_pixel(picture):
    m, n = len(picture), len(picture[0])
    result = 0
    for r in range(m):
        for c in range(n):
            if picture[r][c] != 'B':
                continue
            row_ok = picture[r].count('B') == 1
            col_ok = sum(picture[i][c] == 'B' for i in range(m)) == 1
            if row_ok and col_ok:
                result += 1
    return result`,
      steps: [
        {
          title: "Only B cells matter",
          body:
            "The literal solution: look at every cell, and for each black pixel rescan its whole row and column to see whether another B exists. White cells can never be lonely, so they are skipped.\n\nThe scan reaches (0,2) first: (0,0) and (0,1) are W, so `continue` ran twice.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "active" },
              caption: "first two cells are W - skipped",
            },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "Row 0 of (0,2): count 1",
          body:
            "Now the row check for the B at (0,2): `picture[0].count('B')` walks the highlighted row and finds exactly one B - the pixel itself.\n\nA count of 1 means no *other* B sits in this row, so the comparison `1 == 1` gives `row_ok = True`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "active" },
              caption: "scanning row 0",
            },
            { kind: "vars", items: [{ name: "B in row 0", value: "1" }] },
          ],
        },
        {
          title: "Column 2 of (0,2): count 1",
          body:
            "Same for the column: sum the Bs in column 2. Again exactly one, the pixel itself.\n\nSo `col_ok = (1 == 1) = True` as well.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "active", "1,2": "compare", "2,2": "compare" },
              caption: "scanning column 2",
            },
            { kind: "vars", items: [{ name: "B in column 2", value: "1" }] },
          ],
        },
        {
          title: "(0,2) is lonely → result = 1",
          body:
            "Both flags are True, so the pixel is lonely and `result` grows to 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_ok", value: "True", state: "found" },
                { name: "col_ok", value: "True", state: "found" },
                { name: "result", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 1 of (1,1): count 1",
          body:
            "Next B is (1,1). Rescan row 1 from scratch: one B, the pixel itself → `row_ok = True`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,0": "compare", "1,1": "active", "1,2": "compare" },
              caption: "scanning row 1",
            },
            { kind: "vars", items: [{ name: "B in row 1", value: "1" }] },
          ],
        },
        {
          title: "Column 1 of (1,1): count 1",
          body:
            "Column 1 also contains exactly one B → `col_ok = True`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "0,1": "compare", "1,1": "active", "2,1": "compare" },
              caption: "scanning column 1",
            },
            { kind: "vars", items: [{ name: "B in column 1", value: "1" }] },
          ],
        },
        {
          title: "Lonely again → result = 2",
          body:
            "`row_ok and col_ok` is True for the second time, so `result` becomes 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_ok", value: "True", state: "found" },
                { name: "col_ok", value: "True", state: "found" },
                { name: "result", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 2 of (2,0): count 1",
          body:
            "The last B is (2,0). Row 2 holds exactly one B → `row_ok = True`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,1": "found", "2,0": "active", "2,1": "compare", "2,2": "compare" },
              caption: "scanning row 2",
            },
            { kind: "vars", items: [{ name: "B in row 2", value: "1" }] },
          ],
        },
        {
          title: "Column 0 of (2,0): count 1",
          body:
            "Column 0 holds exactly one B → `col_ok = True`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,1": "found", "0,0": "compare", "1,0": "compare", "2,0": "active" },
              caption: "scanning column 0",
            },
            { kind: "vars", items: [{ name: "B in column 0", value: "1" }] },
          ],
        },
        {
          title: "Lonely → result = 3",
          body:
            "The third black pixel passes both checks, so `result` becomes 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,1": "found", "2,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_ok", value: "True", state: "found" },
                { name: "col_ok", value: "True", state: "found" },
                { name: "result", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every B was checked with a full row scan and a full column scan: O(m·n·(m+n)) in the worst case. Correct - but each row and column is recounted for every pixel.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "picture (all B checked)",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,1": "found", "2,0": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "every black pixel is lonely" },
          ],
        },
      ],
    },
    {
      id: "row-col-counts",
      name: "Row and column counts",
      tagline: "Count the Bs per row and per column once, then judge every pixel in O(1).",
      time: "O(m·n)",
      space: "O(m+n)",
      pseudocode: [
        "rows = B count of every row",
        "cols = B count of every column",
        "result = 0",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        if picture[i][j] == 'B' and rows[i] == 1 and cols[j] == 1:",
        "            result += 1",
        "return result",
      ],
      code: `def find_lonely_pixel(picture):
    m, n = len(picture), len(picture[0])
    rows = [row.count('B') for row in picture]
    cols = [col.count('B') for col in zip(*picture)]
    result = 0
    for i in range(m):
        for j in range(n):
            if picture[i][j] == 'B' and rows[i] == 1 and cols[j] == 1:
                result += 1
    return result`,
      steps: [
        {
          title: "Count the Bs in every row",
          body:
            "Instead of rescanning rows for every pixel, count once: `rows[i]` = number of Bs in row i. One pass over the matrix fills it.\n\nHere every row has exactly one B: `rows = [1, 1, 1]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "active", "1,1": "active", "2,0": "active" },
              caption: "one B per row",
            },
            { kind: "vars", items: [{ name: "rows", value: "[1, 1, 1]" }] },
          ],
        },
        {
          title: "Count the Bs in every column",
          body:
            "The same for columns, using `zip(*picture)` to read the matrix column by column: `cols = [1, 1, 1]`.\n\nNow any pixel can be judged in O(1): it is lonely iff it is B and its row count and column count are both 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "active", "1,1": "active", "2,0": "active" },
              caption: "one B per column",
            },
            { kind: "vars", items: [{ name: "cols", value: "[1, 1, 1]" }] },
          ],
        },
        {
          title: "(0,2): B · row 1 · col 1 → 1",
          body:
            "Check the first pixel: it is B, `rows[0] = 1` and `cols[2] = 1`. All three conditions hold, so `result` becomes 1.\n\nNo rescanning - the counts were already computed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,1": "muted", "2,0": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "picture[0][2]", value: "'B'" },
                { name: "rows[0]", value: "1" },
                { name: "cols[2]", value: "1" },
                { name: "result", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(1,1): B · row 1 · col 1 → 2",
          body:
            "Second pixel: B, `rows[1] = 1`, `cols[1] = 1` → `result` becomes 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,1": "found", "2,0": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "picture[1][1]", value: "'B'" },
                { name: "rows[1]", value: "1" },
                { name: "cols[1]", value: "1" },
                { name: "result", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(2,0): B · row 1 · col 1 → 3",
          body:
            "Third pixel: B, `rows[2] = 1`, `cols[0] = 1` → `result` becomes 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: [
                ["W", "W", "B"],
                ["W", "B", "W"],
                ["B", "W", "W"],
              ],
              states: { "0,2": "found", "1,1": "found", "2,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "picture[2][0]", value: "'B'" },
                { name: "rows[2]", value: "1" },
                { name: "cols[0]", value: "1" },
                { name: "result", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "All three black pixels passed, so the answer is 3.\n\nTwo counting passes plus one check per pixel: O(m·n) time, O(m+n) space - no row or column is ever rescanned.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "rows", value: "[1, 1, 1]" },
                { name: "cols", value: "[1, 1, 1]" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m·n) time · O(m+n) space" },
          ],
        },
      ],
    },
  ],
};
