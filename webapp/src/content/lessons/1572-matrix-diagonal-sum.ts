import type { Lesson } from "../../lib/types";

export const matrixDiagonalSum: Lesson = {
  question: 1572,
  statement:
    "Given a square matrix `mat`, return the sum of the elements on its two diagonals: the main diagonal (top-left to bottom-right) and the anti-diagonal (top-right to bottom-left). A cell where the diagonals cross - the center of an odd-sized matrix - is counted only once.",
  example: {
    input: "mat = [[1,2,3],[4,5,6],[7,8,9]]",
    output: "25",
    explanation: "Main diagonal: 1 + 5 + 9 = 15, anti-diagonal: 3 + 5 + 7 = 15; the shared center 5 is counted once: 15 + 15 − 5 = 25.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "all-cells",
      name: "Scan every cell",
      tagline: "Visit all n² cells and keep the ones that satisfy a diagonal condition.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "n = len(mat)",
        "for i in range(n):",
        "    for j in range(n):",
        "        if i == j or i + j == n - 1:",
        "            total += mat[i][j]",
        "return total",
      ],
      code: `def diagonal_sum(mat):
    n = len(mat)
    total = 0
    for i in range(n):
        for j in range(n):
            if i == j or i + j == n - 1:
                total += mat[i][j]
    return total`,
      steps: [
        {
          title: "Walk every cell",
          body:
            "The diagonals are defined purely by position: a cell `(i, j)` is on the main diagonal when `i == j`, and on the anti-diagonal when `i + j == n - 1`. With `n = 3` the anti-diagonal test is `i + j == 2`.\n\nThe literal solution visits all `n² = 9` cells and keeps any that passes either test. `total` starts at 0.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              caption: "i == j marks the main diagonal · i + j == n − 1 marks the anti-diagonal",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(0,0): i == j → keep 1",
          body:
            "First cell: `i = 0, j = 0`, so `i == j` is True and the OR short-circuits - the second test is never evaluated. Add `mat[0][0] = 1`: `total` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "total += mat[0][0]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "(0,1): both tests fail",
          body:
            "`i = 0, j = 1`. Main test: `0 == 1` is False. Anti test: `i + j = 0 + 1 = 1`, and `1 == 2` is False. The cell is not on any diagonal, so nothing is added - `total` stays 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,1": "compare" },
            },
            { kind: "calc", label: "i + j == n − 1", left: "0 + 1", op: "==", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "(0,2): i + j == 2 → keep 3",
          body:
            "`i = 0, j = 2`: the main test fails, but `i + j = 2 = n - 1`, so the cell lies on the anti-diagonal. Add `mat[0][2] = 3`: `1 + 3 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "active" },
            },
            { kind: "calc", label: "total += mat[0][2]", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "new" }] },
          ],
        },
        {
          title: "(1,1): the shared center → keep 5",
          body:
            "`i = 1, j = 1`: both tests pass at once (`1 == 1` and `1 + 1 == 2`), yet the cell is added only once - the `if` runs per cell, not per diagonal. `4 + 5 = 9`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "visited", "1,1": "active" },
            },
            { kind: "calc", label: "total += mat[1][1]", left: "4", op: "+", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "(2,0): i + j == 2 → keep 7",
          body:
            "`2 + 0 = 2` → anti-diagonal again. `9 + 7 = 16`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "visited", "1,1": "visited", "2,0": "active" },
            },
            { kind: "calc", label: "total += mat[2][0]", left: "9", op: "+", right: "7", result: "16" },
            { kind: "vars", items: [{ name: "total", value: "16", state: "new" }] },
          ],
        },
        {
          title: "(2,2): i == j → keep 9",
          body:
            "Last diagonal cell: `2 == 2`. `16 + 9 = 25`. Every other cell - `(1,0)`, `(1,2)`, `(2,1)` - failed both tests and was skipped.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "visited", "1,1": "visited", "2,0": "visited", "2,2": "active" },
            },
            { kind: "calc", label: "total += mat[2][2]", left: "16", op: "+", right: "9", result: "25" },
            { kind: "vars", items: [{ name: "total", value: "25", state: "new" }] },
          ],
        },
        {
          title: "Return 25",
          body:
            "Five cells were kept (the two diagonals of a 3×3 share the center): `1 + 3 + 5 + 7 + 9 = 25`. The scan made 9 checks to find 5 useful cells - that is exactly the waste the next approaches remove.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "found", "0,2": "found", "1,1": "found", "2,0": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: "25", sub: "1 + 3 + 5 + 7 + 9" },
          ],
        },
      ],
    },
    {
      id: "row-by-row",
      name: "Row by row",
      tagline: "Each row contributes at most two cells - add them directly and skip the center duplicate.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(mat)",
        "total = 0",
        "for i in range(n):",
        "    total += mat[i][i]          # main diagonal",
        "    j = n - 1 - i               # mirrored column",
        "    if j != i:                  # not the shared center",
        "        total += mat[i][j]",
        "return total",
      ],
      code: `def diagonal_sum(mat):
    n = len(mat)
    total = 0
    for i in range(n):
        total += mat[i][i]
        j = n - 1 - i
        if j != i:
            total += mat[i][j]
    return total`,
      steps: [
        {
          title: "One row, two cells",
          body:
            "Row `i` touches the main diagonal at column `i` and the anti-diagonal at column `n - 1 - i`. One loop over rows is enough - no cell outside the diagonals is ever visited.\n\nWith `n = 3`: row 0 pairs columns 0 and 2, row 1 pairs 1 with itself, row 2 pairs 2 and 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "visited", "1,1": "visited", "2,0": "visited", "2,2": "visited" },
              caption: "row i touches columns i and n − 1 − i",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: add mat[0][0] = 1",
          body:
            "Main-diagonal cell first: `total = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "total += mat[0][0]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 0: j = 2, add 3",
          body:
            "Mirror column: `j = 3 - 1 - 0 = 2`. Is `j != i`? `2 != 0` is True, so add `mat[0][2] = 3`: `1 + 3 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "active" },
            },
            { kind: "calc", label: "total += mat[0][2]", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "j", value: "2" }, { name: "total", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 1: add mat[1][1] = 5",
          body:
            "Row 1: `total = 4 + 5 = 9`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "visited", "1,1": "active" },
            },
            { kind: "calc", label: "total += mat[1][1]", left: "4", op: "+", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "i = 1: j = 1 → center, skip",
          body:
            "The mirror is `j = 3 - 1 - 1 = 1` - the very cell we just added. `j != i` is False, so nothing is added: the center is counted once, here at the main-diagonal line.\n\n`total` stays 9.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "active" },
            },
            { kind: "calc", left: "j = 1", op: "!=", right: "i = 1", result: "False" },
            { kind: "vars", items: [{ name: "j", value: "1" }, { name: "total", value: "9" }] },
          ],
        },
        {
          title: "i = 2: add mat[2][2] = 9",
          body:
            "Row 2: `total = 9 + 9 = 18`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "visited", "2,2": "active" },
            },
            { kind: "calc", label: "total += mat[2][2]", left: "9", op: "+", right: "9", result: "18" },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "total", value: "18", state: "new" }] },
          ],
        },
        {
          title: "i = 2: j = 0, add 7",
          body:
            "`j = 3 - 1 - 2 = 0`, and `0 != 2` is True → add `mat[2][0] = 7`: `18 + 7 = 25`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "2,0": "active", "2,2": "visited" },
            },
            { kind: "calc", label: "total += mat[2][0]", left: "18", op: "+", right: "7", result: "25" },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "total", value: "25", state: "new" }] },
          ],
        },
        {
          title: "Return 25",
          body:
            "Exactly 5 cells were added - the 5 distinct diagonal cells - in only 3 loop iterations. `n` rows, two additions each: O(n) time, O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "found", "0,2": "found", "1,1": "found", "2,0": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: "25", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "both-then-subtract",
      name: "Both diagonals, then subtract",
      tagline: "Add both diagonals without any branch, then remove the center that an odd matrix counted twice.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(mat)",
        "total = 0",
        "for i in range(n):",
        "    total += mat[i][i]          # main diagonal",
        "    total += mat[i][n - 1 - i]  # anti-diagonal",
        "if n % 2 == 1:                 # odd → center counted twice",
        "    total -= mat[n // 2][n // 2]",
        "return total",
      ],
      code: `def diagonal_sum(mat):
    n = len(mat)
    total = 0
    for i in range(n):
        total += mat[i][i]
        total += mat[i][n - 1 - i]
    if n % 2 == 1:
        total -= mat[n // 2][n // 2]
    return total`,
      steps: [
        {
          title: "Sum both diagonals blindly",
          body:
            "Same loop, but now both cells of row `i` are always added - no `if` inside the loop at all. For `n = 3` that is 6 additions, while the two diagonals contain only 5 distinct cells.\n\nSo one cell is counted twice. Which one? The center, where the diagonals cross.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "visited", "1,1": "compare", "2,0": "visited", "2,2": "visited" },
              caption: "the center will be hit by both additions of row 1",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 + 3 = 4",
          body:
            "Row 0 adds `mat[0][0] = 1` and `mat[0][2] = 3`. The two cells are distinct, so both additions are useful: `total = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,2": "active" },
            },
            { kind: "calc", label: "row 0 contribution", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 1: 5 + 5 = 10",
          body:
            "Row 1 hits the same cell twice: `mat[1][1] = 5` is added for the main diagonal and again for the anti-diagonal. `total = 4 + 10 = 14` - already 5 too many.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "visited", "1,1": "active" },
            },
            { kind: "calc", label: "row 1 contribution", left: "5", op: "+", right: "5", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "14", state: "new" }] },
          ],
        },
        {
          title: "i = 2: 9 + 7 = 16",
          body:
            "Row 2 is distinct again: `9 + 7 = 16`. The running total is `14 + 16 = 30`, while the true answer is 25.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "visited", "2,0": "active", "2,2": "active" },
            },
            { kind: "calc", label: "row 2 contribution", left: "9", op: "+", right: "7", result: "16" },
            { kind: "vars", items: [{ name: "total", value: "30", state: "new" }] },
          ],
        },
        {
          title: "Odd n → fix the double count",
          body:
            "`n % 2` tells us whether the diagonals share a cell: for odd `n` they do, and that shared cell is `mat[n // 2][n // 2]`. Here `3 % 2 = 1`, so 5 must be removed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "compare" },
            },
            { kind: "calc", label: "n % 2", left: "3", op: "%", right: "2", result: "1", verdict: "match", verdictText: "odd → center was counted twice" },
            { kind: "vars", items: [{ name: "center", value: "mat[1][1] = 5" }] },
          ],
        },
        {
          title: "Subtract the center: 30 − 5",
          body:
            "One subtraction repairs the whole total: `30 - 5 = 25`. The even-`n` case never enters this branch, because an even matrix has no shared center.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "active" },
            },
            { kind: "calc", left: "30", op: "−", right: "5", result: "25" },
            { kind: "vars", items: [{ name: "total", value: "25", state: "new" }] },
          ],
        },
        {
          title: "Return 25",
          body:
            "Two diagonal sums minus the shared center: `15 + 15 - 5 = 25`. Still O(n) time and O(1) space, but the loop is branch-free - the center fix happens once, after the loop.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "found", "0,2": "found", "1,1": "found", "2,0": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: "25", sub: "main 15 + anti 15 − center 5" },
          ],
        },
      ],
    },
  ],
};
