import type { Lesson } from "../../lib/types";

export const islandPerimeter: Lesson = {
  question: 463,
  statement:
    "Given a `row x col` grid where `1` represents land and `0` represents water, return the perimeter of the island. The island is one connected group of land cells with no lakes, so the perimeter is every land edge that touches water or the border of the grid.",
  example: {
    input: "grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]",
    output: "16",
    explanation: "7 land cells × 4 sides = 28, minus 2 for each of the 6 shared land edges: 28 − 12 = 16.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "neighbor-check",
      name: "Check every side",
      tagline: "For each land cell, read all four neighbours: outside or water is an open side, land is not.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "perimeter = 0",
        "for each cell (r, c):",
        "    if grid[r][c] == 0: skip",
        "    for each direction (dr, dc):",
        "        nr, nc = r + dr, c + dc",
        "        if (nr, nc) is outside or water:",
        "            perimeter += 1",
        "return perimeter",
      ],
      code: `def island_perimeter(grid):
    rows, cols = len(grid), len(grid[0])
    perimeter = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0:
                continue
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if nr < 0 or nr >= rows or nc < 0 or nc >= cols or grid[nr][nc] == 0:
                    perimeter += 1
    return perimeter`,
      steps: [
        {
          title: "Scan until the first land cell",
          body:
            "Read the grid row by row: `(0,0)`, `(0,2)` and `(0,3)` are water, so they are skipped - water owns no sides. The first cell that survives the check is `(0,1)`, a land cell worth inspecting.\n\n`perimeter` starts at 0; nothing has been counted yet.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,1": "active", "0,0": "muted", "0,2": "muted", "0,3": "muted" },
              caption: "first land cell: (0,1)",
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "4" },
                { name: "cols", value: "4" },
                { name: "perimeter", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Read the four neighbours of (0,1)",
          body:
            "Before adding anything, compute the neighbour coordinates as `(r, c) + (dr, dc)`: up `(-1,1)`, down `(1,1)`, left `(0,0)`, right `(0,2)`. Then look at each one: up leaves the grid, down is land `1`, left and right are water `0`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,1": "active", "1,1": "compare", "0,0": "compare", "0,2": "compare" },
              caption: "up (−1,1) is off the grid",
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "outside" },
                { name: "down", value: "1" },
                { name: "left", value: "0" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Three open sides → +3",
          body:
            "Now apply the rule to those reads: outside counts as open, water counts as open, land is shared and does not. Up outside +1, left water +1, right water +1, down land +0 - three open sides.\n\n`perimeter = 0 + 3 = 3`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,1": "found", "0,0": "muted", "0,2": "muted", "1,1": "visited" },
              caption: "open: up (off-grid), left and right (water)",
            },
            {
              kind: "calc",
              label: "perimeter += open sides",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
            },
            { kind: "vars", items: [{ name: "perimeter", value: "3", state: "active" }] },
          ],
        },
        {
          title: "The middle row is all land",
          body:
            "The scan continues and `(1,0)`, `(1,1)`, `(1,2)` are all land. Read their neighbours the same way and count the open ones:\n\n`(1,0)` → 3 (left is outside), `(1,1)` → 0 (surrounded by land), `(1,2)` → 3 (up, down and right are water). Total `3 + 0 + 3 = 6`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "count open sides for each land cell",
            },
            {
              kind: "vars",
              items: [
                { name: "(1,0)", value: "3" },
                { name: "(1,1)", value: "0" },
                { name: "(1,2)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Add 6 → perimeter = 9",
          body: "Add the six open sides found in that row to the running total: `3 + 6 = 9`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,1": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "calc",
              label: "perimeter += open sides",
              left: "3",
              op: "+",
              right: "6",
              result: "9",
            },
            { kind: "vars", items: [{ name: "perimeter", value: "9", state: "active" }] },
          ],
        },
        {
          title: "The last land cells",
          body:
            "`(2,1)`: up and down are land, left and right water → 2. `(3,0)`: up water, left and down outside, right land → 3. `(3,1)`: up land, left land, down outside, right water → 2.\n\nTotal `2 + 3 + 2 = 7` open sides.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "2,1": "active", "3,0": "active", "3,1": "active" },
              caption: "the remaining land cells",
            },
            {
              kind: "vars",
              items: [
                { name: "(2,1)", value: "2" },
                { name: "(3,0)", value: "3" },
                { name: "(3,1)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Final total",
          body:
            "`perimeter = 9 + 7 = 16`. Every cell has been scanned and every side of every land cell was checked exactly once, so the loop ends and the function returns 16.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "7",
              result: "16",
              verdict: "match",
              verdictText: "perimeter complete",
            },
            { kind: "answer", label: "return", value: "16", sub: "3 + 6 + 7 open sides" },
          ],
        },
      ],
    },
    {
      id: "boundary-transitions",
      name: "Count land/water boundaries",
      tagline: "Treat the outside as water: every place where a line changes between 0 and 1 is one perimeter edge.",
      time: "O(m·n)",
      space: "O(1) extra",
      pseudocode: [
        "def row_edges(line):",
        "    padded = [0] + line + [0]",
        "    return count of i where padded[i] != padded[i-1]",
        "horizontal = sum of row_edges over rows",
        "vertical = sum of row_edges over columns",
        "return horizontal + vertical",
      ],
      code: `def row_edges(line):
    padded = [0] + list(line) + [0]
    return sum(padded[i] != padded[i - 1] for i in range(1, len(padded)))
def island_perimeter(grid):
    horizontal = sum(row_edges(row) for row in grid)
    vertical = sum(row_edges(col) for col in zip(*grid))
    return horizontal + vertical`,
      steps: [
        {
          title: "Pad the line with water",
          body:
            "A perimeter edge is exactly a place where land meets water - and the outside of the grid is water too. So wrap row 0 `[0,1,0,0]` with a zero on each side: `[0, 0,1,0,0, 0]`.\n\nNow every boundary, including the grid border, is just a change between two neighbours.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "row 0 padded",
              values: [0, 0, 1, 0, 0, 0],
              indexLabels: ["pad", 0, 1, 2, 3, "pad"],
              caption: "the outer 0s stand for the space outside the grid",
            },
          ],
        },
        {
          title: "Count changes in row 0",
          body:
            "Compare each pair of neighbours: `0=0`, then `0→1` is a change (+1), `1→0` is a change (+1), then `0=0`, `0=0`.\n\nRow 0 contributes 2 edges - the left and right side of its single land cell.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "row 0 padded",
              values: [0, 0, 1, 0, 0, 0],
              states: { 1: "compare", 2: "active", 3: "compare" },
              caption: "the 1 at position 2 differs from both neighbours",
            },
            {
              kind: "vars",
              items: [
                { name: "row 0 edges", value: "2" },
                { name: "horizontal", value: "2" },
              ],
            },
          ],
        },
        {
          title: "All four rows → 8",
          body:
            "Every row gives 2: row 1 `[1,1,1,0]` has one change entering the block and one leaving, row 2 `[0,1,0,0]` again 2, row 3 `[1,1,0,0]` again 2.\n\n`horizontal = 2 + 2 + 2 + 2 = 8` - these are all left/right sides.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "edges per row",
              values: [2, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: ["row 0", "row 1", "row 2", "row 3"],
            },
            { kind: "vars", items: [{ name: "horizontal", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Columns are lines too",
          body:
            "The same trick counts top and bottom sides if we scan columns. `zip(*grid)` gives column 0 as `[0,1,0,1]`; pad it to `[0,0,1,0,1,0]` and count changes: `0→1`, `1→0`, `0→1`, `1→0` = 4 edges.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "column 0 padded",
              values: [0, 0, 1, 0, 1, 0],
              states: { 2: "active", 4: "active" },
              caption: "two land cells in this column → four vertical edges",
            },
            { kind: "vars", items: [{ name: "vertical", value: "4" }] },
          ],
        },
        {
          title: "Columns 1-3 add 4 more",
          body:
            "Column 1 is `[1,1,1,1]` → 2 edges (top and bottom). Column 2 `[0,1,0,0]` → 2. Column 3 `[0,0,0,0]` → 0.\n\n`vertical = 4 + 2 + 2 + 0 = 8`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "edges per column",
              values: [4, 2, 2, 0],
              indexLabels: ["col 0", "col 1", "col 2", "col 3"],
            },
            { kind: "vars", items: [{ name: "vertical", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Add both scans",
          body:
            "`horizontal + vertical = 8 + 8 = 16` - the same total as checking every cell's four sides, but here each land/water boundary is counted exactly once.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "+",
              right: "8",
              result: "16",
              verdict: "match",
              verdictText: "horizontal + vertical",
            },
            { kind: "answer", label: "return", value: "16", sub: "O(m·n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "land-minus-shared",
      name: "4 × land − 2 × shared edges",
      tagline: "Give every land cell four sides, then subtract two for every edge that two land cells share.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "land, shared = 0, 0",
        "for each cell (r, c):",
        "    if grid[r][c] == 1:",
        "        land += 1",
        "        if the cell above is land: shared += 1",
        "        if the cell to the left is land: shared += 1",
        "return 4 * land - 2 * shared",
      ],
      code: `def island_perimeter(grid):
    rows, cols = len(grid), len(grid[0])
    land, shared = 0, 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                land += 1
                if r > 0 and grid[r - 1][c] == 1:
                    shared += 1
                if c > 0 and grid[r][c - 1] == 1:
                    shared += 1
    return 4 * land - 2 * shared`,
      steps: [
        {
          title: "Start with 4 sides per land cell",
          body:
            "A lone land cell is a square with 4 sides. So begin with `land = 0`, `shared = 0` and promise every land cell 4 sides - the double counting is corrected at the end.\n\nWhenever two land cells touch, the edge between them belongs to neither cell's perimeter.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "land", value: "0" },
                { name: "shared", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Count the land cells: 7",
          body:
            "One full scan finds 7 land cells: `(0,1), (1,0), (1,1), (1,2), (2,1), (3,0), (3,1)`.\n\nIf nothing were shared, that would be `4 × 7 = 28` sides.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: {
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
              },
              caption: "7 land cells",
            },
            { kind: "vars", items: [{ name: "land", value: "7", state: "active" }] },
          ],
        },
        {
          title: "Look up: 3 shared edges",
          body:
            "For every land cell, check the cell directly above it. Three pairs are both land: `(1,1)-(0,1)`, `(2,1)-(1,1)`, `(3,1)-(2,1)`.\n\nEach one is a shared edge, so `shared = 3` so far.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,1": "compare", "1,1": "compare", "2,1": "compare", "3,1": "compare" },
              caption: "vertical neighbours that are both land",
            },
            { kind: "vars", items: [{ name: "shared", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Look left: 3 more",
          body:
            "Now the cell to the left: `(1,1)-(1,0)`, `(1,2)-(1,1)` and `(3,1)-(3,0)` are also adjacent land pairs. `shared = 3 + 3 = 6`.\n\nEach shared edge is counted exactly once: vertical pairs from the “above” check, horizontal pairs from the “left” check.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "1,0": "compare", "1,1": "compare", "1,2": "compare", "3,0": "compare", "3,1": "compare" },
              caption: "horizontal neighbours that are both land",
            },
            { kind: "vars", items: [{ name: "shared", value: "6", state: "active" }] },
          ],
        },
        {
          title: "4 × 7 = 28",
          body: "First the naive total: seven land cells, four sides each.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "7", result: "28", verdictText: "4 sides per land cell" },
            {
              kind: "vars",
              items: [
                { name: "land", value: "7" },
                { name: "shared", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Subtract the shared sides",
          body:
            "Each shared edge was counted twice - once by each cell - yet contributes nothing to the perimeter. Remove both copies: `28 − 2 × 6 = 28 − 12 = 16`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "28",
              op: "−",
              right: "12",
              result: "16",
              verdict: "match",
              verdictText: "4 × 7 − 2 × 6",
            },
            { kind: "answer", label: "return", value: "16", sub: "O(m·n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
