import type { Lesson } from "../../lib/types";

export const flippingAnImage: Lesson = {
  question: 832,
  statement:
    "Given an `n × n` binary matrix `image`, flip it horizontally (reverse each row), then invert it (every `0` becomes `1` and every `1` becomes `0`). Return the resulting image.",
  example: {
    input: "image = [[1,1,0],[1,0,1],[0,0,0]]",
    output: "[[1,0,0],[0,1,0],[1,1,1]]",
    explanation: "Row [1,1,0] reversed is [0,1,1], inverted is [1,0,0].",
  },
  tags: ["Array", "Two Pointers", "Matrix"],
  approaches: [
    {
      id: "reverse-then-invert",
      name: "Reverse, then invert",
      tagline: "Do exactly what the statement says: reverse each row, then flip every bit, as two separate passes.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for each row in image:",
        "    reverse row in place",
        "    for j in range(len(row)):",
        "        row[j] = 1 - row[j]",
        "return image",
      ],
      code: `def flip_and_invert(image):
    for row in image:
        row.reverse()
        for j in range(len(row)):
            row[j] = 1 - row[j]
    return image`,
      steps: [
        {
          title: "Two passes per row",
          body:
            "The statement defines two independent operations: **flip horizontally** = reverse each row, then **invert** = replace every bit `b` with `1 - b`.\n\nThe plain solution does exactly that, row by row, mutating `image` in place.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 1, 0], [1, 0, 1], [0, 0, 0]],
              caption: "3 rows × 3 bits",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Row 0 reversed: [1,1,0] → [0,1,1]",
          body:
            "`row.reverse()` walks the row from both ends and swaps: index 0 with index 2. `1` and `0` trade places; the middle `1` stays put.\n\nThe matrix below already reflects the reversal.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "swap", tone: "amber" }],
            },
            { kind: "array", label: "after reverse", values: [0, 1, 1] },
            {
              kind: "matrix",
              label: "image",
              rows: [[0, 1, 1], [1, 0, 1], [0, 0, 0]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0 is now reversed",
            },
          ],
        },
        {
          title: "Row 0 inverted: 1−0, 1−1, 1−1",
          body:
            "The inner loop visits every cell and replaces it with `1 - row[j]`: `1-0=1`, `1-1=0`, `1-1=0`.\n\nRow 0 becomes `[1,0,0]` - reversal plus inversion is the whole story for one row.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "cell 0", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "cell 1", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "cell 2", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 0, 0], [1, 0, 1], [0, 0, 0]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
              caption: "row 0 done: [1, 0, 0]",
            },
          ],
        },
        {
          title: "Row 1 reversed: [1,0,1] → [1,0,1]",
          body:
            "Row 1 is a palindrome - swapping index 0 with index 2 exchanges `1` and `1`, so the row looks unchanged.\n\nReversal still runs, it just has nothing visible to change.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "row 1",
              values: [1, 0, 1],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "1 ↔ 1", tone: "muted" }],
            },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 0, 0], [1, 0, 1], [0, 0, 0]],
              states: { "1,0": "active", "1,1": "active", "1,2": "active", "0,0": "found", "0,1": "found", "0,2": "found" },
            },
          ],
        },
        {
          title: "Row 1 inverted: [0,1,0]",
          body:
            "`1-1=0`, `1-0=1`, `1-1=0` - the middle bit is the only one that changes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "cell 0", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "cell 1", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "cell 2", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 0, 0], [0, 1, 0], [0, 0, 0]],
              states: { "1,0": "found", "1,1": "found", "1,2": "found", "0,0": "found", "0,1": "found", "0,2": "found" },
            },
          ],
        },
        {
          title: "Row 2 reversed: all zeros stay",
          body:
            "`[0,0,0]` reversed is itself - every swap exchanges equal values.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "row 2",
              values: [0, 0, 0],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
            },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 0, 0], [0, 1, 0], [0, 0, 0]],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
          ],
        },
        {
          title: "Row 2 inverted: [1,1,1]",
          body:
            "`1-0=1` for each of the three cells, so the last row becomes all ones.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "cell 0", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "cell 1", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "cell 2", left: "1", op: "−", right: "0", result: "1" },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 0, 0], [0, 1, 0], [1, 1, 1]],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Return the image",
          body:
            "Every row went through reverse + invert, so the in-place result is `[[1,0,0],[0,1,0],[1,1,1]]`.\n\nTime is O(n²) - each of the n² cells is visited twice - and no extra grid was allocated.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "image", rows: [[1, 0, 0], [0, 1, 0], [1, 1, 1]] },
            { kind: "answer", label: "return", value: "[[1,0,0],[0,1,0],[1,1,1]]", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "slicing-comprehension",
      name: "Slice + comprehension",
      tagline: "Express each row as an expression: reversed by slicing, inverted by a list comprehension.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "result = []",
        "for row in image:",
        "    flipped = row[::-1]                      # horizontal flip",
        "    result.append([1 - x for x in flipped])   # invert",
        "return result",
      ],
      code: `def flip_and_invert(image):
    result = []
    for row in image:
        flipped = row[::-1]
        result.append([1 - x for x in flipped])
    return result`,
      steps: [
        {
          title: "Rows as expressions",
          body:
            "Python can do each pass in one expression: `row[::-1]` is the horizontal flip (a reversed copy), and `[1 - x for x in ...]` is the inversion.\n\nUnlike approach 1, the original `image` is untouched - new rows are appended to `result`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "image (read-only)",
              rows: [[1, 1, 0], [1, 0, 1], [0, 0, 0]],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Row 0 sliced: [::-1] = [0,1,1]",
          body:
            "`[::-1]` means: start at the end, step backwards, stop before the beginning. It produces a brand-new list `[0,1,1]` while row 0 keeps `[1,1,0]`.\n\nNo swaps, no mutation - just a read.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "row 0 (unchanged)", values: [1, 1, 0] },
            { kind: "array", label: "flipped", values: [0, 1, 1], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 1, 0], [1, 0, 1], [0, 0, 0]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
          ],
        },
        {
          title: "Invert row 0: 1−0, 1−1, 1−1",
          body:
            "The comprehension maps `1 - x` over `[0,1,1]`: `1-0=1`, `1-1=0`, `1-1=0` → `[1,0,0]`, appended to `result`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "1 − 0", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "1 − 1", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "1 − 1", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
              caption: "row 0 appended",
            },
          ],
        },
        {
          title: "Row 1: palindrome slice",
          body:
            "`[1,0,1][::-1]` is `[1,0,1]` - the row is symmetric, so the flip is invisible.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "row 1", values: [1, 0, 1] },
            { kind: "array", label: "flipped", values: [1, 0, 1] },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 1, 0], [1, 0, 1], [0, 0, 0]],
              states: { "1,0": "active", "1,1": "active", "1,2": "active", "0,0": "muted", "0,1": "muted", "0,2": "muted" },
            },
          ],
        },
        {
          title: "Invert row 1 → [0,1,0]",
          body:
            "`1-1=0`, `1-0=1`, `1-1=0`, appended under row 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "1 − 1", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "1 − 0", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "1 − 1", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 0, 0], [0, 1, 0], [0, 0, 0]],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
          ],
        },
        {
          title: "Row 2: zeros → [1,1,1]",
          body:
            "`[0,0,0]` reverses to itself, then each `1 - 0` gives `1`. The last row is appended and `result` is complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "1 − 0", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "1 − 0", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "1 − 0", left: "1", op: "−", right: "0", result: "1" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 0, 0], [0, 1, 0], [1, 1, 1]],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Return result",
          body:
            "The original matrix was never modified; `result` is a fresh `[[1,0,0],[0,1,0],[1,1,1]]`.\n\nSame O(n²) time, but the new grid costs O(n²) space - the next approach avoids that.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "result", rows: [[1, 0, 0], [0, 1, 0], [1, 1, 1]] },
            { kind: "answer", label: "return", value: "[[1,0,0],[0,1,0],[1,1,1]]", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointer-swap",
      name: "Swap + invert in one pass",
      tagline: "Walk each row from both ends: every swapped pair is inverted as it moves, and the middle cell flips once.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for each row:",
        "    i, j = 0, len(row) - 1",
        "    while i <= j:",
        "        left, right = row[i], row[j]",
        "        row[i], row[j] = right ^ 1, left ^ 1",
        "        i += 1; j -= 1",
        "return image",
      ],
      code: `def flip_and_invert(image):
    for row in image:
        i, j = 0, len(row) - 1
        while i <= j:
            row[i], row[j] = row[j] ^ 1, row[i] ^ 1
            i += 1
            j -= 1
    return image`,
      steps: [
        {
          title: "One pair does two jobs",
          body:
            "Reversing pairs the ends: the value at `j` belongs at `i`. Inverting adds `^ 1` to both. Together: `row[i], row[j] = row[j] ^ 1, row[i] ^ 1` - one swap-invert for a whole pair.\n\nThe `while i <= j` loop also covers the middle cell (`i == j`), where the tuple assignment flips it exactly once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 1, 0], [1, 0, 1], [0, 0, 0]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
          ],
        },
        {
          title: "Read the pair: 1 and 0",
          body:
            "Before writing anything, read both cells: `left = row[0] = 1`, `right = row[2] = 0`. The right-hand side of the assignment is evaluated completely before any store happens.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute: 0^1 = 1, 1^1 = 0",
          body:
            "Invert each value: `right ^ 1 = 0 ^ 1 = 1` goes to position 0, and `left ^ 1 = 1 ^ 1 = 0` goes to position 2.\n\nXOR with 1 is the bit flip - the same as `1 - x` for 0/1.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "new row[0] = row[2] ^ 1", left: "0", op: "^", right: "1", result: "1" },
            { kind: "calc", label: "new row[2] = row[0] ^ 1", left: "1", op: "^", right: "1", result: "0" },
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0],
              states: { 0: "active", 2: "compare" },
            },
          ],
        },
        {
          title: "Write: [1,1,0] stays, pointers close in",
          body:
            "The pair happens to swap-invert to the same values: `[1,1,0] → [1,1,0]`. Then `i` becomes 1 and `j` becomes 1.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 1, 0], [1, 0, 1], [0, 0, 0]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0],
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Middle cell: 1 ^ 1 = 0",
          body:
            "`i == j == 1`, so the loop runs once more. The tuple assignment reads `row[1]` on both sides first, then writes `1 ^ 1 = 0` - the middle is inverted exactly once, never twice.\n\nRow 0 is done: `[1,0,0]`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "row[1] = row[1] ^ 1", left: "1", op: "^", right: "1", result: "0" },
            {
              kind: "array",
              label: "row 0",
              values: [1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 0, 0], [1, 0, 1], [0, 0, 0]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
          ],
        },
        {
          title: "Row 1: pair 1,1 → 0,0; middle 0 → 1",
          body:
            "`row[0] = row[2] ^ 1 = 1 ^ 1 = 0` and `row[2] = row[0] ^ 1 = 1 ^ 1 = 0`; then the middle: `0 ^ 1 = 1`.\n\nRow 1 becomes `[0,1,0]`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "new row[0]", left: "1", op: "^", right: "1", result: "0" },
            { kind: "calc", label: "new row[2]", left: "1", op: "^", right: "1", result: "0" },
            { kind: "calc", label: "middle", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 0, 0], [0, 1, 0], [0, 0, 0]],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
          ],
        },
        {
          title: "Row 2: zeros → ones",
          body:
            "Pair `0,0` → both `0 ^ 1 = 1`; the middle `0 ^ 1 = 1`. Final row `[1,1,1]`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "new row[0]", left: "0", op: "^", right: "1", result: "1" },
            { kind: "calc", label: "new row[2]", left: "0", op: "^", right: "1", result: "1" },
            { kind: "calc", label: "middle", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "image",
              rows: [[1, 0, 0], [0, 1, 0], [1, 1, 1]],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Return image",
          body:
            "Every cell was read and written once: O(n²) time, O(1) extra space - no second grid, no two passes.\n\nFinal image `[[1,0,0],[0,1,0],[1,1,1]]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "image", rows: [[1, 0, 0], [0, 1, 0], [1, 1, 1]] },
            { kind: "answer", label: "return", value: "[[1,0,0],[0,1,0],[1,1,1]]", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
