import type { Lesson } from "../../lib/types";

export const rotateImage: Lesson = {
  question: 48,
  statement:
    "You are given an `n × n` 2D matrix representing an image. Rotate it 90 degrees clockwise, in place. A cell at row `i`, column `j` always lands at row `j`, column `n − 1 − i`.",
  example: {
    input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
    output: "[[7,4,1],[8,5,2],[9,6,3]]",
    explanation: "The top row 1, 2, 3 becomes the right column, and the left column 1, 4, 7 becomes the top row reversed.",
  },
  tags: ["Array", "Math", "Matrix"],
  approaches: [
    {
      id: "extra-matrix",
      name: "Copy into a new matrix",
      tagline: "The most literal rotation: send every cell straight to its rotated position in a fresh grid.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "n = len(matrix)",
        "new = [[0] * n for _ in range(n)]",
        "for i in range(n):",
        "    for j in range(n):",
        "        dest row, dest col = j, n - 1 - i",
        "        new[dest row][dest col] = matrix[i][j]",
        "matrix[:] = new",
        "return matrix",
      ],
      code: `def rotate(matrix):
    n = len(matrix)
    new = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            new[j][n - 1 - i] = matrix[i][j]
    matrix[:] = new
    return matrix`,
      steps: [
        {
          title: "Where does a cell go?",
          body:
            "A 90° clockwise turn sends `(i, j)` to `(j, n − 1 − i)`: the old row index becomes the new column, and the old column is measured from the right edge.\n\nWith `n = 3`: `(0,0) → (0,2)`, `(0,1) → (1,2)`, `(2,0) → (0,0)`. The literal plan: write every cell into a fresh grid with that formula, then copy the grid back.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
            { kind: "matrix", label: "new", rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0]], caption: "allocated, nothing written yet" },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Row 0: 1, 2, 3 → last column",
          body:
            "Fix `i = 0` and walk `j = 0, 1, 2`. The destination column is `n − 1 − i = 2` for all three, while the destination row is just `j`:\n\n`(0,0) → (0,2)`, `(0,1) → (1,2)`, `(0,2) → (2,2)`.\n\nThe three target cells are highlighted in `new` before anything is written.",
          pseudoLine: 5,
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
              label: "new",
              rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,2": "active", "1,2": "active", "2,2": "active" },
              caption: "destinations for row 0",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "dest row", value: "j" },
                { name: "dest col", value: "n − 1 − i = 2" },
              ],
            },
          ],
        },
        {
          title: "Row 0 copied",
          body:
            "The three assignments run: `new[0][2] = 1`, `new[1][2] = 2`, `new[2][2] = 3`. Row 0 of `matrix` is fully read and will never be touched again.",
          pseudoLine: 6,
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
              label: "new",
              rows: [[0, 0, 1], [0, 0, 2], [0, 0, 3]],
              states: { "0,2": "found", "1,2": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Row 1: 4, 5, 6 → middle column",
          body:
            "`i = 1` gives destination column `n − 1 − i = 1`: `(1,0) → (0,1)`, `(1,1) → (1,1)`, `(1,2) → (2,1)`.\n\nThe middle row becomes the middle column.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            {
              kind: "matrix",
              label: "new",
              rows: [[0, 4, 1], [0, 5, 2], [0, 6, 3]],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "dest col", value: "n − 1 − i = 1" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 7, 8, 9 → first column",
          body:
            "`i = 2` gives destination column `0`: `(2,0) → (0,0)`, `(2,1) → (1,0)`, `(2,2) → (2,0)`.\n\nAfter this row `new` holds the complete rotated image.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            {
              kind: "matrix",
              label: "new",
              rows: [[7, 4, 1], [8, 5, 2], [9, 6, 3]],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "dest col", value: "n − 1 − i = 0" },
              ],
            },
          ],
        },
        {
          title: "Copy back into matrix",
          body:
            "`matrix[:] = new` replaces the contents of the original list, so the caller's matrix becomes `[[7,4,1],[8,5,2],[9,6,3]]`.\n\nEach cell is written once: O(n²) time - but the second grid costs O(n²) memory. The next approaches rotate in place.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[7, 4, 1], [8, 5, 2], [9, 6, 3]] },
            {
              kind: "answer",
              label: "return",
              value: "[[7,4,1],[8,5,2],[9,6,3]]",
              sub: "O(n²) time · O(n²) space",
            },
          ],
        },
      ],
    },
    {
      id: "transpose-reverse",
      name: "Transpose + reverse rows",
      tagline: "Mirror across the main diagonal, then flip every row - two simple passes, no extra grid.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(matrix)",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        swap matrix[i][j] with matrix[j][i]",
        "for row in matrix:",
        "    row.reverse()",
        "return matrix",
      ],
      code: `def rotate(matrix):
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
    return matrix`,
      steps: [
        {
          title: "Transpose, then flip each row",
          body:
            "A clockwise rotation is the same as two reflections: transpose across the main diagonal (`(i,j) ↔ (j,i)`), then reverse every row left-to-right.\n\nBoth reflections are pure swaps - no second grid. Watch each pass on the 3×3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
            {
              kind: "matrix",
              label: "goal",
              rows: [[7, 4, 1], [8, 5, 2], [9, 6, 3]],
              caption: "what we should end up with",
            },
          ],
        },
        {
          title: "Swap (0,1) ↔ (1,0): 2 ↔ 4",
          body:
            "Only the upper triangle is visited (`j > i`), since the lower triangle is the same pair seen from the other side - swapping twice would undo the work.\n\nFirst pair: `matrix[0][1] = 2` and `matrix[1][0] = 4` trade places.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "before",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,1": "active", "1,0": "compare" },
              caption: "swap 2 ↔ 4",
            },
            {
              kind: "matrix",
              label: "after",
              rows: [[1, 4, 3], [2, 5, 6], [7, 8, 9]],
              states: { "0,1": "found", "1,0": "found" },
            },
          ],
        },
        {
          title: "Swap (0,2) ↔ (2,0): 3 ↔ 7",
          body:
            "Next pair in the upper triangle: `matrix[0][2] = 3` and `matrix[2][0] = 7`.\n\nThe two values are exchanged, nothing else moves.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "before",
              rows: [[1, 4, 3], [2, 5, 6], [7, 8, 9]],
              states: { "0,2": "active", "2,0": "compare" },
              caption: "swap 3 ↔ 7",
            },
            {
              kind: "matrix",
              label: "after",
              rows: [[1, 4, 7], [2, 5, 6], [3, 8, 9]],
              states: { "0,2": "found", "2,0": "found" },
            },
          ],
        },
        {
          title: "Swap (1,2) ↔ (2,1): 6 ↔ 8",
          body:
            "Last pair of the upper triangle: `matrix[1][2] = 6` and `matrix[2][1] = 8`.\n\nThe matrix now equals its transpose - `[[1,4,7],[2,5,8],[3,6,9]]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "before",
              rows: [[1, 4, 7], [2, 5, 6], [3, 8, 9]],
              states: { "1,2": "active", "2,1": "compare" },
              caption: "swap 6 ↔ 8",
            },
            {
              kind: "matrix",
              label: "after",
              rows: [[1, 4, 7], [2, 5, 8], [3, 6, 9]],
              states: { "1,2": "found", "2,1": "found" },
              caption: "transpose complete",
            },
          ],
        },
        {
          title: "Reverse row 0: [1, 4, 7] → [7, 4, 1]",
          body:
            "Now flip every row. Row 0 becomes `[7, 4, 1]` - exactly the rotated first row, because the old first column turned into this row and now reads bottom-to-top.\n\n`row.reverse()` is itself a two-pointer swap loop: O(n) per row.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "after reversing row 0",
              rows: [[7, 4, 1], [2, 5, 8], [3, 6, 9]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "array",
              label: "row 0",
              values: [1, 4, 7],
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              caption: "reversed in place → 7, 4, 1",
            },
          ],
        },
        {
          title: "Every row reversed → answer",
          body:
            "Rows 1 and 2 also flip: `[2,5,8] → [8,5,2]`, `[3,6,9] → [9,6,3]`.\n\nFinal matrix `[[7,4,1],[8,5,2],[9,6,3]]` - O(n²) time, O(1) extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[7, 4, 1], [8, 5, 2], [9, 6, 3]] },
            {
              kind: "answer",
              label: "return",
              value: "[[7,4,1],[8,5,2],[9,6,3]]",
              sub: "O(n²) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "four-way-swap",
      name: "Four-way cycle swap",
      tagline: "One pass over a quarter of the grid: four cells rotate at once, each reusing the next one's slot.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(matrix)",
        "for i in range(n // 2):                  # layers, outside in",
        "    for j in range(i, n - 1 - i):        # cells of this ring",
        "        tmp = matrix[i][j]                        # save top",
        "        matrix[i][j] = matrix[n-1-j][i]            # left -> top",
        "        matrix[n-1-j][i] = matrix[n-1-i][n-1-j]    # bottom -> left",
        "        matrix[n-1-i][n-1-j] = matrix[j][n-1-i]    # right -> bottom",
        "        matrix[j][n-1-i] = tmp                     # top -> right",
        "return matrix",
      ],
      code: `def rotate(matrix):
    n = len(matrix)
    for i in range(n // 2):
        for j in range(i, n - 1 - i):
            tmp = matrix[i][j]
            matrix[i][j] = matrix[n - 1 - j][i]
            matrix[n - 1 - j][i] = matrix[n - 1 - i][n - 1 - j]
            matrix[n - 1 - i][n - 1 - j] = matrix[j][n - 1 - i]
            matrix[j][n - 1 - i] = tmp
    return matrix`,
      steps: [
        {
          title: "One cycle moves four cells",
          body:
            "Think in rings. The outer ring of a 3×3 holds 8 cells, the center is a single fixed cell. A clockwise turn slides each cell of a ring four places: top → right → bottom → left → top.\n\nSo four cells can rotate at once: save one value in `tmp`, then shift the other three into place. `i` selects the ring, `j` walks along its top edge.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,2": "active",
                "2,2": "active",
                "2,1": "active",
                "2,0": "active",
                "1,0": "active",
              },
              caption: "outer ring · each cycle handles 4 of its cells",
            },
            {
              kind: "vars",
              items: [
                { name: "i (layer)", value: "0" },
                { name: "j (cell)", value: "0, 1" },
              ],
            },
          ],
        },
        {
          title: "Cycle j = 0: corners 1, 3, 9, 7",
          body:
            "For `i = 0, j = 0` the cycle touches the four corners: top `(0,0) = 1`, right `(0,2) = 3`, bottom `(2,2) = 9`, left `(2,0) = 7`.\n\nRead them first, then shift: top ← left ← bottom ← right ← top. `tmp = 1` is saved because `(0,0)` is the first cell overwritten.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              states: { "0,0": "active", "0,2": "compare", "2,2": "compare", "2,0": "compare" },
              caption: "top=1 · right=3 · bottom=9 · left=7",
            },
            { kind: "vars", items: [{ name: "tmp (saved top)", value: "1" }] },
          ],
        },
        {
          title: "Two shifts: 7 → (0,0), 9 → (2,0)",
          body:
            "`matrix[0][0] = matrix[2][0]` puts 7 on top; `matrix[2][0] = matrix[2][2]` puts 9 on the left.\n\nNotice the temporary duplicates - values are copied, and the old copies vanish when their cell is overwritten.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[7, 2, 3], [4, 5, 6], [9, 8, 9]],
              states: { "0,0": "found", "2,0": "found", "2,2": "active" },
              caption: "7 and 9 moved; the 9 at (2,2) is still the old copy",
            },
            { kind: "vars", items: [{ name: "tmp", value: "1" }] },
          ],
        },
        {
          title: "Close the cycle: 3 → (2,2), 1 → (0,2)",
          body:
            "`matrix[2][2] = matrix[0][2]` moves 3 down; finally `matrix[0][2] = tmp` puts the saved 1 on the right.\n\nOne cycle done - the corners are now 7, 1, 3, 9 in their rotated places.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[7, 2, 1], [4, 5, 6], [9, 8, 3]],
              states: { "0,2": "found", "2,2": "found" },
              caption: "1 → right, 3 → bottom, 9 → left, 7 → top",
            },
            { kind: "vars", items: [{ name: "tmp", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "Cycle j = 1: edge middles 2, 6, 8, 4",
          body:
            "`j` advances to 1: top `(0,1) = 2`, right `(1,2) = 6`, bottom `(2,1) = 8`, left `(1,0) = 4`.\n\nSame shift with `tmp = 2`: top ← 4, left ← 8, bottom ← 6, right ← 2. The inner loop then ends - for n = 3, `j` only takes 0 and 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "before",
              rows: [[7, 2, 1], [4, 5, 6], [9, 8, 3]],
              states: { "0,1": "active", "1,2": "compare", "2,1": "compare", "1,0": "compare" },
              caption: "top=2 · right=6 · bottom=8 · left=4",
            },
            {
              kind: "matrix",
              label: "after",
              rows: [[7, 4, 1], [8, 5, 2], [9, 6, 3]],
              states: { "0,1": "found", "1,2": "found", "2,1": "found", "1,0": "found" },
            },
          ],
        },
        {
          title: "Done: O(n²) time, O(1) space",
          body:
            "The outer loop also ends after one layer, and the center `(1,1)` never needs to move - a 90° turn leaves it exactly where it is. Every cell is written exactly once, entirely in place.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[7, 4, 1], [8, 5, 2], [9, 6, 3]],
              states: { "1,1": "muted" },
              caption: "center stays 5",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[7,4,1],[8,5,2],[9,6,3]]",
              sub: "O(n²) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
