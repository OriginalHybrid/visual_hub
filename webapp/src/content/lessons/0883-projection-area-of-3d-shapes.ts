import type { Lesson } from "../../lib/types";

export const projectionAreaOf3DShapes: Lesson = {
  question: 883,
  statement:
    "You are given an `n x n` grid where `grid[i][j]` is the number of unit cubes stacked on the cell `(i, j)`. Return the total area of the three projections: the top view (xy), the front view (xz) and the side view (yz).",
  example: {
    input: "grid = [[1,2],[3,4]]",
    output: "17",
    explanation:
      "Top: 4 covered cells. Front: max(1, 2) + max(3, 4) = 2 + 4 = 6. Side: max(1, 3) + max(2, 4) = 3 + 4 = 7. Total 4 + 6 + 7 = 17.",
  },
  tags: ["Array", "Math", "Matrix"],
  approaches: [
    {
      id: "three-scans",
      name: "Three views, three scans",
      tagline: "Compute each projection with its own loop: top counts covered cells, front and side take row and column maxima.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "top = 0",
        "for every cell (i, j):",
        "    if grid[i][j] > 0: top += 1",
        "front = 0",
        "for every row i:",
        "    tallest = max(grid[i][j] for j)",
        "    front += tallest",
        "side = 0",
        "for every column j:",
        "    tallest = max(grid[i][j] for i)",
        "    side += tallest",
        "return top + front + side",
      ],
      code: `def projection_area(grid):
    n = len(grid)
    top = 0
    for i in range(n):
        for j in range(n):
            if grid[i][j] > 0:
                top += 1
    front = 0
    for i in range(n):
        tallest = 0
        for j in range(n):
            tallest = max(tallest, grid[i][j])
        front += tallest
    side = 0
    for j in range(n):
        tallest = 0
        for i in range(n):
            tallest = max(tallest, grid[i][j])
        side += tallest
    return top + front + side`,
      steps: [
        {
          title: "Three views, three scans",
          body:
            "Each stack of cubes casts three shadows: from above (xy), from the front (xz) and from the side (yz). The most literal solution computes each shadow with its own nested loop.\n\n`grid[i][j] = h` means a tower of height `h` at row `i`, column `j`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "front", value: "0" },
                { name: "side", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Top view: count covered cells",
          body:
            "Looking straight down, a cell contributes exactly 1 to the area - whether it holds 1 cube or 4 - as long as it is not empty.\n\nAll four heights (1, 2, 3, 4) are greater than 0, so `top = 4`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "every cell is covered → 4",
            },
            {
              kind: "vars",
              items: [{ name: "top", value: "4", state: "found" }],
            },
          ],
        },
        {
          title: "Row 0: max(1, 2)",
          body:
            "The front view looks along the rows: row 0 is a wall of two towers with heights 1 and 2, and its silhouette is as tall as the tallest one.\n\n`max(1, 2) = 2`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "compare", "0,1": "active" },
              caption: "scanning row 0",
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "[1, 2]" },
                { name: "tallest", value: "max(1, 2) = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Front += 2",
          body: "Add the row's silhouette to the front area: `0 + 2 = 2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "front",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
            },
            {
              kind: "vars",
              items: [{ name: "front", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "Row 1: max(3, 4)",
          body: "Row 1 holds the towers 3 and 4, so its silhouette is `max(3, 4) = 4`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "1,0": "compare", "1,1": "active" },
              caption: "scanning row 1",
            },
            {
              kind: "vars",
              items: [
                { name: "row 1", value: "[3, 4]" },
                { name: "tallest", value: "max(3, 4) = 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Front += 4 → 6",
          body: "`2 + 4 = 6`: the front projection covers 6 squares.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "front",
              left: "2",
              op: "+",
              right: "4",
              result: "6",
            },
            {
              kind: "vars",
              items: [{ name: "front", value: "6", state: "found" }],
            },
          ],
        },
        {
          title: "Column 0: max(1, 3)",
          body:
            "The side view looks along the columns: column 0 holds 1 and 3, so its silhouette is `max(1, 3) = 3`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "compare", "1,0": "active" },
              caption: "scanning column 0",
            },
            {
              kind: "vars",
              items: [
                { name: "col 0", value: "[1, 3]" },
                { name: "tallest", value: "max(1, 3) = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Side += 3",
          body: "`0 + 3 = 3`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "side",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
            },
            {
              kind: "vars",
              items: [{ name: "side", value: "3", state: "found" }],
            },
          ],
        },
        {
          title: "Column 1: max(2, 4)",
          body: "Column 1 holds 2 and 4: `max(2, 4) = 4`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,1": "compare", "1,1": "active" },
              caption: "scanning column 1",
            },
            {
              kind: "vars",
              items: [
                { name: "col 1", value: "[2, 4]" },
                { name: "tallest", value: "max(2, 4) = 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Side += 4 → 7",
          body: "`3 + 4 = 7`: the side projection covers 7 squares.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "side",
              left: "3",
              op: "+",
              right: "4",
              result: "7",
            },
            {
              kind: "vars",
              items: [{ name: "side", value: "7", state: "found" }],
            },
          ],
        },
        {
          title: "Total: 4 + 6 + 7 = 17",
          body:
            "Add the three projections: `4 + 6 = 10`, then `10 + 7 = 17`.\n\nThree independent scans, each O(n²) - correct, but the grid is visited three times.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              label: "top + front",
              left: "4",
              op: "+",
              right: "6",
              result: "10",
            },
            {
              kind: "calc",
              label: "+ side",
              left: "10",
              op: "+",
              right: "7",
              result: "17",
              verdict: "match",
              verdictText: "all three views summed",
            },
            { kind: "answer", label: "return", value: "17", sub: "4 + 6 + 7" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass with running maxima",
      tagline: "Walk the grid once, updating top, the per-row maximum and the per-column maximum as you go.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "top = 0, front = [0] * n, side = [0] * n",
        "for every cell (i, j):",
        "    h = grid[i][j]",
        "    if h > 0: top += 1",
        "    front[i] = max(front[i], h)",
        "    side[j] = max(side[j], h)",
        "return top + sum(front) + sum(side)",
      ],
      code: `def projection_area(grid):
    n = len(grid)
    top = 0
    front = [0] * n
    side = [0] * n
    for i in range(n):
        for j in range(n):
            h = grid[i][j]
            if h > 0:
                top += 1
            front[i] = max(front[i], h)
            side[j] = max(side[j], h)
    return top + sum(front) + sum(side)`,
      steps: [
        {
          title: "One pass, remember the tall stacks",
          body:
            "Instead of three scans, walk the grid once and keep three running values: `top`, the tallest stack per row (`front`) and the tallest stack per column (`side`).\n\nAt the end each projection is just a sum.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "front", value: "[0, 0]" },
                { name: "side", value: "[0, 0]" },
              ],
            },
          ],
        },
        {
          title: "Cell (0,0): h = 1",
          body:
            "Read `h = grid[0][0] = 1`. It is non-empty, so `top` becomes 1. It is also the first candidate for row 0 and column 0: `front[0] = max(0, 1) = 1` and `side[0] = max(0, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "1" },
                { name: "top", value: "1" },
                { name: "front[0]", value: "max(0, 1) = 1", state: "new" },
                { name: "side[0]", value: "max(0, 1) = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cell (0,1): h = 2",
          body:
            "`h = 2`: `top = 2`, `front[0] = max(1, 2) = 2` and `side[1] = max(0, 2) = 2`.\n\nRow 0 now has its final silhouette - the same 2 the separate row scan found.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "2" },
                { name: "top", value: "2" },
                { name: "front[0]", value: "max(1, 2) = 2", state: "new" },
                { name: "side[1]", value: "max(0, 2) = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cell (1,0): h = 3",
          body:
            "`h = 3`: `top = 3`, `front[1] = max(0, 3) = 3` and `side[0] = max(1, 3) = 3`.\n\nColumn 0's maximum jumps from 1 to 3 - exactly what the separate column scan computed.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "3" },
                { name: "top", value: "3" },
                { name: "front[1]", value: "max(0, 3) = 3", state: "new" },
                { name: "side[0]", value: "max(1, 3) = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cell (1,1): h = 4",
          body:
            "The last cell: `h = 4`, so `top = 4`, `front[1] = max(3, 4) = 4` and `side[1] = max(2, 4) = 4`.\n\nEvery projection is now complete after a single visit of each cell.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 2],
                [3, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "4" },
                { name: "top", value: "4", state: "found" },
                { name: "front[1]", value: "max(3, 4) = 4", state: "found" },
                { name: "side[1]", value: "max(2, 4) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sum the three views: 17",
          body:
            "`front = [2, 4]` and `side = [3, 4]`, so `sum(front) = 6` and `sum(side) = 7`.\n\n`4 + 6 = 10`, then `10 + 7 = 17` - one pass instead of three.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "front", value: "[2, 4] → 6" },
                { name: "side", value: "[3, 4] → 7" },
                { name: "top", value: "4" },
              ],
            },
            {
              kind: "calc",
              label: "top + front",
              left: "4",
              op: "+",
              right: "6",
              result: "10",
            },
            {
              kind: "calc",
              label: "+ side",
              left: "10",
              op: "+",
              right: "7",
              result: "17",
              verdict: "match",
              verdictText: "same answer, one scan",
            },
            { kind: "answer", label: "return", value: "17", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
