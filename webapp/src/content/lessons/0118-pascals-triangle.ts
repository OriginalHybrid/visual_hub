import type { Lesson } from "../../lib/types";

export const pascalsTriangle: Lesson = {
  question: 118,
  statement:
    "Given an integer `numRows`, return the first `numRows` rows of Pascal's triangle. In Pascal's triangle each number is the sum of the two numbers directly above it, and every row starts and ends with 1.",
  example: {
    input: "numRows = 5",
    output: "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]",
    explanation: "Row 4 is built from row 3: 1, 1+3=4, 3+3=6, 3+1=4, 1.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "build-from-previous-row",
      name: "Build from the previous row",
      tagline: "Start every row as all 1s, then overwrite the interior cells with sums from the row above.",
      time: "O(numRows²)",
      space: "O(numRows²)",
      pseudocode: [
        "triangle = []",
        "for i in range(numRows):",
        "    row = [1] * (i + 1)          # edges are always 1",
        "    for j in range(1, i):       # only interior cells change",
        "        row[j] = triangle[i-1][j-1] + triangle[i-1][j]",
        "    triangle.append(row)",
        "return triangle",
      ],
      code: `def generate(numRows):
    triangle = []
    for i in range(numRows):
        row = [1] * (i + 1)
        for j in range(1, i):
            row[j] = triangle[i - 1][j - 1] + triangle[i - 1][j]
        triangle.append(row)
    return triangle`,
      steps: [
        {
          title: "Row 0: a single 1",
          body:
            "For `i = 0`, `row = [1] * 1`, so the row is just `[1]`. The interior loop `range(1, 0)` is empty - with one cell there is nothing between the edges.\n\nThis is the first row of the triangle.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [[1, "", "", "", ""]],
              states: { "0,0": "found" },
              caption: "row 0",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "row", value: "[1]" }] },
          ],
        },
        {
          title: "Row 1: two edges",
          body:
            "`i = 1` gives `row = [1, 1]`. `range(1, 1)` is still empty, so both cells stay 1 - every row i has exactly i + 1 entries, and the outermost ones are always edges.\n\nAppend the row and move on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
              ],
              states: { "0,0": "muted", "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "row", value: "[1, 1]" }] },
          ],
        },
        {
          title: "Row 2, j = 1: add the two above",
          body:
            "The first interior cell is `row[1]`. It sits directly under `triangle[1][0]` and `triangle[1][1]` - the two highlighted cells in row 1.\n\nCompute the sum first: `1 + 1 = 2`. The next step writes it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
              ],
              states: { "1,0": "active", "1,1": "active" },
              caption: "row[1] = triangle[1][0] + triangle[1][1]",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Row 2 is [1, 2, 1]",
          body:
            "Store the sum: `row[1] = 2`, so `row = [1, 2, 1]`, and `triangle.append(row)` adds it as the third row.\n\nThe edges stayed 1 because the inner loop never touches index 0 or index i.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
                [1, 2, 1, "", ""],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "row", value: "[1, 2, 1]" }] },
          ],
        },
        {
          title: "Row 3: two interior sums",
          body:
            "Row 3 has four cells, so `j` runs over 1 and 2.\n\n`j = 1`: `1 + 2 = 3`. `j = 2`: `2 + 1 = 3`. Both sums are computed from the finished row 2 before anything is written.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
                [1, 2, 1, "", ""],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Row 3 is [1, 3, 3, 1]",
          body:
            "Writing both sums gives `[1, 3, 3, 1]`, and the row is appended to the triangle.\n\nNotice the symmetry - each row is a mirror around its middle.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
                [1, 2, 1, "", ""],
                [1, 3, 3, 1, ""],
              ],
              states: { "3,0": "found", "3,1": "found", "3,2": "found", "3,3": "found" },
            },
          ],
        },
        {
          title: "Row 4: the middle is 3 + 3",
          body:
            "`j` runs over 1, 2, 3. The side cells are `1 + 3 = 4` and `3 + 1 = 4`; the middle one is `3 + 3 = 6` - the largest value so far.\n\nAll three sums are computed from row 3 before row 4 is written.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
                [1, 2, 1, "", ""],
                [1, 3, 3, 1, ""],
              ],
              states: { "3,0": "active", "3,1": "active", "3,2": "active", "3,3": "active" },
              caption: "each pair of neighbours above becomes one cell",
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Row 4 is [1, 4, 6, 4, 1]",
          body:
            "Write the sums and append: the triangle now has all `numRows = 5` rows.\n\nRow i costs i - 1 additions, so the total is about numRows²/2 - O(numRows²) time, and the output itself is O(numRows²) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
                [1, 2, 1, "", ""],
                [1, 3, 3, 1, ""],
                [1, 4, 6, 4, 1],
              ],
              states: { "4,0": "found", "4,1": "found", "4,2": "found", "4,3": "found", "4,4": "found" },
            },
          ],
        },
        {
          title: "Return the triangle",
          body: "`return triangle` hands back all five rows - exactly the expected output.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]",
              sub: "O(numRows²) time and space",
            },
          ],
        },
      ],
    },
    {
      id: "zip-neighbor-sums",
      name: "Neighbor sums with zip",
      tagline: "Pad the row with a zero on each side and add the two shifted copies pairwise - the next row falls out in one line.",
      time: "O(numRows²)",
      space: "O(numRows²)",
      pseudocode: [
        "triangle = []",
        "row = [1]",
        "for _ in range(numRows):",
        "    triangle.append(row)",
        "    left = [0] + row",
        "    right = row + [0]",
        "    row = [a + b for a, b in zip(left, right)]",
        "return triangle",
      ],
      code: `def generate(numRows):
    triangle = []
    row = [1]
    for _ in range(numRows):
        triangle.append(row)
        row = [a + b for a, b in zip([0] + row, row + [0])]
    return triangle`,
      steps: [
        {
          title: "Seed with row = [1]",
          body:
            "Same triangle, but now the next row is produced by one expression instead of a nested loop.\n\nWe start with `row = [1]`, which is row 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "row", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "triangle", value: "[]" }] },
          ],
        },
        {
          title: "Iteration 1: append [1]",
          body:
            "`triangle.append(row)` stores `[1]` as the first row.\n\nThen the loop prepares the next row from the same `row` value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [[1, "", "", "", ""]],
              states: { "0,0": "found" },
            },
            { kind: "array", label: "row", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "Pad and add: 0 + 1 and 1 + 0",
          body:
            "Prefix a 0 and suffix a 0: `[0] + [1] = [0, 1]` and `[1] + [0] = [1, 0]`. Add the two lists column by column: `0 + 1 = 1`, `1 + 0 = 1`.\n\nThe result `[1, 1]` becomes the new `row`.",
          pseudoLine: 7,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "padded pair",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "compare", "1,0": "compare" },
              caption: "left = [0] + row, right = row + [0]",
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Iteration 2: [1, 1] → [1, 2, 1]",
          body:
            "Append `[1, 1]`, then pad it to `[0, 1, 1]` and `[1, 1, 0]`. Column sums: `0+1=1`, `1+1=2`, `1+0=1`.\n\nThe middle column is where the 2 comes from.",
          pseudoLine: 7,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "padded pair",
              rows: [
                [0, 1, 1],
                [1, 1, 0],
              ],
              states: { "0,1": "compare", "1,1": "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "triangle rows", value: "2" }, { name: "row", value: "[1, 2, 1]" }] },
          ],
        },
        {
          title: "Iteration 3: → [1, 3, 3, 1]",
          body:
            "Append `[1, 2, 1]`; pad to `[0, 1, 2, 1]` and `[1, 2, 1, 0]`. Adding column-wise gives `[1, 3, 3, 1]`.\n\nEvery column is one addition - the zeros only create the 1s at the edges.",
          pseudoLine: 7,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "padded pair",
              rows: [
                [0, 1, 2, 1],
                [1, 2, 1, 0],
              ],
              states: { "0,2": "compare", "1,2": "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "row", value: "[1, 3, 3, 1]" }] },
          ],
        },
        {
          title: "Iteration 4: → [1, 4, 6, 4, 1]",
          body:
            "Append `[1, 3, 3, 1]`; pad to `[0, 1, 3, 3, 1]` and `[1, 3, 3, 1, 0]`. The middle column gives `3 + 3 = 6`.\n\nFour rows are stored and the fifth is ready.",
          pseudoLine: 7,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "padded pair",
              rows: [
                [0, 1, 3, 3, 1],
                [1, 3, 3, 1, 0],
              ],
              states: { "0,2": "compare", "1,2": "compare" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "row", value: "[1, 4, 6, 4, 1]" }] },
          ],
        },
        {
          title: "Iteration 5: append the last row",
          body:
            "`triangle.append(row)` stores `[1, 4, 6, 4, 1]` - the loop has run `numRows = 5` times. The row computed after it is never used, which is why the function simply returns what was appended.\n\nSame complexity as before, but the body is one expression.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
                [1, 2, 1, "", ""],
                [1, 3, 3, 1, ""],
                [1, 4, 6, 4, 1],
              ],
              states: { "4,0": "found", "4,1": "found", "4,2": "found", "4,3": "found", "4,4": "found" },
            },
          ],
        },
        {
          title: "Return the triangle",
          body: "`return triangle` gives all five rows. The padded zeros only existed inside the loop - they never appear in the result.",
          pseudoLine: 8,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]",
              sub: "one list comprehension per row",
            },
          ],
        },
      ],
    },
    {
      id: "binomial-coefficients",
      name: "Binomial coefficients",
      tagline: "Entry k of row r is C(r, k). Compute each entry from the previous one - no other row is ever read.",
      time: "O(numRows²)",
      space: "O(numRows²)",
      pseudocode: [
        "triangle = []",
        "for r in range(numRows):",
        "    row = [1]                    # C(r, 0) = 1",
        "    for k in range(1, r + 1):",
        "        row.append(row[-1] * (r - k + 1) // k)",
        "    triangle.append(row)",
        "return triangle",
      ],
      code: `def generate(numRows):
    triangle = []
    for r in range(numRows):
        row = [1]
        for k in range(1, r + 1):
            row.append(row[-1] * (r - k + 1) // k)
        triangle.append(row)
    return triangle`,
      steps: [
        {
          title: "Row 0: C(0, 0) = 1",
          body:
            "Entry `k` of row `r` is the binomial coefficient `C(r, k)`. Row 0 is `[1]`, and its inner loop never runs.\n\nThe recurrence for every other entry: `C(r, k) = C(r, k-1) × (r - k + 1) ÷ k`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [[1, "", "", "", ""]],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "r", value: "0" }, { name: "C(0, 0)", value: "1" }] },
          ],
        },
        {
          title: "r = 1, k = 1: 1 × 1 ÷ 1",
          body:
            "`row[-1] = 1`, `r - k + 1 = 1 - 1 + 1 = 1`, and `k = 1`. Multiply first, then divide: `1 × 1 = 1`, `1 ÷ 1 = 1`.\n\nAppend it: row 1 is `[1, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "÷", right: "1", result: "1" },
            { kind: "array", label: "row 1", values: [1, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "r = 2, k = 1: 1 × 2 ÷ 1",
          body:
            "Row 2 starts as `[1]`. For `k = 1`: `1 × (2 - 1 + 1) = 1 × 2 = 2`, then `2 ÷ 1 = 2`.\n\nSo `C(2, 1) = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "÷", right: "1", result: "2" },
            { kind: "array", label: "row 2 so far", values: [1, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "r = 2, k = 2: 2 × 1 ÷ 2",
          body:
            "Now `row[-1] = 2`, `r - k + 1 = 1`, `k = 2`: `2 × 1 = 2`, then `2 ÷ 2 = 1`.\n\nRow 2 is complete: `[1, 2, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "÷", right: "2", result: "1" },
            { kind: "array", label: "row 2", values: [1, 2, 1], states: { 2: "found" } },
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
                [1, 2, 1, "", ""],
              ],
            },
          ],
        },
        {
          title: "r = 4, k = 2: 4 × 3 ÷ 2 = 6",
          body:
            "Jump to the famous middle of row 4. `C(4, 1) = 4`, so `row[-1] = 4`; with `k = 2`: `4 × 3 = 12`, `12 ÷ 2 = 6`.\n\nThe division is always exact - `C(r, k-1) × (r-k+1)` is a multiple of `k`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "3", result: "12" },
            { kind: "calc", left: "12", op: "÷", right: "2", result: "6" },
            { kind: "array", label: "row 4 so far", values: [1, 4, 6], states: { 2: "found" } },
          ],
        },
        {
          title: "All rows from the formula",
          body:
            "Every row is computed independently - no row ever looks at another. The work is still O(numRows²) because row r has r + 1 entries.\n\nThis is the idea that solves the follow-up (Pascal's Triangle II) in O(k) time.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", "", ""],
                [1, 1, "", "", ""],
                [1, 2, 1, "", ""],
                [1, 3, 3, 1, ""],
                [1, 4, 6, 4, 1],
              ],
              states: { "4,2": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]",
              sub: "each entry is a binomial coefficient",
            },
          ],
        },
      ],
    },
  ],
};
