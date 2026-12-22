import type { Lesson } from "../../lib/types";

export const matrixCellsInDistanceOrder: Lesson = {
  question: 1030,
  statement:
    "You are given `rows`, `cols`, `rCenter` and `cCenter`. Consider a `rows × cols` matrix and the cell `(rCenter, cCenter)`. Return the coordinates of every cell, ordered by Manhattan distance from `(rCenter, cCenter)` - that is `|r - rCenter| + |c - cCenter|` for a cell `(r, c)`. Cells at equal distance may appear in any order.",
  example: {
    input: "rows = 1, cols = 2, rCenter = 0, cCenter = 0",
    output: "[[0,0],[0,1]]",
    explanation:
      "There are only two cells: (0,0) is at distance 0 from the center and (0,1) is at distance 1, so the center must come first.",
  },
  tags: ["Array", "Math", "Sorting", "Breadth-First Search"],
  approaches: [
    {
      id: "enumerate-sort",
      name: "Enumerate + sort",
      tagline: "List every cell, compute its distance, and let Python's sort put them in order.",
      time: "O(rows · cols · log(rows · cols))",
      space: "O(rows · cols)",
      pseudocode: [
        "cells = [(r, c) for r in range(rows) for c in range(cols)]",
        "cells.sort(key=lambda p: abs(p[0] - rCenter) + abs(p[1] - cCenter))",
        "return [list(p) for p in cells]",
      ],
      code: `def all_cells_dist_order(rows, cols, rCenter, cCenter):
    cells = [(r, c) for r in range(rows) for c in range(cols)]
    cells.sort(key=lambda p: abs(p[0] - rCenter) + abs(p[1] - cCenter))
    return [list(p) for p in cells]`,
      steps: [
        {
          title: "List every cell, row by row",
          body:
            "The example card shows the smallest possible grid (1×2 with the center in a corner), where the only distances are 0 and 1. To watch an ordering actually happen we trace a 2×2 grid with the same center `(0,0)` - four cells, distances 0, 1, 1 and 2.\n\nThe first line enumerates every cell: all rows, and every column inside each row.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              caption: "each cell is labelled with its (row, col) coordinate",
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "2" },
                { name: "cols", value: "2" },
                { name: "center", value: "(0, 0)" },
                { name: "cells", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Distance of (0,0): 0 + 0 = 0",
          body:
            "The sort key is the Manhattan distance to the center: `|r - rCenter| + |c - cCenter|`. Start with the top-left cell `(0,0)`.\n\n`|0 - 0| + |0 - 0| = 0 + 0 = 0` - it is the center itself.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "calc",
              label: "|r − rCenter| + |c − cCenter|",
              left: "|0 − 0|",
              op: "+",
              right: "|0 − 0|",
              result: "0",
            },
            { kind: "hash", label: "distance", entries: [{ key: "(0,0)", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Distance of (0,1): 0 + 1 = 1",
          body:
            "Next cell in row-major order: `(0,1)`. The row still matches the center, the column is one step away.\n\n`|0 - 0| + |1 - 0| = 0 + 1 = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "calc",
              label: "|r − rCenter| + |c − cCenter|",
              left: "|0 − 0|",
              op: "+",
              right: "|1 − 0|",
              result: "1",
            },
            {
              kind: "hash",
              label: "distance",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(0,1)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Distance of (1,0): 1 + 0 = 1",
          body:
            "First cell of the second row: `(1,0)`. Now the row differs by one and the column matches.\n\n`|1 - 0| + |0 - 0| = 1 + 0 = 1` - same distance as `(0,1)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active" },
            },
            {
              kind: "calc",
              label: "|r − rCenter| + |c − cCenter|",
              left: "|1 − 0|",
              op: "+",
              right: "|0 − 0|",
              result: "1",
            },
            {
              kind: "hash",
              label: "distance",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(0,1)", value: "1" },
                { key: "(1,0)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Distance of (1,1): 1 + 1 = 2",
          body:
            "The last cell is the far corner, one step away in both directions.\n\n`|1 - 0| + |1 - 0| = 1 + 1 = 2` - the largest distance in this grid.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "calc",
              label: "|r − rCenter| + |c − cCenter|",
              left: "|1 − 0|",
              op: "+",
              right: "|1 − 0|",
              result: "2",
            },
            {
              kind: "hash",
              label: "distance",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(0,1)", value: "1" },
                { key: "(1,0)", value: "1" },
                { key: "(1,1)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort by the computed distances",
          body:
            "Every cell now has a key: `(0,0) → 0`, `(0,1) → 1`, `(1,0) → 1`, `(1,1) → 2`. Sorting puts the center first and the far corner last.\n\nThe two distance-1 cells may appear in either order - ties are arbitrary, and the problem accepts any valid order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cells (sorted)",
              values: ["(0,0)", "(0,1)", "(1,0)", "(1,1)"],
              indexLabels: [0, 1, 1, 2],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "muted" },
              caption: "small number under each cell = its distance",
            },
            {
              kind: "vars",
              items: [
                { name: "sort key", value: "Manhattan distance" },
                { name: "ties", value: "any order" },
              ],
            },
          ],
        },
        {
          title: "Return the coordinates",
          body:
            "The tuples are converted back to plain lists: `[[0,0],[0,1],[1,0],[1,1]]`.\n\nFor the 1×2 example the same code returns `[[0,0],[0,1]]` - only two cells exist, at distances 0 and 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "found", "0,1": "visited", "1,0": "visited", "1,1": "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[0,1],[1,0],[1,1]]",
              sub: "distances 0, 1, 1, 2",
            },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "Breadth-first search",
      tagline: "Grow outward from the center ring by ring - BFS leaves every cell in distance order for free.",
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      pseudocode: [
        "q = deque([(rCenter, cCenter)])",
        "seen = {(rCenter, cCenter)}",
        "order = []",
        "while q:",
        "    r, c = q.popleft()",
        "    order.append([r, c])",
        "    for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):",
        "        nr, nc = r + dr, c + dc",
        "        if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen:",
        "            seen.add((nr, nc))",
        "            q.append((nr, nc))",
        "return order",
      ],
      code: `from collections import deque

def all_cells_dist_order(rows, cols, rCenter, cCenter):
    q = deque([(rCenter, cCenter)])
    seen = {(rCenter, cCenter)}
    order = []
    while q:
        r, c = q.popleft()
        order.append([r, c])
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen:
                seen.add((nr, nc))
                q.append((nr, nc))
    return order`,
      steps: [
        {
          title: "Start the queue at the center",
          body:
            "BFS grows outward one ring at a time. A queue holds the cells waiting to be visited, `seen` stops a cell from entering twice, and `order` collects the output.\n\nThe center is the only cell at distance 0, so it starts alone. Every later cell is pushed only from a closer neighbor - that is why the queue always leaves cells in nondecreasing distance.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "(0,0)" },
                { name: "seen", value: "{(0,0)}" },
                { name: "order", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0) into the order",
          body:
            "`popleft` takes the oldest entry - the closest waiting cell. Appending it to `order` fixes its final position.\n\nThe queue is empty again until the neighbors of `(0,0)` are pushed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[]" },
                { name: "order", value: "[(0,0)]" },
              ],
            },
          ],
        },
        {
          title: "Neighbors of (0,0): compute (r + dr, c + dc)",
          body:
            "For each of the four directions we first compute the neighbor coordinate: `(0+0, 0+1) = (0,1)`, `(0+1, 0+0) = (1,0)`, `(0+0, 0-1) = (0,-1)`, `(0-1, 0+0) = (-1,0)`.\n\nOnly after computing do we judge each one: is it inside the grid, and has it been seen? Two are outside on this 2×2 board.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "hash",
              label: "candidate neighbors",
              entries: [
                { key: "(0,1)", value: "inside grid", state: "new" },
                { key: "(1,0)", value: "inside grid", state: "new" },
                { key: "(0,-1)", value: "col −1 → outside", state: "muted" },
                { key: "(-1,0)", value: "row −1 → outside", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Push the two valid neighbors",
          body:
            "`(0,1)` and `(1,0)` pass both tests, so they join `seen` and the queue. Both are at distance 1 - the whole first ring.\n\nDirection order decides the tie order inside a ring; either order is a valid answer.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "found", "0,1": "visited", "1,0": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "(0,1), (1,0)" },
                { name: "seen", value: "{(0,0),(0,1),(1,0)}" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,1)",
          body:
            "The next cell in line is `(0,1)`, distance 1. It leaves the queue and lands in `order`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "(1,0)" },
                { name: "order", value: "[(0,0), (0,1)]" },
              ],
            },
          ],
        },
        {
          title: "Expand (0,1): one new cell",
          body:
            "Compute the four neighbors of `(0,1)`: `(0,2)` is outside (column 2 does not exist), `(1,1)` is new, `(0,0)` is already seen, `(-1,1)` is outside (row -1).\n\nOnly `(1,1)` is pushed - it is the single cell at distance 2.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "visited", "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "candidate neighbors",
              entries: [
                { key: "(0,2)", value: "col 2 → outside", state: "muted" },
                { key: "(1,1)", value: "new → push", state: "new" },
                { key: "(0,0)", value: "already seen", state: "muted" },
                { key: "(-1,1)", value: "row −1 → outside", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Drain the rest: (1,0) then (1,1)",
          body:
            "`(1,0)` pops next; its only unseen neighbor `(1,1)` is already queued, so nothing is added. Then `(1,1)` pops and the queue is empty.\n\nFinal order: `[[0,0],[0,1],[1,0],[1,1]]` - exactly nondecreasing distance.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[]" },
                { name: "order", value: "[(0,0), (0,1), (1,0), (1,1)]" },
              ],
            },
          ],
        },
        {
          title: "Return the order",
          body:
            "The `while q` loop ends when the queue is empty, and `order` already holds every cell exactly once - that is the answer.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[0,1],[1,0],[1,1]]",
              sub: "O(rows · cols) time and space",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-by-distance",
      name: "Bucket by distance",
      tagline: "Distances are small integers - drop each cell into a bucket and read the buckets in order.",
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      pseudocode: [
        "maxd = (rows - 1) + (cols - 1)",
        "buckets = [[] for _ in range(maxd + 1)]",
        "for r in range(rows):",
        "    for c in range(cols):",
        "        d = abs(r - rCenter) + abs(c - cCenter)",
        "        buckets[d].append([r, c])",
        "return [cell for bucket in buckets for cell in bucket]",
      ],
      code: `def all_cells_dist_order(rows, cols, rCenter, cCenter):
    maxd = (rows - 1) + (cols - 1)
    buckets = [[] for _ in range(maxd + 1)]
    for r in range(rows):
        for c in range(cols):
            d = abs(r - rCenter) + abs(c - cCenter)
            buckets[d].append([r, c])
    return [cell for bucket in buckets for cell in bucket]`,
      steps: [
        {
          title: "Max distance = 2, so 3 buckets",
          body:
            "A distance can never exceed the distance to the opposite corner: `(rows-1) + (cols-1) = (2-1) + (2-1) = 2`. So the only possible values are 0, 1 and 2 - one bucket per value, and no sorting is ever needed.\n\nBuckets are filled in row-major order, which fixes the tie order inside each bucket.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
            },
            {
              kind: "calc",
              label: "maxd = (rows − 1) + (cols − 1)",
              left: "(2 − 1)",
              op: "+",
              right: "(2 − 1)",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "buckets", value: "[[], [], []]" },
                { name: "center", value: "(0, 0)" },
              ],
            },
          ],
        },
        {
          title: "Cell (0,0): 0 + 0 = 0 → bucket 0",
          body:
            "Walk the grid row by row. For `(0,0)` compute `|0 - 0| + |0 - 0| = 0`, then append it to `buckets[0]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "|0 − 0|", op: "+", right: "|0 − 0|", result: "0" },
            { kind: "hash", label: "buckets", entries: [{ key: "0", value: "[(0,0)]", state: "new" }] },
          ],
        },
        {
          title: "Cell (0,1): 0 + 1 = 1 → bucket 1",
          body:
            "Next cell `(0,1)`: `|0 - 0| + |1 - 0| = 0 + 1 = 1`, so it lands in bucket 1 - the first cell of the distance-1 ring.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "calc", left: "|0 − 0|", op: "+", right: "|1 − 0|", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[(0,0)]" },
                { key: "1", value: "[(0,1)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cell (1,0): 1 + 0 = 1 → bucket 1",
          body:
            "`(1,0)`: `|1 - 0| + |0 - 0| = 1 + 0 = 1`. Bucket 1 grows to two cells - both at the same distance, in row-major order.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active" },
            },
            { kind: "calc", left: "|1 − 0|", op: "+", right: "|0 − 0|", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[(0,0)]" },
                { key: "1", value: "[(0,1), (1,0)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cell (1,1): 1 + 1 = 2 → bucket 2",
          body:
            "The far corner: `|1 - 0| + |1 - 0| = 1 + 1 = 2`. It is the only cell at the maximum distance, so bucket 2 holds exactly it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0,0", "0,1"],
                ["1,0", "1,1"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            { kind: "calc", left: "|1 − 0|", op: "+", right: "|1 − 0|", result: "2" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[(0,0)]" },
                { key: "1", value: "[(0,1), (1,0)]" },
                { key: "2", value: "[(1,1)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Concatenate the buckets",
          body:
            "Reading buckets 0, 1, 2 in order gives increasing distance for free: `[[0,0],[0,1],[1,0],[1,1]]`.\n\nEvery cell was visited exactly once - O(rows · cols) time with no sort and no queue.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cells (bucket order)",
              values: ["(0,0)", "(0,1)", "(1,0)", "(1,1)"],
              indexLabels: [0, 1, 1, 2],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "muted" },
              caption: "small number under each cell = its bucket (distance)",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[0,1],[1,0],[1,1]]",
              sub: "O(rows · cols) time · no sorting",
            },
          ],
        },
      ],
    },
  ],
};
