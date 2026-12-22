import type { Lesson } from "../../lib/types";

export const subrectangleQueries: Lesson = {
  question: 1476,
  statement:
    "Design a class `SubrectangleQueries` that wraps an `m × n` integer grid. `updateSubrectangle(row1, col1, row2, col2, newValue)` sets every cell inside the given subrectangle to `newValue`, and `getValue(row, col)` returns the current value of one cell.",
  example: {
    input:
      '["SubrectangleQueries","getValue","updateSubrectangle","getValue","getValue","updateSubrectangle","getValue","getValue"] with rectangle = [[1,2,1],[4,3,4],[3,2,1],[1,1,1]], then getValue(0,2), updateSubrectangle(0,0,3,2,5), getValue(0,2), getValue(3,1), updateSubrectangle(3,0,3,2,10), getValue(3,1), getValue(0,2)',
    output: "[null,1,null,5,5,null,10,5]",
    explanation:
      "`null` marks the constructor and the updates. Reads return 1 before any update, 5 after the whole grid is painted, 5 again for row 3, then 10 once row 3 is repainted, and 5 for row 0.",
  },
  tags: ["Array", "Design", "Matrix"],
  approaches: [
    {
      id: "direct-write",
      name: "Direct write",
      tagline: "Apply every update to the grid immediately - reads are then a single lookup.",
      time: "update O(m·n), get O(1)",
      space: "O(1)",
      pseudocode: [
        "class SubrectangleQueries:",
        "    __init__(rectangle):",
        "        grid = rectangle",
        "    update(row1, col1, row2, col2, value):",
        "        for r in row1 .. row2:",
        "            for c in col1 .. col2:",
        "                grid[r][c] = value",
        "    get(row, col):",
        "        return grid[row][col]",
      ],
      code: `class SubrectangleQueries:
    def __init__(self, rectangle):
        self.grid = rectangle
    def update_subrectangle(self, row1, col1, row2, col2, new_value):
        for r in range(row1, row2 + 1):
            for c in range(col1, col2 + 1):
                self.grid[r][c] = new_value
    def get_value(self, row, col):
        return self.grid[row][col]`,
      steps: [
        {
          title: "Store the rectangle",
          body:
            "This is a design problem: build the object once, then run many operations against it. `__init__` keeps a reference to the rectangle - no copy - so every later write is visible to every later read.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "4" },
                { name: "cols", value: "3" },
              ],
            },
          ],
        },
        {
          title: "getValue(0, 2) → 1",
          body:
            "Read row 0, column 2. Nothing has been updated yet, so the grid still holds the original value 1.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
              states: { "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "getValue(0, 2)" },
                { name: "returned", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Update covers the whole grid",
          body:
            "`updateSubrectangle(0, 0, 3, 2, 5)`: rows 0..3 and columns 0..2. That is every cell: `(3 - 0 + 1) × (2 - 0 + 1) = 4 × 3 = 12` of them.\n\nFirst the bounds are fixed - the writes happen in the next step.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
              },
              caption: "every cell is inside the subrectangle",
            },
            {
              kind: "vars",
              items: [
                { name: "row1, row2", value: "0, 3" },
                { name: "col1, col2", value: "0, 2" },
                { name: "newValue", value: "5" },
                { name: "cells", value: "4 × 3 = 12" },
              ],
            },
          ],
        },
        {
          title: "Write 5 into 12 cells",
          body:
            "The nested loops visit every cell of the rectangle and assign `grid[r][c] = 5`. The matrix shows the state after the loops.\n\nCost: one write per cell - O(m·n) for a full-grid update.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0 .. 3" },
                { name: "c", value: "0 .. 2" },
                { name: "writes", value: "12" },
              ],
            },
          ],
        },
        {
          title: "getValue(0, 2) → 5",
          body:
            "Same query as step 2, but the cell was overwritten in between: it now returns 5. Direct writes keep reads trivial.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
              ],
              states: { "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "getValue(0, 2)" },
                { name: "returned", value: "5" },
              ],
            },
          ],
        },
        {
          title: "getValue(3, 1) → 5",
          body:
            "Row 3, column 1 was inside the painted rectangle too, so it also reads 5.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
              ],
              states: { "3,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "getValue(3, 1)" },
                { name: "returned", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Second update: row 3 only",
          body:
            "`updateSubrectangle(3, 0, 3, 2, 10)`: rows 3..3 (one row), columns 0..2 (all columns) - 1 × 3 = 3 cells.\n\nEverything above row 3 is outside the bounds and will not change.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
              ],
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
              caption: "only row 3 is inside",
            },
            {
              kind: "vars",
              items: [
                { name: "row1, row2", value: "3, 3" },
                { name: "col1, col2", value: "0, 2" },
                { name: "newValue", value: "10" },
                { name: "cells", value: "1 × 3 = 3" },
              ],
            },
          ],
        },
        {
          title: "Row 3 becomes 10, 10, 10",
          body:
            "The loops write 10 into exactly the three cells of row 3. Rows 0-2 keep their old values.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
                [10, 10, 10],
              ],
              states: { "3,0": "found", "3,1": "found", "3,2": "found" },
            },
            { kind: "vars", items: [{ name: "writes", value: "3" }] },
          ],
        },
        {
          title: "getValue(3, 1) → 10",
          body:
            "Row 3 was just overwritten, so the read returns 10.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
                [10, 10, 10],
              ],
              states: { "3,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "getValue(3, 1)" },
                { name: "returned", value: "10" },
              ],
            },
          ],
        },
        {
          title: "getValue(0, 2) → 5",
          body:
            "Row 0 was not part of the second update, so it still shows 5 from the first one.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 5, 5],
                [5, 5, 5],
                [5, 5, 5],
                [10, 10, 10],
              ],
              states: { "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "getValue(0, 2)" },
                { name: "returned", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Output",
          body:
            "Interleaving reads and writes gives `[null, 1, null, 5, 5, null, 10, 5]`.\n\nTrade-off: reads are O(1), but every update pays for the whole rectangle it covers.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null, 1, null, 5, 5, null, 10, 5]",
              sub: "get is O(1) · update is O(area)",
            },
          ],
        },
      ],
    },
    {
      id: "lazy-updates",
      name: "Lazy updates",
      tagline: "Log each update in O(1); when reading, scan the log newest-first and take the first hit.",
      time: "update O(1), get O(u)",
      space: "O(u)",
      pseudocode: [
        "class SubrectangleQueries:",
        "    __init__(rectangle):",
        "        grid = rectangle",
        "        updates = []",
        "    update(row1, col1, row2, col2, value):",
        "        updates.append((row1, col1, row2, col2, value))",
        "    get(row, col):",
        "        for (r1, c1, r2, c2, value) in reversed(updates):",
        "            if r1 <= row <= r2 and c1 <= col <= c2:",
        "                return value",
        "        return grid[row][col]",
      ],
      code: `class SubrectangleQueries:
    def __init__(self, rectangle):
        self.grid = rectangle
        self.updates = []
    def update_subrectangle(self, row1, col1, row2, col2, new_value):
        self.updates.append((row1, col1, row2, col2, new_value))
    def get_value(self, row, col):
        for r1, c1, r2, c2, value in reversed(self.updates):
            if r1 <= row <= r2 and c1 <= col <= c2:
                return value
        return self.grid[row][col]`,
      steps: [
        {
          title: "Keep a log instead of writes",
          body:
            "An update can be remembered instead of applied: store `(row1, col1, row2, col2, value)` in a list. Reads then replay the log from newest to oldest - the first update covering the cell wins, because it was the last one applied logically.\n\nThe grid itself is never modified.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
            },
            { kind: "stack", label: "updates", items: [], topLabel: "newest checked first" },
          ],
        },
        {
          title: "getValue(0, 2) → 1",
          body:
            "The update log is empty, so the reversed loop has nothing to check and the fallback runs: `return grid[0][2]`, which is 1.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
              states: { "0,2": "active" },
            },
            { kind: "stack", label: "updates", items: [] },
            { kind: "vars", items: [{ name: "returned", value: "1" }] },
          ],
        },
        {
          title: "Log update (0,0)-(3,2) → 5",
          body:
            "`updateSubrectangle` just appends the tuple. O(1) - even though this rectangle covers all 12 cells, not a single cell is touched.\n\nThe newest update sits on top of the log.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
              caption: "unchanged - the update lives in the log",
            },
            {
              kind: "stack",
              label: "updates",
              items: [{ value: "(0,0)-(3,2) → 5", state: "active" }],
              topLabel: "newest checked first",
            },
          ],
        },
        {
          title: "getValue(0, 2) · newest covers it",
          body:
            "Check `(0, 2)` against the newest update: row `0 ∈ [0, 3]` and column `2 ∈ [0, 2]`. Both hold, so return its value 5 without ever reading the grid.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
              states: { "0,2": "active" },
            },
            {
              kind: "stack",
              label: "updates",
              items: [{ value: "(0,0)-(3,2) → 5", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "row 0 ∈ [0,3]", value: "yes" },
                { name: "col 2 ∈ [0,2]", value: "yes" },
                { name: "returned", value: "5" },
              ],
            },
          ],
        },
        {
          title: "getValue(3, 1) → 5",
          body:
            "`(3, 1)`: row `3 ∈ [0, 3]` and column `1 ∈ [0, 2]` - inside the same update, so it returns 5 as well.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
              states: { "3,1": "active" },
            },
            {
              kind: "stack",
              label: "updates",
              items: [{ value: "(0,0)-(3,2) → 5", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "row 3 ∈ [0,3]", value: "yes" },
                { name: "col 1 ∈ [0,2]", value: "yes" },
                { name: "returned", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Log update (3,0)-(3,2) → 10",
          body:
            "Append the second update. It is now the newest, and for any cell it covers it must shadow the older entry - that is why reads go newest-first.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
            },
            {
              kind: "stack",
              label: "updates",
              items: [
                { value: "(0,0)-(3,2) → 5" },
                { value: "(3,0)-(3,2) → 10", state: "active" },
              ],
              topLabel: "newest checked first",
            },
          ],
        },
        {
          title: "Newest wins → 10",
          body:
            "First candidate: `(3, 0, 3, 2, 10)`. Row `3 ∈ [3, 3]` and column `1 ∈ [0, 2]` - match, so return 10 immediately.\n\nThe older update is never even inspected: order matters.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
              states: { "3,1": "active" },
            },
            {
              kind: "stack",
              label: "updates",
              items: [
                { value: "(0,0)-(3,2) → 5", state: "muted" },
                { value: "(3,0)-(3,2) → 10", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "10" }] },
          ],
        },
        {
          title: "Skip newest, hit older",
          body:
            "For `(0, 2)` the newest update fails the row test (`0 ∉ [3, 3]`), so the loop continues to the next entry. `(0,0)-(3,2) → 5` contains the cell → return 5.\n\nThat scan is the price of lazy updates: a read may inspect many entries.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2, 1],
                [4, 3, 4],
                [3, 2, 1],
                [1, 1, 1],
              ],
              states: { "0,2": "active" },
            },
            {
              kind: "stack",
              label: "updates",
              items: [
                { value: "(0,0)-(3,2) → 5", state: "found" },
                { value: "(3,0)-(3,2) → 10", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "newest", value: "row 0 ∉ [3,3] → skip" },
                { name: "next", value: "contains (0,2) → 5" },
              ],
            },
          ],
        },
        {
          title: "Same output, opposite trade-off",
          body:
            "The log produces `[null, 1, null, 5, 5, null, 10, 5]` - identical answers. Updates are now O(1); a read costs O(u) where u is the number of updates, and the log uses O(u) space.\n\nDirect writes win when reads dominate; the lazy log wins when updates are huge and frequent.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null, 1, null, 5, 5, null, 10, 5]",
              sub: "update O(1) · get O(u) · space O(u)",
            },
          ],
        },
      ],
    },
  ],
};
