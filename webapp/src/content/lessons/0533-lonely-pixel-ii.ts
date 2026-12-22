import type { Lesson } from "../../lib/types";

const picture = [
  ["W", "B", "W", "B", "B", "W"],
  ["W", "B", "W", "B", "B", "W"],
  ["W", "B", "W", "B", "B", "W"],
  ["W", "W", "B", "W", "B", "W"],
];

export const lonelyPixelII: Lesson = {
  question: 533,
  statement:
    "Given an `m x n` picture of `'B'` (black) and `'W'` (white) pixels and an integer `N`, return the number of black lonely pixels. A black pixel at `(r, c)` is lonely when row r has exactly N black pixels, column c has exactly N black pixels, and every row containing a black pixel in column c is identical to row r.",
  example: {
    input:
      'picture = [["W","B","W","B","B","W"],["W","B","W","B","B","W"],["W","B","W","B","B","W"],["W","W","B","W","B","W"]], N = 3',
    output: "6",
    explanation:
      "Rows 0-2 are identical and each has black pixels at columns 1 and 3, where both columns hold 3 blacks. Column 4 holds 4 blacks, so those pixels do not count.",
  },
  tags: ["Array", "Hash Table", "Matrix"],
  approaches: [
    {
      id: "brute-force-scan",
      name: "Brute force",
      tagline: "Check every black pixel literally: count its row, its column and identical rows.",
      time: "O(B · m · n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for each cell (i, j):",
        "    if picture[i][j] != 'B': continue",
        "    row = count of 'B' in row i",
        "    col = count of 'B' in column j",
        "    same = count of rows equal to row i",
        "    if row == N and col == N and same == N:",
        "        total += 1",
        "return total",
      ],
      code: `def find_black_pixel(picture, N):
    m, n = len(picture), len(picture[0])
    total = 0
    for i in range(m):
        for j in range(n):
            if picture[i][j] != 'B':
                continue
            row_ok = picture[i].count('B') == N
            col_ok = sum(picture[r][j] == 'B' for r in range(m)) == N
            same_ok = sum(picture[r] == picture[i] for r in range(m)) == N
            if row_ok and col_ok and same_ok:
                total += 1
    return total`,
      steps: [
        {
          title: "First black pixel: (0, 1)",
          body:
            "Scan the grid row by row. (0,0) is white, so it is skipped; the first black pixel is at row 0, column 1.\n\nFor each black pixel we compute three counts - row blacks, column blacks, identical rows - before deciding anything.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "picture", rows: picture, states: { "0,1": "active" } },
            {
              kind: "vars",
              items: [
                { name: "N", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Row 0 has 3 blacks",
          body:
            "Count the black cells in row 0: columns 1, 3 and 4 - that is 3.\n\nWe only compare with N after all three counts are known.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,0": "visited", "0,1": "active", "0,2": "visited", "0,3": "visited", "0,4": "visited", "0,5": "visited" },
            },
            { kind: "vars", items: [{ name: "row 0 blacks", value: "3" }] },
          ],
        },
        {
          title: "Column 1 has 3 blacks",
          body:
            "Count column 1 top to bottom: rows 0, 1, 2 are B and row 3 is W - 3 blacks.\n\nSo far (0,1) passes both counts.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,1": "active", "1,1": "visited", "2,1": "visited", "3,1": "visited" },
            },
            { kind: "vars", items: [{ name: "row 0 blacks", value: "3" }, { name: "col 1 blacks", value: "3" }] },
          ],
        },
        {
          title: "Rows equal to row 0: 3",
          body:
            "Row 0's pattern `WBWBBW` appears at rows 0, 1 and 2 - three identical rows.\n\nThat is the third count.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: {
                "0,0": "compare",
                "0,1": "active",
                "0,2": "compare",
                "0,3": "compare",
                "0,4": "compare",
                "0,5": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "1,3": "compare",
                "1,4": "compare",
                "1,5": "compare",
                "2,0": "compare",
                "2,1": "compare",
                "2,2": "compare",
                "2,3": "compare",
                "2,4": "compare",
                "2,5": "compare",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
                "3,4": "muted",
                "3,5": "muted",
              },
              caption: "rows 0-2 are identical · row 3 is different",
            },
            { kind: "vars", items: [{ name: "identical rows", value: "3" }] },
          ],
        },
        {
          title: "3 = 3 = 3 → count (0, 1)",
          body:
            "row = 3, column = 3, identical rows = 3, and N = 3 - all three checks pass. This pixel is lonely: `total` becomes 1.\n\nThe pixel itself is black, which is why every count includes it.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "picture", rows: picture, states: { "0,1": "found" } },
            {
              kind: "vars",
              items: [
                { name: "row", value: "3" },
                { name: "col", value: "3" },
                { name: "same", value: "3" },
                { name: "N", value: "3" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Next: (0, 3) also counts",
          body:
            "For (0,3) the counts are row 0 = 3, column 3 = 3 and identical rows = 3 again - column 3 holds blacks in rows 0-2 only.\n\nAll equal N, so `total = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,1": "found", "0,3": "found", "1,3": "visited", "2,3": "visited", "3,3": "visited" },
            },
            { kind: "vars", items: [{ name: "col 3 blacks", value: "3" }, { name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Column 4 has 4 blacks",
          body:
            "At (0,4): row 0 has 3 and row 0 repeats 3 times, but count column 4 first - rows 0, 1, 2 and 3 all have a B there, so 4.\n\nOne more than N.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,1": "found", "0,3": "found", "0,4": "active", "1,4": "visited", "2,4": "visited", "3,4": "compare" },
            },
            { kind: "vars", items: [{ name: "col 4 blacks", value: "4" }, { name: "N", value: "3" }] },
          ],
        },
        {
          title: "4 ≠ 3 → reject (0, 4)",
          body:
            "The column check fails, so this black pixel is not lonely. `total` stays 2.\n\nOne bad count is enough to reject.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "picture", rows: picture, states: { "0,1": "found", "0,3": "found", "0,4": "out" } },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Row 3 has only 2 blacks",
          body:
            "Row 3 contains B at columns 2 and 4 - just 2 blacks, not 3. Every pixel in this row fails the very first check, so the row is skipped immediately.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,1": "found", "0,3": "found", "3,2": "compare", "3,4": "compare" },
            },
            { kind: "vars", items: [{ name: "row 3 blacks", value: "2" }, { name: "N", value: "3" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Rows 0, 1 and 2 are identical, and each holds two qualifying pixels at columns 1 and 3: 3 × 2 = 6.\n\nThe brute force recounts the same rows again and again - that is the waste the next approach removes.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: {
                "0,1": "found",
                "0,3": "found",
                "1,1": "found",
                "1,3": "found",
                "2,1": "found",
                "2,3": "found",
                "0,4": "muted",
                "1,4": "muted",
                "2,4": "muted",
                "3,4": "muted",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "3 identical rows × 2 lonely pixels each" },
          ],
        },
      ],
    },
    {
      id: "row-col-counts",
      name: "Row/column counts + row frequency",
      tagline: "Count once, then only inspect rows that have N blacks and appear N times.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "rows, cols = zeros for every row and column",
        "freq = count of each row pattern",
        "for i in range(m):",
        "    for j in range(n):",
        "        if picture[i][j] == 'B': rows[i] += 1; cols[j] += 1",
        "    freq[row i] += 1",
        "total = 0",
        "for i in range(m):",
        "    if rows[i] == N and freq[row i] == N:",
        "        for j in range(n):",
        "            if picture[i][j] == 'B' and cols[j] == N:",
        "                total += 1",
        "return total",
      ],
      code: `def find_black_pixel(picture, N):
    m, n = len(picture), len(picture[0])
    rows, cols = [0] * m, [0] * n
    freq = {}
    for i in range(m):
        for j in range(n):
            if picture[i][j] == 'B':
                rows[i] += 1
                cols[j] += 1
        freq[tuple(picture[i])] = freq.get(tuple(picture[i]), 0) + 1
    total = 0
    for i in range(m):
        if rows[i] == N and freq[tuple(picture[i])] == N:
            for j in range(n):
                if picture[i][j] == 'B' and cols[j] == N:
                    total += 1
    return total`,
      steps: [
        {
          title: "Row 0: rows[0] = 3",
          body:
            "First pass: count blacks in every row and column. Row 0 has B at columns 1, 3 and 4 → `rows[0] = 3`.\n\nNothing is filtered yet - we just tally.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,0": "visited", "0,1": "active", "0,2": "visited", "0,3": "visited", "0,4": "visited", "0,5": "visited" },
            },
            { kind: "vars", items: [{ name: "rows[0]", value: "3" }] },
          ],
        },
        {
          title: "Column 4: cols[4] = 4",
          body:
            "Column 4 is B in rows 0, 1, 2 and also row 3 - four blacks. Row 3 is the only difference from columns 1 and 3, and it matters later.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,4": "active", "1,4": "visited", "2,4": "visited", "3,4": "compare" },
            },
            { kind: "vars", items: [{ name: "cols[4]", value: "4" }, { name: "N", value: "3" }] },
          ],
        },
        {
          title: "Pattern WBWBBW appears 3 times",
          body:
            "While scanning row 0, also record its pattern. Rows 1 and 2 are identical, so the pattern's frequency is 3.\n\nThis single number replaces comparing rows over and over.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "0,3": "compare",
                "0,4": "compare",
                "0,5": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "1,3": "compare",
                "1,4": "compare",
                "1,5": "compare",
                "2,0": "compare",
                "2,1": "compare",
                "2,2": "compare",
                "2,3": "compare",
                "2,4": "compare",
                "2,5": "compare",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
                "3,4": "muted",
                "3,5": "muted",
              },
            },
            { kind: "hash", label: "freq", entries: [{ key: "WBWBBW", value: "3", state: "new" }, { key: "WWBWBW", value: "1" }] },
          ],
        },
        {
          title: "Row 0 passes both gates",
          body:
            "Second pass over the rows. For row 0: `rows[0] = 3` equals N **and** `freq = 3` equals N.\n\nOnly such a row can contain lonely pixels, so we inspect its black cells. Row 3 fails here: it has 2 blacks.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "picture", rows: picture, states: { "0,1": "active" } },
            {
              kind: "vars",
              items: [
                { name: "rows[0]", value: "3" },
                { name: "freq", value: "3" },
                { name: "N", value: "3" },
                { name: "gate", value: "pass", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(0, 1): col 1 = 3 → total = 1",
          body:
            "For each black cell, compare its column total with N. Column 1 holds exactly 3 blacks (rows 0-2), so (0,1) is lonely and `total` becomes 1.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,1": "found", "1,1": "visited", "2,1": "visited", "3,1": "visited" },
            },
            { kind: "vars", items: [{ name: "cols[1]", value: "3" }, { name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "(0, 3): col 3 = 3 → total = 2",
          body: "Same story for column 3: three blacks, all in rows 0-2. (0,3) is lonely too, `total = 2`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,1": "found", "0,3": "found", "1,3": "visited", "2,3": "visited", "3,3": "visited" },
            },
            { kind: "vars", items: [{ name: "cols[3]", value: "3" }, { name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(0, 4): cols[4] = 4",
          body:
            "Now compute column 4 for (0,4): four blacks, because row 3 also has one. We show the count before deciding.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,1": "found", "0,3": "found", "0,4": "active", "1,4": "visited", "2,4": "visited", "3,4": "compare" },
            },
            { kind: "vars", items: [{ name: "cols[4]", value: "4" }, { name: "N", value: "3" }] },
          ],
        },
        {
          title: "4 ≠ 3 → skip (0, 4)",
          body: "The column check fails, so this black cell is not lonely. `total` stays 2 and `j` moves on.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "picture", rows: picture, states: { "0,1": "found", "0,3": "found", "0,4": "out" } },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Row 3 fails the row gate",
          body:
            "`rows[3] = 2 ≠ 3`, so the outer `if` is false and none of row 3's cells are examined.\n\nThat is the saving: identical rows are recognized from `freq`, not re-compared.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: { "0,1": "found", "0,3": "found", "3,2": "compare", "3,4": "compare" },
            },
            { kind: "vars", items: [{ name: "rows[3]", value: "2" }, { name: "N", value: "3" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Rows 0-2 each contributed 2 pixels (columns 1 and 3) → 6. Every row and column was counted once, so the total work is `O(m · n)`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "picture",
              rows: picture,
              states: {
                "0,1": "found",
                "0,3": "found",
                "1,1": "found",
                "1,3": "found",
                "2,1": "found",
                "2,3": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
  ],
};
