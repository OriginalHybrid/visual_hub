import type { Lesson } from "../../lib/types";

const GRID = [
  ["a", "a", "a", "a"],
  ["a", "b", "b", "a"],
  ["a", "b", "b", "a"],
  ["a", "a", "a", "a"],
];

export const detectCyclesIn2DGrid: Lesson = {
  question: 1559,
  statement:
    "Given an `m x n` grid of characters, return `true` if there is a cycle of length 4 or more made of cells with the **same** value, moving only up, down, left or right and never immediately back to the cell you came from. Otherwise return `false`.",
  example: {
    input: 'grid = [["a","a","a","a"],["a","b","b","a"],["a","b","b","a"],["a","a","a","a"]]',
    output: "true",
    explanation:
      "The b square (1,1) → (1,2) → (2,2) → (2,1) → (1,1) is a 4-cycle, and the a border is a larger one.",
  },
  tags: ["Matrix", "Depth-First Search", "Breadth-First Search", "Union Find"],
  approaches: [
    {
      id: "dfs-parent",
      name: "DFS keeping the parent",
      tagline: "Walk same-letter neighbours; reaching an already-seen cell that is not your parent closes a loop.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "seen = grid of False",
        "dfs(i, j, pi, pj):",
        "    seen[i][j] = True",
        "    for each neighbour (ni, nj):",
        "        if outside the grid or grid[ni][nj] != grid[i][j]: skip",
        "        if (ni, nj) == (pi, pj): skip          # the cell we came from",
        "        if seen[ni][nj] or dfs(ni, nj, i, j): return True",
        "    return False",
        "",
        "for every cell (i, j):",
        "    if not seen[i][j] and dfs(i, j, -1, -1): return True",
        "return False",
      ],
      code: `def contains_cycle(grid):
    m, n = len(grid), len(grid[0])
    seen = [[False] * n for _ in range(m)]

    def dfs(i, j, pi, pj):
        seen[i][j] = True
        for ni, nj in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
            if not (0 <= ni < m and 0 <= nj < n):
                continue
            if grid[ni][nj] != grid[i][j] or (ni, nj) == (pi, pj):
                continue
            if seen[ni][nj] or dfs(ni, nj, i, j):
                return True
        return False

    for i in range(m):
        for j in range(n):
            if not seen[i][j] and dfs(i, j, -1, -1):
                return True
    return False`,
      steps: [
        {
          title: "Scan for an unvisited cell",
          body:
            "The outer loop looks for a cell nobody has explored yet. It starts at `(0, 0)`, which holds `a` and is unseen, so we call `dfs(0, 0, -1, -1)` - no parent yet.\n\nFrom now on every visited cell is marked, and a cycle is exactly an edge back into the visited set that is not the edge we came from.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0,0)", args: "parent none", state: "active" }],
            },
          ],
        },
        {
          title: "Mark (0,0) seen",
          body:
            "Inside `dfs`, the first action is `seen[0][0] = True`. Then the four neighbours are tried in the order down, up, right, left.\n\nDown is `(1, 0)` - also an `a` and unseen - so the recursion goes there.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "visited" } },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "1 cell" },
                { name: "next", value: "(1,0) down", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Recurse into (1,0)",
          body:
            "`dfs(1, 0, 0, 0)`: the new frame remembers its parent `(0, 0)`. The stack grows - each frame waits for the one below it to finish.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1,0)", args: "parent (0,0)", state: "active" },
                { name: "dfs(0,0)", args: "parent none", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Slide down the left edge",
          body:
            "At `(1, 0)` the first neighbour tried is `(2, 0)`; at `(2, 0)` it is `(3, 0)`. Both are `a`, unseen and not the parent, so the path keeps growing downward.\n\nFour `a` cells are now on the path.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "3,0": "active" },
            },
            { kind: "vars", items: [{ name: "path", value: "4 cells" }] },
          ],
        },
        {
          title: "Turn right along the bottom",
          body:
            "`(3, 0)` has nothing below it and its upper neighbour is the parent, so the walk turns right: `(3, 1)`, `(3, 2)`, `(3, 3)` - all `a`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "active",
              },
            },
            { kind: "vars", items: [{ name: "path", value: "7 cells" }] },
          ],
        },
        {
          title: "Climb the right edge",
          body:
            "From `(3, 3)` the only new same-letter neighbour is `(2, 3)`, then `(1, 3)`, then `(0, 3)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "visited",
                "2,3": "visited",
                "1,3": "visited",
                "0,3": "active",
              },
            },
            { kind: "vars", items: [{ name: "path", value: "10 cells" }] },
          ],
        },
        {
          title: "Walk left along the top",
          body:
            "`(0, 3)` → `(0, 2)` → `(0, 1)`, still on `a` cells that were never visited. The path now has 12 cells - the whole border.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "visited",
                "2,3": "visited",
                "1,3": "visited",
                "0,1": "active",
              },
            },
            { kind: "vars", items: [{ name: "path", value: "12 cells" }] },
          ],
        },
        {
          title: "The closing neighbour: (0,0)",
          body:
            "At `(0, 1)` the right neighbour is the parent `(0, 2)`. The left neighbour is `(0, 0)`: same letter `a`, already in `seen`, and **not** the parent.\n\nThat is exactly the cycle test: `seen[0][0] = True` and `(0, 0) != (0, 2)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "compare",
                "0,1": "active",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "visited",
                "2,3": "visited",
                "1,3": "visited",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "neighbour", value: "(0,0)" },
                { name: "seen?", value: "True", state: "found" },
                { name: "parent?", value: "no (parent is (0,2))", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return true",
          body:
            "The `or` in `if seen[ni][nj] or dfs(...)` short-circuits to True, so every waiting frame returns True too. The 12-cell `a` ring is a valid cycle (12 ≥ 4).\n\nThe `b` square in the middle is another 4-cycle - this grid is full of them.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "2,0": "found",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
                "3,3": "found",
                "2,3": "found",
                "1,3": "found",
              },
            },
            { kind: "answer", label: "return", value: "true", sub: "12-cell a-cycle found" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "A cycle exists exactly when an edge joins two cells that are already in the same set.",
      time: "O(mn α(mn))",
      space: "O(mn)",
      pseudocode: [
        "parent = each cell is its own set",
        "find(x): follow parent links to the root",
        "for each cell (i, j):",
        "    for (ni, nj) in ((i+1, j), (i, j+1)):",
        "        if inside and grid[ni][nj] == grid[i][j]:",
        "            a, b = find(i, j), find(ni, nj)",
        "            if a == b: return True",
        "            parent[a] = b",
        "return False",
      ],
      code: `def contains_cycle(grid):
    m, n = len(grid), len(grid[0])
    parent = list(range(m * n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i in range(m):
        for j in range(n):
            for ni, nj in ((i + 1, j), (i, j + 1)):
                if ni < m and nj < n and grid[ni][nj] == grid[i][j]:
                    a, b = find(i * n + j), find(ni * n + nj)
                    if a == b:
                        return True
                    parent[a] = b
    return False`,
      steps: [
        {
          title: "Every cell starts as its own set",
          body:
            "Think of same-letter cells as vertices joined by edges. A cycle exists exactly when adding an edge joins two vertices that are **already** connected.\n\nSo each of the 16 cells begins in its own set, and we scan edges once - only to the right and down, so no edge is examined twice.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, caption: "16 cells · 16 separate sets" },
            {
              kind: "vars",
              items: [
                { name: "unions", value: "0" },
                { name: "sets", value: "16" },
              ],
            },
          ],
        },
        {
          title: "First unions at (0,0)",
          body:
            "At `(0, 0)` the two candidate edges go to `(1, 0)` and `(0, 1)`. Both are `a`, and both are in different sets, so both unions succeed: `(0,0)`, `(1,0)` and `(0,1)` become one set.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active", "1,0": "found", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "unions", value: "2" },
                { name: "sets", value: "14" },
              ],
            },
          ],
        },
        {
          title: "The top row keeps merging",
          body:
            "Continuing row-major: `(0,1)-(0,2)`, `(0,2)-(0,3)` and `(0,3)-(1,3)` all join different sets - no cycle yet. After row 0 there have been 5 successful unions.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,3": "found",
              },
              caption: "all a-cells in row 0 are one set",
            },
            {
              kind: "vars",
              items: [
                { name: "unions", value: "5" },
                { name: "sets", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Row 1 links the b square",
          body:
            "Row 1 adds `(1,0)-(2,0)` and `(1,3)-(2,3)` on the `a` border, and three `b` edges: `(1,1)-(2,1)`, `(1,1)-(1,2)`, `(1,2)-(2,2)`.\n\nThe four `b` cells are now one set, connected by a path of three edges - a tree so far.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,3": "visited",
                "2,0": "visited",
                "2,3": "visited",
                "1,1": "found",
                "1,2": "found",
                "2,1": "found",
                "2,2": "found",
              },
              caption: "the b square is one set",
            },
            {
              kind: "vars",
              items: [
                { name: "unions", value: "10" },
                { name: "sets", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Row 2: one more a-union",
          body:
            "At `(2, 0)` the down edge to `(3, 0)` joins two different sets, so it succeeds: 11 unions, 5 sets left.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "2,0": "active",
                "3,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "unions", value: "11" },
                { name: "sets", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Next edge: (2,1)-(2,2)",
          body:
            "Now `(2, 1)` tries its right neighbour `(2, 2)`. Before unioning, both roots are computed: `find(2,1)` walks `(2,1) → (1,2) → (2,2)`, while `find(2,2)` is already the root `(2,2)`.\n\nBoth lookups return the same root `(2,2)`, so the two cells are in the **same** set - this edge would close a loop.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,1": "active", "2,2": "compare", "1,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(2,1)", value: "(2,2) via (1,2)", state: "active" },
                { name: "find(2,2)", value: "(2,2)", state: "active" },
                { name: "a == b", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Already connected → return true",
          body:
            "`if a == b` holds, so we return True without unioning. The existing path `(2,1)-(1,1)-(1,2)-(2,2)` plus the new edge is the 4-cycle around the `b` square.\n\nEvery cell and edge is handled once, so this is O(mn) with a tiny α factor.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,1": "found", "1,2": "found", "2,1": "found", "2,2": "found" },
              caption: "4-cycle: (1,1) → (1,2) → (2,2) → (2,1) → (1,1)",
            },
            { kind: "answer", label: "return", value: "true", sub: "edge (2,1)-(2,2) closes a cycle" },
          ],
        },
      ],
    },
  ],
};
