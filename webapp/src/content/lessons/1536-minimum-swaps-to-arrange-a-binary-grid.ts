import type { Lesson } from "../../lib/types";

export const minimumSwapsToArrangeABinaryGrid: Lesson = {
  question: 1536,
  statement:
    "Given an `n × n` binary `grid`, one swap exchanges two adjacent rows. The grid is valid when every cell strictly above the main diagonal is `0`. Return the minimum number of swaps that makes it valid, or `-1` if it is impossible.",
  example: {
    input: "grid = [[0,0,1],[1,1,0],[1,0,0]]",
    output: "3",
    explanation:
      "Row 2 bubbles to the top (2 swaps), then the row now at index 2 bubbles up once more: [[1,0,0],[1,1,0],[0,0,1]] is valid.",
  },
  tags: ["Array", "Matrix", "Greedy"],
  approaches: [
    {
      id: "suffix-scan",
      name: "Suffix scan on the fly",
      tagline: "For each row position, rescan the suffix of every candidate row below it.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):",
        "    need = n - 1 - i",
        "    j = i",
        "    while j < n and zeros_right(grid[j]) < need:",
        "        j += 1",
        "    if j == n: return -1",
        "    while j > i:",
        "        swap rows j and j - 1",
        "        swaps += 1",
        "        j -= 1",
        "return swaps",
      ],
      code: `def min_swaps(grid):
    n = len(grid)
    swaps = 0
    for i in range(n):
        need = n - 1 - i
        j = i
        while j < n:
            zeros, col = 0, n - 1
            while col >= 0 and grid[j][col] == 0:
                zeros += 1
                col -= 1
            if zeros >= need:
                break
            j += 1
        if j == n:
            return -1
        while j > i:
            grid[j], grid[j - 1] = grid[j - 1], grid[j]
            swaps += 1
            j -= 1
    return swaps`,
      steps: [
        {
          title: "Row i needs n−1−i zeros",
          body:
            "The grid is valid when every cell above the main diagonal is 0. For row `i` that means the last `n - 1 - i` cells must be zero - in other words row `i` needs at least `n - 1 - i` trailing zeros.\n\nFor `n = 3`: row 0 needs 2, row 1 needs 1, row 2 needs 0. We fill positions top to bottom.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [1, 1, 0],
                [1, 0, 0],
              ],
              states: {
                "0,0": "muted",
                "1,1": "muted",
                "2,2": "muted",
                "0,1": "active",
                "0,2": "active",
                "1,2": "active",
              },
              caption: "diagonal muted · every cell above it must be 0",
            },
            {
              kind: "vars",
              label: "positions",
              items: [
                { name: "n", value: "3" },
                { name: "row 0 needs", value: "2" },
                { name: "row 1 needs", value: "1" },
                { name: "row 2 needs", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Row 0 ends in 1 → 0 zeros",
          body:
            "Count row 0's trailing zeros from the right: the last cell is `1`, so we stop immediately - `zeros = 0`.\n\n`0 < 2`, so this row cannot sit at the top. Move `j` down one row.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [1, 1, 0],
                [1, 0, 0],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "scan row j = 0 from the right",
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "zeros", value: "0" },
                { name: "need", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Row 1 has 1 trailing zero",
          body:
            "Row 1 is `[1,1,0]`: one zero at the end before a 1 stops the scan. `1 < 2`, still not enough for position 0.\n\nSo `j` advances again.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [1, 1, 0],
                [1, 0, 0],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "zeros", value: "1" },
                { name: "need", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Row 2 has 2 → found",
          body:
            "Row 2 is `[1,0,0]` - two trailing zeros. Now `2 >= 2`, so the scan breaks with `j = 2`: this is the first row that can sit at position 0.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [1, 1, 0],
                [1, 0, 0],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "zeros", value: "2", state: "found" },
                { name: "need", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Bubble row 2 to the top",
          body:
            "Adjacent swaps move row 2 up one position at a time: swap rows 2↔1, then 1↔0 - exactly `j - i = 2 - 0 = 2` swaps.\n\nAfterwards the grid is `[[1,0,0],[0,0,1],[1,1,0]]` and position 0 is settled.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid after the bubble",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 1, 0],
              ],
              states: { "0,0": "found" },
              caption: "old row 2 is now row 0",
            },
            { kind: "vars", items: [{ name: "swaps", value: "2" }] },
          ],
        },
        {
          title: "Position 1: 0 < 1, but 1 ≥ 1",
          body:
            "Now `i = 1` and `need = 1`. The row at index 1 is `[0,0,1]` with 0 trailing zeros - too few. The row at index 2 is `[1,1,0]` with 1 trailing zero - it fits.\n\nSo `j = 2` again.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 1, 0],
              ],
              states: {
                "0,0": "found",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "need", value: "1" },
                { name: "zeros at j=1", value: "0" },
                { name: "zeros at j=2", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "One swap settles position 1",
          body:
            "Swap rows 2 and 1 once. The grid becomes `[[1,0,0],[1,1,0],[0,0,1]]` and `swaps = 2 + 1 = 3`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid after the bubble",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "swaps", value: "3" }] },
          ],
        },
        {
          title: "Position 2 needs 0 → done",
          body:
            "`i = 2` needs `n - 1 - i = 0` trailing zeros - every row satisfies that, so no more work. The grid now has zeros everywhere above the diagonal.\n\nAnswer: 3 swaps.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "valid grid",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: {
                "0,0": "muted",
                "0,1": "found",
                "0,2": "found",
                "1,1": "muted",
                "1,2": "found",
                "2,2": "muted",
              },
              caption: "every cell above the diagonal is 0",
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "2 swaps for the top row + 1 for the middle row",
            },
          ],
        },
      ],
    },
    {
      id: "precomputed-counts",
      name: "Precompute the counts",
      tagline: "Count each row's trailing zeros once, then bubble only the counts.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "zeros = [trailing zeros of each row]",
        "for i in range(n):",
        "    need = n - 1 - i",
        "    j = i",
        "    while j < n and zeros[j] < need:",
        "        j += 1",
        "    if j == n: return -1",
        "    while j > i:",
        "        swap zeros[j] and zeros[j - 1]",
        "        swaps += 1",
        "        j -= 1",
        "return swaps",
      ],
      code: `def min_swaps(grid):
    n = len(grid)
    zeros = []
    for row in grid:
        tail = row[::-1]
        zeros.append(tail.index(1) if 1 in tail else n)
    swaps = 0
    for i in range(n):
        need = n - 1 - i
        j = i
        while j < n and zeros[j] < need:
            j += 1
        if j == n:
            return -1
        while j > i:
            zeros[j], zeros[j - 1] = zeros[j - 1], zeros[j]
            swaps += 1
            j -= 1
    return swaps`,
      steps: [
        {
          title: "Precompute the trailing zeros",
          body:
            "The expensive part above was recounting a row's suffix every time it was tested. Do it once: reverse the row and find the first 1 - its index is exactly the number of trailing zeros (`n` if the row is all zeros).\n\nCounts: row 0 → 0, row 1 → 1, row 2 → 2.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [1, 1, 0],
                [1, 0, 0],
              ],
            },
            {
              kind: "array",
              label: "zeros",
              values: [0, 1, 2],
              indexLabels: [0, 1, 2],
              caption: "one number per row - the grid's own order",
            },
          ],
        },
        {
          title: "Position 0 needs 2: scan the counts",
          body:
            "`need = 2`. Check from the top: `zeros[0] = 0 < 2`, `zeros[1] = 1 < 2`, `zeros[2] = 2 >= 2` → stop at `j = 2`.\n\nThese are exactly the comparisons the previous approach redid on raw rows - now each is O(1).",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "zeros",
              values: [0, 1, 2],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "2" },
                { name: "zeros[j]", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Bubble the count: 2 swaps",
          body:
            "Swap `zeros[2]` left twice → `[2,0,1]`, adding 2 swaps. The list now mirrors the row order `[row 2, row 0, row 1]` without touching the grid itself.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "zeros",
              values: [2, 0, 1],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "swaps", value: "2" }] },
          ],
        },
        {
          title: "Position 1 needs 1",
          body:
            "`need = 1`. `zeros[1] = 0 < 1`, `zeros[2] = 1 >= 1` → `j = 2`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "zeros",
              values: [2, 0, 1],
              states: { 1: "out", 2: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "One swap → [2,1,0]",
          body:
            "Swap `zeros[2]` with `zeros[1]`: the list becomes `[2,1,0]` and `swaps = 2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "zeros",
              values: [2, 1, 0],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "swaps", value: "3" }] },
          ],
        },
        {
          title: "Last position needs nothing",
          body:
            "`i = 2` needs 0 trailing zeros, so every remaining row qualifies. Return 3.\n\nIf no row at some position had enough zeros, the scan would run off the end and we would return -1 - for example four copies of `[0,1,1,0]` (only 1 trailing zero each) can never fill position 0, which needs 3.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "array", label: "zeros", values: [2, 1, 0] },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(n²) after one O(n²) counting pass",
            },
          ],
        },
      ],
    },
    {
      id: "pop-insert",
      name: "Pop and insert",
      tagline: "Keep the counts in a list: pop the first row that fits and insert it at the current position.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "zeros = [trailing zeros of each row]",
        "swaps = 0",
        "for i in range(n):",
        "    need = n - 1 - i",
        "    j = i",
        "    while j < n and zeros[j] < need:",
        "        j += 1",
        "    if j == n: return -1",
        "    swaps += j - i",
        "    zeros.insert(i, zeros.pop(j))",
        "return swaps",
      ],
      code: `def min_swaps(grid):
    n = len(grid)
    zeros = []
    for row in grid:
        tail = row[::-1]
        zeros.append(tail.index(1) if 1 in tail else n)
    swaps = 0
    for i in range(n):
        need = n - 1 - i
        j = i
        while j < n and zeros[j] < need:
            j += 1
        if j == n:
            return -1
        swaps += j - i
        zeros.insert(i, zeros.pop(j))
    return swaps`,
      steps: [
        {
          title: "Counts in a list, swaps in a number",
          body:
            "Start the same way: one pass over the grid turns each row into its trailing-zero count: `[0, 1, 2]`.\n\nBut instead of physically swapping counts one step at a time, keep the list and count the distance a row travels.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [1, 1, 0],
                [1, 0, 0],
              ],
            },
            { kind: "array", label: "zeros", values: [0, 1, 2] },
            { kind: "vars", items: [{ name: "swaps", value: "0" }] },
          ],
        },
        {
          title: "Position 0 needs 2 → j = 2",
          body:
            "`need = 2`. `zeros[0] = 0` and `zeros[1] = 1` are too small; `zeros[2] = 2` qualifies. The row currently at index 2 must move to index 0.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "zeros",
              values: [0, 1, 2],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Distance 2 − 0 = 2 swaps",
          body:
            "Moving a row from index 2 to index 0 takes exactly `j - i = 2` adjacent swaps - the same count the bubble loop produced, computed in one subtraction.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "zeros",
              values: [0, 1, 2],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "row travels",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdictText: "adjacent swaps needed",
            },
            { kind: "vars", items: [{ name: "swaps", value: "2" }] },
          ],
        },
        {
          title: "Pop row 2, insert it at 0",
          body:
            "`zeros.pop(2)` removes the count and `insert(0, ...)` puts it in front: `[2,0,1]`. The list order is now the row order we want.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "array", label: "zeros", values: [2, 0, 1], states: { 0: "found" } },
          ],
        },
        {
          title: "Position 1 needs 1 → j = 2",
          body: "`need = 1`. `zeros[1] = 0 < 1`; `zeros[2] = 1 >= 1` → `j = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "zeros",
              values: [2, 0, 1],
              states: { 1: "out", 2: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Add 2 − 1 = 1 swap",
          body: "One more swap: `swaps = 2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "zeros",
              values: [2, 0, 1],
              states: { 1: "out", 2: "found" },
            },
            {
              kind: "calc",
              label: "row travels",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "swaps", value: "3" }] },
          ],
        },
        {
          title: "Pop and insert again",
          body:
            "Move the count at index 2 to index 1: `[2,1,0]`. This is the final, valid arrangement.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "array", label: "zeros", values: [2, 1, 0] }],
        },
        {
          title: "All positions filled",
          body:
            "`i = 2` needs 0 zeros, so the loop ends. Total: 3 swaps.\n\nIf no row qualifies at some position, the `while` runs past the end and we return -1.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(n²) time · O(n) space · no grid mutation",
            },
          ],
        },
      ],
    },
  ],
};
