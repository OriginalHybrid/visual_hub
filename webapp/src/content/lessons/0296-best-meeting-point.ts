import type { Lesson } from "../../lib/types";

const GRID = [
  [1, 0, 0, 0, 1],
  [0, 0, 0, 0, 0],
  [0, 0, 1, 0, 0],
];

export const bestMeetingPoint: Lesson = {
  question: 296,
  statement:
    "Given an `m × n` grid where `1` marks a home and `0` an empty cell, return the minimum total Manhattan distance from a meeting cell to every home. The meeting cell may be any cell - it does not have to contain a home.",
  example: {
    input: "grid = [[1,0,0,0,1],[0,0,0,0,0],[0,0,1,0,0]]",
    output: "6",
    explanation:
      "Meet at (0,2): |0-0|+|0-2| + |0-0|+|4-2| + |2-0|+|2-2| = 2 + 2 + 2 = 6.",
  },
  tags: ["Array", "Math", "Matrix", "Sorting"],
  approaches: [
    {
      id: "every-cell",
      name: "Try every cell",
      tagline: "For each possible meeting cell, sum the Manhattan distance to all homes and keep the smallest.",
      time: "O(m · n · k), k = number of homes",
      space: "O(k)",
      pseudocode: [
        "homes = all cells where grid[r][c] == 1",
        "best = infinity",
        "for r in 0..m-1:",
        "    for c in 0..n-1:",
        "        total = 0",
        "        for (hr, hc) in homes:",
        "            total += abs(r-hr) + abs(c-hc)",
        "        best = min(best, total)",
        "return best",
      ],
      code: `def min_total_distance(grid):
    homes = [(r, c) for r in range(len(grid))
                     for c in range(len(grid[0])) if grid[r][c] == 1]
    best = float("inf")
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            total = 0
            for hr, hc in homes:
                total += abs(r - hr) + abs(c - hc)
            best = min(best, total)
    return best`,
      steps: [
        {
          title: "Three homes in the grid",
          body:
            "First the homes are collected: every cell holding `1` becomes a coordinate. Here that is `(0,0)`, `(0,4)` and `(2,2)` - three homes, so each candidate point costs three distance computations.\n\n`best` starts at infinity because no candidate has been scored yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "found", "0,4": "found", "2,2": "found" },
              caption: "each 1 is a home - the meeting point can be any cell, 0 or 1",
            },
            {
              kind: "vars",
              items: [
                { name: "homes", value: "(0,0) (0,4) (2,2)" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Candidate (0,0): add the three distances",
          body:
            "The outer loops try the first cell as a meeting point. For each home add `|r - hr| + |c - hc|`:\n\n(0,0) → 0, (0,4) → 4, (2,2) → 2 + 2 = 4. The total is `0 + 4 + 4 = 8`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active", "0,4": "compare", "2,2": "compare" },
              caption: "meeting candidate (0,0) vs the three homes",
            },
            {
              kind: "vars",
              label: "distances to (0,0)",
              items: [
                { name: "to (0,0)", value: "0 + 0 = 0" },
                { name: "to (0,4)", value: "0 + 4 = 4" },
                { name: "to (2,2)", value: "2 + 2 = 4" },
                { name: "total", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "8 beats ∞ → best = 8",
          body:
            "Only now compare: `8 < ∞`, so the first candidate becomes the best known total. The loops continue looking for something smaller.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "best meeting cell so far: (0,0)",
            },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Candidate (0,1): 1 + 3 + 3 = 7",
          body:
            "Move one cell right. Distances to the homes: (0,0) → 1, (0,4) → 3, (2,2) → 2 + 1 = 3. Total `7`.\n\n`7 < 8`, so `best` drops to 7 - the comparison only happens after the sum is complete.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "active", "0,0": "compare", "0,4": "compare", "2,2": "compare" },
            },
            {
              kind: "vars",
              label: "distances to (0,1)",
              items: [
                { name: "to (0,0)", value: "0 + 1 = 1" },
                { name: "to (0,4)", value: "0 + 3 = 3" },
                { name: "to (2,2)", value: "2 + 1 = 3" },
                { name: "total", value: "7", state: "new" },
                { name: "best", value: "7 (was 8)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Candidate (0,2): 2 + 2 + 2 = 6",
          body:
            "One more step right: (0,0) → 2, (0,4) → 2, (2,2) → 2 + 0 = 2. Total `6`, smaller again.\n\nNotice that (0,2) is an empty cell - the meeting point does not need to be a home.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active", "0,0": "compare", "0,4": "compare", "2,2": "compare" },
            },
            {
              kind: "vars",
              label: "distances to (0,2)",
              items: [
                { name: "to (0,0)", value: "0 + 2 = 2" },
                { name: "to (0,4)", value: "0 + 2 = 2" },
                { name: "to (2,2)", value: "2 + 0 = 2" },
                { name: "total", value: "6", state: "new" },
                { name: "best", value: "6 (was 7)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The rest of the scan",
          body:
            "Every remaining cell is scored the same way. The closest competitors are (1,2) → 3 + 3 + 1 = 7 and (2,2) → 4 + 4 + 0 = 8.\n\nNothing beats 6, so `best` keeps its value.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "found", "1,2": "compare", "2,2": "compare" },
              caption: "6 at (0,2) survives the whole scan",
            },
            {
              kind: "vars",
              items: [
                { name: "total(1,2)", value: "7" },
                { name: "total(2,2)", value: "8" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 6",
          body: "Both loops finished, so `best` holds the smallest total over all 15 cells: `6`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "meeting at (0,2) · 2 + 2 + 2" },
          ],
        },
      ],
    },
    {
      id: "separate-axes",
      name: "Separate the axes",
      tagline: "The Manhattan distance is a row part plus a column part - so find the best row and the best column independently.",
      time: "O((m + n) · k)",
      space: "O(k)",
      pseudocode: [
        "homes = all cells where grid[r][c] == 1",
        "best_row = infinity",
        "for r in 0..m-1:",
        "    cost = sum(abs(r - hr) for (hr, hc) in homes)",
        "    best_row = min(best_row, cost)",
        "best_col = infinity",
        "for c in 0..n-1:",
        "    cost = sum(abs(c - hc) for (hr, hc) in homes)",
        "    best_col = min(best_col, cost)",
        "return best_row + best_col",
      ],
      code: `def min_total_distance(grid):
    homes = [(r, c) for r in range(len(grid))
                     for c in range(len(grid[0])) if grid[r][c] == 1]
    best_row = float("inf")
    for r in range(len(grid)):
        cost = sum(abs(r - hr) for hr, _ in homes)
        best_row = min(best_row, cost)
    best_col = float("inf")
    for c in range(len(grid[0])):
        cost = sum(abs(c - hc) for _, hc in homes)
        best_col = min(best_col, cost)
    return best_row + best_col`,
      steps: [
        {
          title: "Minimize each axis separately",
          body:
            "The Manhattan distance splits: `|r - hr| + |c - hc|` is a row part plus a column part. Summed over all homes the total becomes `rowCost(r) + colCost(c)`.\n\nSo there is no need to score every cell pair - find the best row and the best column on their own, then add them.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "found", "0,4": "found", "2,2": "found" },
              caption: "rows [0,0,2] drive rowCost · cols [0,4,2] drive colCost",
            },
            {
              kind: "vars",
              items: [
                { name: "best_row", value: "∞" },
                { name: "best_col", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Row 0: 0 + 0 + 2 = 2",
          body:
            "For `r = 0`, add `|0 - hr|` over the home rows 0, 0, 2: `0 + 0 + 2 = 2`.\n\nThat is the price of putting the meeting point on row 0, whatever the column.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "compare",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
                "0,4": "compare",
                "2,2": "compare",
              },
              caption: "row 0 highlighted · home rows are 0, 0, 2",
            },
            { kind: "vars", items: [{ name: "rowCost(0)", value: "|0−0| + |0−0| + |0−2| = 2", state: "new" }] },
          ],
        },
        {
          title: "best_row = min(∞, 2) = 2",
          body: "The first row cost becomes the benchmark: `best_row = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "vars", items: [{ name: "best_row", value: "2", state: "found" }] }],
        },
        {
          title: "Row 1: 1 + 1 + 1 = 3",
          body:
            "`|1−0| + |1−0| + |1−2| = 1 + 1 + 1 = 3`.\n\n`3 > 2` - no improvement, so `best_row` stays 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "1,3": "active",
                "1,4": "active",
                "0,0": "muted",
                "0,4": "muted",
                "2,2": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "rowCost(1)", value: "3", state: "active" },
                { name: "best_row", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 2 + 2 + 0 = 4",
          body:
            "`|2−0| + |2−0| + |2−2| = 2 + 2 + 0 = 4`.\n\nAgain larger than 2, so `best_row` is final: 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
                "2,4": "active",
                "0,0": "muted",
                "0,4": "muted",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "rowCost(2)", value: "4" },
                { name: "best_row", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Column 0: 0 + 4 + 2 = 6",
          body:
            "Now the same for columns, using home columns 0, 4, 2: `|0−0| + |0−4| + |0−2| = 0 + 4 + 2 = 6`.\n\n`best_col` becomes 6.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "compare", "1,0": "active", "2,0": "active", "0,4": "compare", "2,2": "compare" },
              caption: "column 0 highlighted · home columns are 0, 4, 2",
            },
            {
              kind: "vars",
              items: [
                { name: "colCost(0)", value: "6", state: "new" },
                { name: "best_col", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Column 1: 1 + 3 + 1 = 5",
          body: "`|1−0| + |1−4| + |1−2| = 1 + 3 + 1 = 5`, which beats 6 → `best_col = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "active", "1,1": "active", "2,1": "active", "0,0": "compare", "0,4": "compare", "2,2": "compare" },
            },
            { kind: "vars", items: [{ name: "colCost(1)", value: "5", state: "new" }, { name: "best_col", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Column 2: 2 + 2 + 0 = 4",
          body: "`|2−0| + |2−4| + |2−2| = 2 + 2 + 0 = 4` → `best_col = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active", "1,2": "active", "2,2": "active", "0,0": "compare", "0,4": "compare" },
            },
            { kind: "vars", items: [{ name: "colCost(2)", value: "4", state: "new" }, { name: "best_col", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Columns 3 and 4: 5 and 6",
          body:
            "`|3−0| + |3−4| + |3−2| = 5` and `|4−0| + |4−4| + |4−2| = 6`. Neither beats 4, so `best_col` stays 4.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "colCost(3)", value: "5" },
                { name: "colCost(4)", value: "6" },
                { name: "best_col", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2 + 4 = 6",
          body:
            "Combine the independent answers: `best_row + best_col = 2 + 4 = 6`, achieved at (0,2) - the same meeting point as the brute force.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "row 0 + column 2" },
          ],
        },
      ],
    },
    {
      id: "median-coordinates",
      name: "Median of coordinates",
      tagline: "Sort the home rows and columns; the median of each is the meeting point that minimizes the sum.",
      time: "O(k log k)",
      space: "O(k)",
      pseudocode: [
        "homes = all cells where grid[r][c] == 1",
        "rows = sorted(r for (r, c) in homes)",
        "cols = sorted(c for (r, c) in homes)",
        "mid_r = rows[len(rows) // 2]",
        "mid_c = cols[len(cols) // 2]",
        "return sum(abs(r - mid_r) + abs(c - mid_c) for (r, c) in homes)",
      ],
      code: `def min_total_distance(grid):
    homes = [(r, c) for r in range(len(grid))
                     for c in range(len(grid[0])) if grid[r][c] == 1]
    rows = sorted(r for r, _ in homes)
    cols = sorted(c for _, c in homes)
    mid_r = rows[len(rows) // 2]
    mid_c = cols[len(cols) // 2]
    return sum(abs(r - mid_r) + abs(c - mid_c) for r, c in homes)`,
      steps: [
        {
          title: "Collect rows and columns",
          body:
            "The median approach starts from the same home list, but keeps the row and column coordinates as two separate lists: rows `[0, 0, 2]`, columns `[0, 4, 2]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "found", "0,4": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "[0, 0, 2]" },
                { name: "cols", value: "[0, 4, 2]" },
              ],
            },
          ],
        },
        {
          title: "Sort rows → [0, 0, 2]",
          body: "Sorting puts the coordinates in order so the middle element is the median.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "rows (sorted)",
              values: [0, 0, 2],
              states: { 1: "active" },
              caption: "index 1 is the middle of 3",
            },
          ],
        },
        {
          title: "Middle index: 3 // 2 = 1",
          body:
            "With 3 homes the middle index is `3 // 2 = 1`, and `rows[1] = 0`, so `mid_r = 0`.\n\nWhy the median? Moving the meeting row away from it increases the distance to more than half of the homes, so the sum can only grow.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rows (sorted)",
              values: [0, 0, 2],
              states: { 1: "found" },
              pointers: [{ name: "mid", index: 1 }],
            },
            { kind: "calc", left: "3", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "mid_r", value: "rows[1] = 0", state: "new" }] },
          ],
        },
        {
          title: "Sort cols → [0, 2, 4]",
          body: "Same for the columns: `[0, 4, 2]` sorted is `[0, 2, 4]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [{ kind: "array", label: "cols (sorted)", values: [0, 2, 4], states: { 1: "active" } }],
        },
        {
          title: "Middle index again: mid_c = 2",
          body: "`3 // 2 = 1` and `cols[1] = 2`, so `mid_c = 2`. The meeting point is `(0, 2)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cols (sorted)",
              values: [0, 2, 4],
              states: { 1: "found" },
              pointers: [{ name: "mid", index: 1 }],
            },
            { kind: "calc", left: "3", op: "//", right: "2", result: "1" },
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active", "0,0": "found", "0,4": "found", "2,2": "found" },
              caption: "meeting point (0,2) - median row, median column",
            },
          ],
        },
        {
          title: "Home (0,0): |0−0| + |0−2| = 2",
          body: "Sum the distances from the meeting point (0,2) to each home, starting with (0,0): row part 0, column part 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active", "0,0": "compare" },
            },
            { kind: "vars", items: [{ name: "running", value: "0 + 2 = 2", state: "new" }] },
          ],
        },
        {
          title: "Home (0,4): 0 + 2 = 2 → running 4",
          body: "The second home contributes another 2, so the running total becomes `2 + 2 = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active", "0,0": "visited", "0,4": "compare" },
            },
            { kind: "vars", items: [{ name: "running", value: "2 + 2 = 4", state: "active" }] },
          ],
        },
        {
          title: "Home (2,2): 2 + 0 = 2 → total 6",
          body:
            "The last home adds `|2−0| + |2−2| = 2`, giving `4 + 2 = 6`.\n\nOne sort and one pass - no candidate scan at all.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active", "0,0": "visited", "0,4": "visited", "2,2": "compare" },
            },
            { kind: "vars", items: [{ name: "running", value: "4 + 2 = 6", state: "found" }] },
            { kind: "answer", label: "return", value: "6", sub: "O(k log k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
