import type { Lesson } from "../../lib/types";

export const transposeMatrix: Lesson = {
  question: 867,
  statement:
    "Given an `m × n` matrix, return its transpose: an `n × m` matrix where the value at row `r`, column `c` moves to row `c`, column `r`. Rows become columns and columns become rows.",
  example: {
    input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
    output: "[[1,4,7],[2,5,8],[3,6,9]]",
    explanation: "Row 0 [1, 2, 3] becomes column 0, row 1 becomes column 1, row 2 becomes column 2.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "copy-into-new-grid",
      name: "Copy into a new grid",
      tagline: "The most literal transpose: read every cell and write it into the swapped position of a fresh matrix.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "m, n = rows, cols of matrix",
        "result = n x m grid of zeros",
        "for r in range(m):",
        "    for c in range(n):",
        "        result[c][r] = matrix[r][c]",
        "return result",
      ],
      code: `def transpose(matrix):
    m, n = len(matrix), len(matrix[0])
    result = [[0] * m for _ in range(n)]
    for r in range(m):
        for c in range(n):
            result[c][r] = matrix[r][c]
    return result`,
      steps: [
        {
          title: "Result shape: n rows × m columns",
          body:
            "A transpose swaps the dimensions: the input is `m × n`, so the result is `n × m`. Here both are 3 × 3, so only the values move.\n\nThe rule for every cell is `result[c][r] = matrix[r][c]` - the two indexes are simply exchanged. Start with an all-zero result.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
            {
              kind: "matrix",
              label: "result",
              rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
              caption: "allocated as n × m - nothing written yet",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Row 0: where do 1, 2, 3 go?",
          body:
            "Fix `r = 0` and walk `c = 0, 1, 2`. Each destination is `(c, 0)`, so the whole input row lands in **column 0** of the result: `1 → (0,0)`, `2 → (1,0)`, `3 → (2,0)`.\n\nThe three target cells are highlighted before anything is written - they are still zeros.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare" },
              caption: "target column 0",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 1" },
                { name: "matrix[r][c]", value: "2" },
                { name: "result[c][r]", value: "result[1][0]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Write column 0: 1, 2, 3",
          body:
            "Now perform the three assignments: `result[0][0] = 1`, `result[1][0] = 2`, `result[2][0] = 3`.\n\nThe input row is marked done and the result has its first column.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 0, 0], [2, 0, 0], [3, 0, 0]],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
              caption: "column 0 is done",
            },
          ],
        },
        {
          title: "Row 1: 4, 5, 6 → column 1",
          body:
            "`r = 1` now. The destination of `(1, c)` is `(c, 1)`: `4 → (0,1)`, `5 → (1,1)`, `6 → (2,1)`.\n\nColumn 1 of the result is the target this time.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 0, 0], [2, 0, 0], [3, 0, 0]],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "0,1": "compare", "1,1": "compare", "2,1": "compare" },
              caption: "target column 1",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "1, 2" },
                { name: "matrix[r][c]", value: "6" },
                { name: "result[c][r]", value: "result[2][1]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Write column 1: 4, 5, 6",
          body: "`result[0][1] = 4`, `result[1][1] = 5`, `result[2][1] = 6`. Two columns done, one to go.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "1,0": "visited", "1,1": "visited", "1,2": "visited" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 4, 0], [2, 5, 0], [3, 6, 0]],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
              caption: "column 1 is done",
            },
          ],
        },
        {
          title: "Row 2: 7, 8, 9 → column 2",
          body:
            "Last row. `(2, c)` goes to `(c, 2)`: `7 → (0,2)`, `8 → (1,2)`, `9 → (2,2)` - the final column.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 4, 0], [2, 5, 0], [3, 6, 0]],
              states: { "0,2": "compare", "1,2": "compare", "2,2": "compare" },
              caption: "target column 2",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "2, 0" },
                { name: "matrix[r][c]", value: "7" },
                { name: "result[c][r]", value: "result[0][2]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Write column 2 - result complete",
          body:
            "`result[0][2] = 7`, `result[1][2] = 8`, `result[2][2] = 9`. Every input cell was written exactly once: `m · n` reads and `m · n` writes.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "visited", "2,1": "visited", "2,2": "visited" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 4, 7], [2, 5, 8], [3, 6, 9]],
              states: { "0,2": "found", "1,2": "found", "2,2": "found" },
              caption: "all cells written",
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "The new grid is the transpose. This always works - square or not - at the cost of a second `m × n` grid in memory.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "result", rows: [[1, 4, 7], [2, 5, 8], [3, 6, 9]] },
            { kind: "answer", label: "return", value: "[[1,4,7],[2,5,8],[3,6,9]]", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "zip-rows",
      name: "Zip the rows",
      tagline: "zip(*matrix) walks all rows in lockstep, handing back one column at a time - the Pythonic transpose.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "for column in zip(*matrix):   # one value from each row",
        "    collect column as a list",
        "return the collected lists",
      ],
      code: `def transpose(matrix):
    return [list(column) for column in zip(*matrix)]`,
      steps: [
        {
          title: "zip(*matrix) lines the rows up",
          body:
            "The `*` unpacks the rows as separate arguments - `zip([1,2,3], [4,5,6], [7,8,9])`. `zip` then walks all three in lockstep and yields one tuple per round, so each tuple is a whole column.\n\nThree rows of length three produce three tuples.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], caption: "three rows, each unpacked as an argument" },
            { kind: "vars", items: [{ name: "zip receives", value: "3 sequences" }, { name: "will yield", value: "3 tuples" }] },
          ],
        },
        {
          title: "First tuple: (1, 4, 7)",
          body:
            "Round 1 takes the first element of every row: 1 from row 0, 4 from row 1, 7 from row 2.\n\nThat is exactly column 0 of the input - and it will become row 0 of the result.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
              caption: "first element of each row",
            },
            { kind: "vars", items: [{ name: "next tuple", value: "(1, 4, 7)", state: "active" }] },
          ],
        },
        {
          title: "list((1, 4, 7)) → row 0",
          body:
            "The comprehension wraps each tuple in `list`, producing `[1, 4, 7]` - the first row of the transpose.\n\nThe source column is marked done and the result row is written.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 4, 7], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
              caption: "row 0 is done",
            },
          ],
        },
        {
          title: "Second tuple: (2, 5, 8)",
          body:
            "Round 2 takes the second element of every row: `2, 5, 8` - column 1. Wrapped in `list` it becomes result row 1.\n\nNo indexes are ever written by hand; `zip` does the swapping.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "0,1": "active", "1,1": "active", "2,1": "active" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 4, 7], [2, 5, 8], [0, 0, 0]],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
              caption: "row 1 is done",
            },
            { kind: "vars", items: [{ name: "next tuple", value: "(2, 5, 8)", state: "active" }] },
          ],
        },
        {
          title: "Third tuple: (3, 6, 9)",
          body:
            "Round 3 takes the last element of every row: `3, 6, 9` → result row 2. The source is exhausted and `zip` stops.\n\nThe full transpose is `[[1,4,7],[2,5,8],[3,6,9]]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,2": "active", "1,2": "active", "2,2": "active" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 4, 7], [2, 5, 8], [3, 6, 9]],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "row 2 is done - all three rows built",
            },
          ],
        },
        {
          title: "Return the list of lists",
          body:
            "One line replaces the nested loops. It is the same O(m·n) work - each element is touched once - but `zip` handles non-square matrices for free.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "result", rows: [[1, 4, 7], [2, 5, 8], [3, 6, 9]] },
            { kind: "answer", label: "return", value: "[[1,4,7],[2,5,8],[3,6,9]]", sub: "one comprehension, any shape" },
          ],
        },
      ],
    },
    {
      id: "swap-diagonal",
      name: "Swap across the diagonal",
      tagline: "For a square matrix, every pair (r, c) and (c, r) just trades places - do it in place with O(1) extra space.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(matrix)                # square only",
        "for r in range(n):",
        "    for c in range(r + 1, n):   # only above the diagonal",
        "        swap matrix[r][c] and matrix[c][r]",
        "return matrix",
      ],
      code: `def transpose(matrix):
    n = len(matrix)
    for r in range(n):
        for c in range(r + 1, n):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
    return matrix`,
      steps: [
        {
          title: "Only pairs across the diagonal",
          body:
            "When the matrix is square, `(r, c)` and `(c, r)` are two cells of the same grid - so instead of copying, just swap them. The diagonal `(r, r)` maps to itself and never moves.\n\nVisiting only `c > r` handles every pair exactly once.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "muted", "1,1": "muted", "2,2": "muted" },
              caption: "the diagonal (muted) stays put",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "pairs to swap", value: "3" }] },
          ],
        },
        {
          title: "First pair: (0,1) and (1,0)",
          body:
            "Read the two values before touching anything: `matrix[0][1] = 2` and `matrix[1][0] = 4`.\n\nBoth are highlighted - the swap has not happened yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "matrix[0][1]", value: "2" },
                { name: "matrix[1][0]", value: "4" },
                { name: "action", value: "swap", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Swap: 2 ↔ 4",
          body:
            "The tuple assignment exchanges both cells at once: `matrix[0][1] = 4` and `matrix[1][0] = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 4, 3], [2, 5, 6], [7, 8, 9]],
              states: { "0,1": "found", "1,0": "found" },
              caption: "2 and 4 traded places",
            },
          ],
        },
        {
          title: "Next pair: (0,2) and (2,0)",
          body: "`r = 0`, `c = 2`: read `matrix[0][2] = 3` and `matrix[2][0] = 7`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 4, 3], [2, 5, 6], [7, 8, 9]],
              states: { "0,2": "compare", "2,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "matrix[0][2]", value: "3" },
                { name: "matrix[2][0]", value: "7" },
                { name: "action", value: "swap", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Swap: 3 ↔ 7",
          body: "Now `matrix[0][2] = 7` and `matrix[2][0] = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 4, 7], [2, 5, 6], [3, 8, 9]],
              states: { "0,2": "found", "2,0": "found" },
            },
          ],
        },
        {
          title: "Last pair: (1,2) and (2,1)",
          body: "`r = 1`, `c = 2`: read `matrix[1][2] = 6` and `matrix[2][1] = 8`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 4, 7], [2, 5, 6], [3, 8, 9]],
              states: { "1,2": "compare", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "matrix[1][2]", value: "6" },
                { name: "matrix[2][1]", value: "8" },
                { name: "action", value: "swap", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Swap: 6 ↔ 8 - done",
          body: "The last pair trades places and the loop ends. Every off-diagonal cell has been exchanged exactly once.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 4, 7], [2, 5, 8], [3, 6, 9]],
              states: { "1,2": "found", "2,1": "found" },
              caption: "the transpose, built in place",
            },
          ],
        },
        {
          title: "Return matrix",
          body:
            "No second grid was ever allocated - only a temporary for the tuple swap. That is the space win: O(1) extra.\n\nThe catch: it only works when rows = cols. For an `m × n` matrix there is no `matrix[n][m]`, so use the new-grid or zip version instead.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Square only",
            text: "In-place transpose assumes m == n. On a 2 × 3 matrix the swap indexes would run out of bounds.",
          },
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 4, 7], [2, 5, 8], [3, 6, 9]] },
            { kind: "answer", label: "return", value: "[[1,4,7],[2,5,8],[3,6,9]]", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
