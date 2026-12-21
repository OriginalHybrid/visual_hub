import type { Lesson } from "../../lib/types";

export const pascalsTriangleII: Lesson = {
  question: 119,
  statement:
    "Given an integer `rowIndex`, return the `rowIndex`-th row (0-indexed) of Pascal's triangle. Each entry is the sum of the two entries directly above it, and every row starts and ends with 1.",
  example: {
    input: "rowIndex = 3",
    output: "[1,3,3,1]",
    explanation: "Rows 0-3 are [1], [1,1], [1,2,1], [1,3,3,1] - the middle 3s come from 1+2 and 2+1.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "build-whole-triangle",
      name: "Build the whole triangle",
      tagline: "Generate every row up to rowIndex with the usual Pascal rule, then return the last one.",
      time: "O(rowIndex²)",
      space: "O(rowIndex²)",
      pseudocode: [
        "triangle = [[1]]",
        "for i in range(1, rowIndex + 1):",
        "    prev = triangle[-1]",
        "    row = [1]",
        "    for j in range(1, i):",
        "        row.append(prev[j - 1] + prev[j])",
        "    row.append(1)              # right edge",
        "    triangle.append(row)",
        "return triangle[rowIndex]",
      ],
      code: `def get_row(rowIndex):
    triangle = [[1]]
    for i in range(1, rowIndex + 1):
        prev = triangle[-1]
        row = [1]
        for j in range(1, i):
            row.append(prev[j - 1] + prev[j])
        row.append(1)
        triangle.append(row)
    return triangle[rowIndex]`,
      steps: [
        {
          title: "Target row 3, start from [1]",
          body:
            "`rowIndex = 3` means the fourth row. The triangle starts with row 0 = `[1]`, and we grow it until index 3 exists.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [[1, "", "", ""]],
              states: { "0,0": "found" },
              caption: "row 0",
            },
            { kind: "vars", items: [{ name: "rowIndex", value: "3" }] },
          ],
        },
        {
          title: "Row 1: edges only",
          body:
            "`i = 1`: `prev = [1]`, `row` starts as `[1]`, the interior loop is empty, and the right edge is appended - `[1, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", ""],
                [1, 1, "", ""],
              ],
              states: { "0,0": "muted", "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "prev", value: "[1]" }] },
          ],
        },
        {
          title: "Row 2: compute 1 + 1",
          body:
            "`i = 2`, `prev = [1, 1]`. The only interior index is `j = 1`: take `prev[0]` and `prev[1]` → `1 + 1 = 2`.\n\nCompute before appending.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", ""],
                [1, 1, "", ""],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Row 2 = [1, 2, 1]",
          body: "Append the sum, then the right edge: `[1, 2, 1]`. The triangle now has three rows.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", ""],
                [1, 1, "", ""],
                [1, 2, 1, ""],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Row 3: 1 + 2",
          body: "`i = 3`, `prev = [1, 2, 1]`. For `j = 1`: `prev[0] + prev[1] = 1 + 2 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", ""],
                [1, 1, "", ""],
                [1, 2, 1, ""],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Row 3: 2 + 1",
          body: "For `j = 2`: `prev[1] + prev[2] = 2 + 1 = 3`. Mirror position, same value - the row is symmetric.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", ""],
                [1, 1, "", ""],
                [1, 2, 1, ""],
              ],
              states: { "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Row 3 = [1, 3, 3, 1]",
          body: "Append both sums plus the right edge → `[1, 3, 3, 1]`. Index 3 now exists, so the loop stops.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [1, "", "", ""],
                [1, 1, "", ""],
                [1, 2, 1, ""],
                [1, 3, 3, 1],
              ],
              states: { "3,0": "found", "3,1": "found", "3,2": "found", "3,3": "found" },
            },
          ],
        },
        {
          title: "Return triangle[3]",
          body:
            "Return `triangle[3] = [1, 3, 3, 1]`.\n\nWe built four rows just to return one - the next approaches avoid keeping the whole triangle.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "[1,3,3,1]", sub: "O(rowIndex²) space" }],
        },
      ],
    },
    {
      id: "rebuild-row",
      name: "Rebuild one row at a time",
      tagline: "Keep only the previous row and build the next into a fresh list - O(k) space instead of the whole triangle.",
      time: "O(rowIndex²)",
      space: "O(rowIndex)",
      pseudocode: [
        "row = [1]",
        "for i in range(1, rowIndex + 1):",
        "    nxt = [1]",
        "    for j in range(1, i):",
        "        nxt.append(row[j - 1] + row[j])",
        "    nxt.append(1)          # right edge",
        "    row = nxt",
        "return row",
      ],
      code: `def get_row(rowIndex):
    row = [1]
    for i in range(1, rowIndex + 1):
        nxt = [1]
        for j in range(1, i):
            nxt.append(row[j - 1] + row[j])
        nxt.append(1)
        row = nxt
    return row`,
      steps: [
        {
          title: "Start with row = [1]",
          body:
            "Keep only the current row. `i` counts which row we are building, from 1 up to `rowIndex`.\n\nEach pass creates the next row in `nxt` and then replaces `row` with it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "row", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "rowIndex", value: "3" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "i = 1: build [1, 1]",
          body: "`nxt = [1]`; the interior loop is empty; append the right edge → `[1, 1]`; replace `row` with `nxt`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "row (old)", values: [1], states: { 0: "muted" } },
            { kind: "array", label: "nxt", values: [1, 1], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "i = 2: compute 1 + 1",
          body: "`row = [1, 1]`, `nxt = [1]`. For `j = 1`: `row[0] + row[1] = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "row", values: [1, 1], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "nxt", values: [1] },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 2: row = [1, 2, 1]",
          body: "Append 2, append the right edge, and assign: `row = [1, 2, 1]`. The old row is discarded.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "row", values: [1, 2, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 3: 1 + 2 = 3",
          body: "`row = [1, 2, 1]`. For `j = 1`: `1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "row", values: [1, 2, 1], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "nxt", values: [1] },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "i = 3: 2 + 1 = 3",
          body:
            "For `j = 2`: `row[1] + row[2] = 2 + 1 = 3`.\n\nBoth sums are read from the **old** `row` - `nxt` is a separate list, so nothing is overwritten too early.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "row", values: [1, 2, 1], states: { 1: "active", 2: "active" } },
            { kind: "array", label: "nxt", values: [1, 3] },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "i = 3: row = [1, 3, 3, 1]",
          body: "Finish `nxt` with the right edge and assign: `row = [1, 3, 3, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "row", values: [1, 3, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Return row",
          body:
            "At most two rows exist at any time, so extra space is O(k) instead of O(k²) - that is the gain over the previous approach, at the same O(k²) time.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[1,3,3,1]", sub: "O(rowIndex) extra space" }],
        },
      ],
    },
    {
      id: "in-place-backward",
      name: "In-place backward update",
      tagline: "One array, updated right to left: row[j] += row[j-1] never reads a value it already overwrote.",
      time: "O(rowIndex²)",
      space: "O(rowIndex)",
      pseudocode: [
        "row = [1] * (rowIndex + 1)",
        "for i in range(1, rowIndex + 1):",
        "    for j in range(i - 1, 0, -1):   # right to left",
        "        row[j] += row[j - 1]",
        "return row",
      ],
      code: `def get_row(rowIndex):
    row = [1] * (rowIndex + 1)
    for i in range(1, rowIndex + 1):
        for j in range(i - 1, 0, -1):
            row[j] += row[j - 1]
    return row`,
      steps: [
        {
          title: "Allocate four 1s",
          body:
            "The answer row has `rowIndex + 1 = 4` entries, so start with `[1, 1, 1, 1]`. Each update `row[j] += row[j-1]` turns this seed into the real row - no second list is ever created.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "row", values: [1, 1, 1, 1], caption: "target: row 3 (4 entries)" },
            { kind: "vars", items: [{ name: "rowIndex", value: "3" }] },
          ],
        },
        {
          title: "i = 1: nothing to do",
          body:
            "`j` runs `range(i - 1, 0, -1) = range(0, 0, -1)` - empty. A two-entry row `[1, 1]` needs no additions.\n\nThat is why the first real work happens at `i = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "row", values: [1, 1, 1, 1], states: { 0: "muted", 1: "active" } },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "j range", value: "empty" }] },
          ],
        },
        {
          title: "i = 2: compute row[1] + row[0]",
          body:
            "`j = 1`: the new value is `row[1] + row[0] = 1 + 1 = 2`.\n\nCompute it first - the write comes next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "row", values: [1, 1, 1, 1], states: { 0: "compare", 1: "active" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Write row[1] = 2",
          body: "`row[1] += row[0]` makes the row `[1, 2, 1, 1]`. The first two entries are now exactly row 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "row", values: [1, 2, 1, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 3, j = 2: compute 1 + 2",
          body:
            "`j` starts at `i - 1 = 2`: `row[2] + row[1] = 1 + 2 = 3`.\n\nAgain: compute, then write.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "row", values: [1, 2, 1, 1], states: { 1: "compare", 2: "active" } },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Write row[2] = 3",
          body: "Now `row = [1, 2, 3, 1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "row", values: [1, 2, 3, 1], states: { 2: "found" } },
          ],
        },
        {
          title: "j = 1: compute 2 + 1",
          body:
            "`j` moves left: `row[1] + row[0] = 2 + 1 = 3`. Note `row[1]` is still the old 2 - the write at `j = 2` never touched it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "row", values: [1, 2, 3, 1], states: { 0: "compare", 1: "active" } },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Write row[1] = 3 → [1, 3, 3, 1]",
          body: "The row is complete: `[1, 3, 3, 1]`.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why right to left",
            text: "If j went forward, row[1] would already be 3 when computing row[2], giving 1 + 3 = 4 instead of 3. Updating backward guarantees row[j-1] is still the previous value.",
          },
          visual: [
            { kind: "array", label: "row", values: [1, 3, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Return [1, 3, 3, 1]",
          body:
            "One array of length k, updated in place: O(k) space and O(k²) time, with no second list ever allocated.\n\nThat is the classic interview answer for the follow-up.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "[1,3,3,1]", sub: "O(k) space · O(k²) time" }],
        },
      ],
    },
    {
      id: "binomial-coefficients",
      name: "Binomial coefficients",
      tagline: "Entry k is C(rowIndex, k). Build the row with one multiply and one divide per entry - O(k) time, no previous row.",
      time: "O(rowIndex)",
      space: "O(1) extra",
      pseudocode: [
        "row = [1]                     # C(rowIndex, 0)",
        "for k in range(1, rowIndex + 1):",
        "    row.append(row[-1] * (rowIndex - k + 1) // k)",
        "return row",
      ],
      code: `def get_row(rowIndex):
    row = [1]
    for k in range(1, rowIndex + 1):
        row.append(row[-1] * (rowIndex - k + 1) // k)
    return row`,
      steps: [
        {
          title: "Start with C(3, 0) = 1",
          body:
            "The `k`-th entry of row `rowIndex` is `C(rowIndex, k)`. The first entry is always 1.\n\nEach next entry follows from the previous one: `C(n, k) = C(n, k-1) × (n - k + 1) ÷ k`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "row", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "rowIndex", value: "3" }, { name: "k", value: "0" }] },
          ],
        },
        {
          title: "k = 1: 1 × 3 ÷ 1 = 3",
          body:
            "`row[-1] = 1` and `rowIndex - k + 1 = 3`: multiply `1 × 3 = 3`, then divide by `k = 1`: `3 ÷ 1 = 3`.\n\n`C(3, 1) = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            { kind: "calc", left: "3", op: "÷", right: "1", result: "3" },
            { kind: "array", label: "row", values: [1, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "k = 2: 3 × 2 ÷ 2 = 3",
          body:
            "`row[-1] = 3`, `rowIndex - k + 1 = 2`: `3 × 2 = 6`, `6 ÷ 2 = 3`.\n\n`C(3, 2) = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "2", result: "6" },
            { kind: "calc", left: "6", op: "÷", right: "2", result: "3" },
            { kind: "array", label: "row", values: [1, 3, 3], states: { 2: "found" } },
          ],
        },
        {
          title: "k = 3: 3 × 1 ÷ 3 = 1",
          body:
            "`row[-1] = 3`, `rowIndex - k + 1 = 1`: `3 × 1 = 3`, `3 ÷ 3 = 1`.\n\nThe row is complete: `[1, 3, 3, 1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "÷", right: "3", result: "1" },
            { kind: "array", label: "row", values: [1, 3, 3, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "Return [1, 3, 3, 1]",
          body:
            "No previous row is read and no list is copied: O(k) time, with only the result list as memory.\n\nThe division is exact at every step because `C(n, k-1) × (n-k+1)` is always divisible by `k`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "[1,3,3,1]", sub: "O(k) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
