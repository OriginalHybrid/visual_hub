import type { CellState, Lesson } from "../../lib/types";

/** Canonical LeetCode example - grid1 is the map of "real" land. */
const GRID1 = [
  [1, 1, 1, 0, 0],
  [0, 1, 1, 1, 1],
  [0, 0, 0, 0, 0],
  [1, 0, 0, 0, 0],
  [1, 1, 0, 1, 1],
];

/** grid2 - the islands we test; some of them are not sub-islands. */
const GRID2 = [
  [1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1],
  [0, 1, 0, 0, 0],
  [1, 0, 1, 1, 0],
  [0, 1, 0, 1, 0],
];

/** The five islands of grid2, in the order the row-major scan finds them. */
const ISLAND_A: [number, number][] = [[0, 0], [0, 1], [0, 2], [1, 2], [1, 3], [1, 4]];
const ISLAND_B: [number, number][] = [[2, 1]];
const ISLAND_C: [number, number][] = [[3, 0]];
const ISLAND_D: [number, number][] = [[3, 2], [3, 3], [4, 3]];
const ISLAND_E: [number, number][] = [[4, 1]];

/** Matrix `states` map that paints every given cell with one state. */
const mark = (cells: [number, number][], state: CellState): Record<string, CellState> =>
  Object.fromEntries(cells.map(([r, c]) => [`${r},${c}`, state]));

export const countSubIslands: Lesson = {
  question: 1905,
  statement:
    "You are given two `m × n` binary matrices, `grid1` and `grid2`, where `1` is land and `0` is water. An island is a maximal group of land cells connected 4-directionally. An island of `grid2` is a sub-island if every one of its cells is also land in `grid1`. Return the number of sub-islands in `grid2`.",
  example: {
    input:
      "grid1 = [[1,1,1,0,0],[0,1,1,1,1],[0,0,0,0,0],[1,0,0,0,0],[1,1,0,1,1]], grid2 = [[1,1,1,0,0],[0,0,1,1,1],[0,1,0,0,0],[1,0,1,1,0],[0,1,0,1,0]]",
    output: "3",
    explanation:
      "grid2 has five islands. The big top island, the single cell (3,0) and the single cell (4,1) lie entirely on land in grid1 → 3 sub-islands. The island at (2,1) and the island {(3,2),(3,3),(4,3)} contain cells that are water in grid1.",
  },
  tags: ["Matrix", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "collect-then-check",
      name: "Collect, then check",
      tagline: "Flood each grid2 island into a list of cells, then test every cell against grid1.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "seen = m x n grid of False",
        "count = 0",
        "for each (i, j) of grid2:",
        "    if grid2[i][j] == 0 or seen[i][j]: continue",
        "    cells, stack = [], [(i, j)]",
        "    seen[i][j] = True",
        "    while stack:",
        "        r, c = stack.pop()",
        "        cells.append((r, c))",
        "        push every unseen land neighbour, marking it seen",
        "    if all(grid1[r][c] == 1 for (r, c) in cells):",
        "        count += 1",
        "return count",
      ],
      code: `def count_sub_islands(grid1, grid2):
    m, n = len(grid2), len(grid2[0])
    seen = [[False] * n for _ in range(m)]
    count = 0
    for i in range(m):
        for j in range(n):
            if grid2[i][j] == 0 or seen[i][j]:
                continue
            cells, stack = [], [(i, j)]
            seen[i][j] = True
            while stack:
                r, c = stack.pop()
                cells.append((r, c))
                for x, y in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                    if 0 <= x < m and 0 <= y < n and grid2[x][y] and not seen[x][y]:
                        seen[x][y] = True
                        stack.append((x, y))
            if all(grid1[r][c] == 1 for r, c in cells):
                count += 1
    return count`,
      steps: [
        {
          title: "Scan grid2 for untouched land",
          body:
            "`grid2` is the map we count islands on. The double loop walks it row by row, column by column, skipping water and cells that an earlier flood already claimed.\n\nNothing is visited yet, so the first land - (0,0) - is about to start the first flood.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid2",
              rows: GRID2,
              caption: "1 = land · 0 = water",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "5" },
                { name: "n", value: "5" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Open a flood at (0,0)",
          body:
            "A new island begins: `cells = []` will collect its coordinates and `stack = [(0,0)]` holds the cells still to explore.\n\nThe start cell is marked seen right away (line 10), so no neighbour can ever push it twice.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid2",
              rows: GRID2,
              states: { "0,0": "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(0,0)", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "seen", value: "{(0,0)}" }, { name: "cells", value: "[]" }] },
          ],
        },
        {
          title: "The flood swallows the top island",
          body:
            "Pop order: (0,0) pushes (0,1); (0,1) pushes (0,2); (0,2) pushes (1,2). That last push matters - (1,2) is the bridge that pulls (1,3) and (1,4) into the same island.\n\nSix cells in total, and the stack is empty again: the island is complete.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid2",
              rows: GRID2,
              states: mark(ISLAND_A, "visited"),
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "cells", value: "6 coordinates" }] },
          ],
        },
        {
          title: "Check all six cells against grid1",
          body:
            "`all(...)` walks the collected cells and asks one question each time: is `grid1[r][c]` land? It stops at the first `0`.\n\nHere every one of the six cells is also land in `grid1`, so the test returns True.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid1",
              rows: GRID1,
              states: mark(ISLAND_A, "found"),
              caption: "the same six cells, checked on grid1",
            },
            {
              kind: "vars",
              items: [
                { name: "cells", value: "6" },
                { name: "land in grid1", value: "6" },
                { name: "all(...)", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pass → count = 1",
          body:
            "The island survived the check, so `count` grows by one. Its cells are already seen - they will never be scanned again.\n\nThe scan moves on to the next unvisited land.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: mark(ISLAND_A, "found") },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Island (2,1) fails the check",
          body:
            "The next unseen land is (2,1) - a one-cell island, so the flood is trivial.\n\nThe check looks at `grid1[2][1]`: it is `0`. Even though (2,1) is land in grid2, that spot is water in grid1, so `all(...)` is False and nothing is counted.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid1",
              rows: GRID1,
              states: mark(ISLAND_B, "out"),
              caption: "grid1[2][1] = 0 → not a sub-island",
            },
            {
              kind: "vars",
              items: [
                { name: "all(...)", value: "False", state: "muted" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Island (3,0) passes → count = 2",
          body: "The single cell (3,0) is land in both grids: `grid1[3][0] = 1`. One more sub-island.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_C, "found") },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Island D fails at (3,2)",
          body:
            "This island has three cells, but the check only needs the first mismatch: `grid1[3][2] = 0`.\n\nNotice `grid1[4][3] = 1` - one bad cell rejects the whole island no matter how good the others are.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid1",
              rows: GRID1,
              states: { ...mark(ISLAND_D, "muted"), "3,2": "out", "4,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "all(...)", value: "False", state: "muted" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Last island (4,1) → count = 3",
          body:
            "The final land is (4,1), land in both grids. `count` becomes 3, and every cell of grid2 has been visited exactly once.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_E, "found") },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three of the five islands were fully contained in grid1's land: the top island, (3,0) and (4,1).",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid2",
              rows: GRID2,
              states: {
                ...mark(ISLAND_A, "found"),
                ...mark(ISLAND_B, "out"),
                ...mark(ISLAND_C, "found"),
                ...mark(ISLAND_D, "out"),
                ...mark(ISLAND_E, "found"),
              },
            },
            { kind: "answer", label: "return", value: "3", sub: "3 sub-islands out of 5 islands" },
          ],
        },
      ],
    },
    {
      id: "verdict-dfs",
      name: "Verdict DFS",
      tagline: "One recursive call per island that returns 1 only if every cell it sinks was land in grid1.",
      time: "O(m · n)",
      space: "O(m · n) recursion",
      pseudocode: [
        "dfs(i, j):",
        "    if out of bounds or grid2[i][j] == 0: return 1",
        "    grid2[i][j] = 0                  # sink",
        "    result = grid1[i][j]",
        "    for each neighbour (x, y):",
        "        result &= dfs(x, y)          # always recurses",
        "    return result",
        "count = 0",
        "for each cell: if grid2[i][j] == 1: count += dfs(i, j)",
        "return count",
      ],
      code: `def count_sub_islands(grid1, grid2):
    m, n = len(grid2), len(grid2[0])

    def dfs(i, j):
        if not (0 <= i < m and 0 <= j < n and grid2[i][j] == 1):
            return 1
        grid2[i][j] = 0
        result = grid1[i][j]
        for x, y in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
            result &= dfs(x, y)
        return result

    count = 0
    for i in range(m):
        for j in range(n):
            if grid2[i][j] == 1:
                count += dfs(i, j)
    return count`,
      steps: [
        {
          title: "Scan finds (0,0) → dfs(0,0)",
          body:
            "Same row-major scan, but now one recursive call judges a whole island and returns its verdict: 1 for a sub-island, 0 otherwise.\n\n`grid2` itself doubles as the seen map - every visited cell is sunk to water.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: { "0,0": "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0,0)", args: "i=0, j=0", state: "active" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Sink (0,0), seed result from grid1",
          body:
            "`grid2[0][0] = 0` marks the cell visited for good. Then `result` starts as `grid1[0][0] = 1` - the cell's own verdict.\n\nEverything the recursion discovers is ANDed into this value.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: { "0,0": "visited" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0,0)", args: "result = 1", state: "active" }] },
            { kind: "vars", items: [{ name: "result", value: "grid1[0][0] = 1", state: "active" }] },
          ],
        },
        {
          title: "Water neighbours return 1",
          body:
            "For a neighbour that is water (or outside the grid) the base case returns `1` - the identity for AND, meaning \"nothing here can invalidate the island\".\n\nFor example (1,0) is water in grid2, so `dfs(1,0)` returns 1 without touching anything.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid2",
              rows: GRID2,
              states: { "0,0": "visited", "1,0": "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1,0)", args: "water → returns 1", state: "returning" },
                { name: "dfs(0,0)", args: "waiting for neighbours", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "All cells return 1 → dfs(0,0) = 1",
          body:
            "Each land cell returns `grid1[r][c] & children`. All six cells of the top island are 1 in grid1, so every frame returns 1 and the original call returns 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_A, "found") },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0,0)", args: "returns 1", state: "returning" }],
            },
          ],
        },
        {
          title: "count += 1",
          body:
            "The outer scan adds the verdict: `count = 0 + 1 = 1`. Cells sunk by the flood are skipped by the scan, so each island is judged exactly once.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: mark(ISLAND_A, "visited") },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Island (2,1): result starts at 0",
          body:
            "`grid1[2][1] = 0`, so this island's verdict starts at 0. It has no land neighbours, so the single frame returns at once.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_B, "out") },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(2,1)", args: "result = 0", state: "active" }] },
            { kind: "vars", items: [{ name: "result", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Return 0 → count stays 1",
          body:
            "`dfs(2,1)` returns 0, so `count += 0` changes nothing. The island was still sunk in grid2: rejected, but visited.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: mark(ISLAND_B, "out") },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Island D: (3,2) is water in grid1",
          body:
            "The scan reaches (3,2). `result = grid1[3][2] = 0` - the verdict is already decided.\n\nBut the recursion is not done: this island still has unseen cells.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: { "3,2": "out" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3,2)", args: "result = 0", state: "active" }],
            },
          ],
        },
        {
          title: "No short-circuit → the rest is still sunk",
          body:
            "`result &= dfs(x, y)` always evaluates `dfs` - `&=` is not `and`. So (3,3) and (4,3) are still visited and sunk even though the verdict is already 0.\n\nWith `result = result and dfs(...)` the recursion would stop early and leave land behind, which the outer scan could then mistake for a new island.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: mark(ISLAND_D, "visited") },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4,3)", args: "last cell of the island", state: "active" },
                { name: "dfs(3,3)", args: "result = 0 · waiting", state: "waiting" },
                { name: "dfs(3,2)", args: "result = 0 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(4,1) → count = 3",
          body:
            "The last island is the single cell (4,1), land in grid1: verdict 1. `count` becomes 3.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_E, "found") },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "Every cell was visited once, and the verdicts added up to 3.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(m·n) time · O(m·n) recursion, no extra grid" },
          ],
        },
      ],
    },
    {
      id: "bfs-flag",
      name: "BFS with a flag",
      tagline: "Queue-based flood that flips a boolean the moment a cell turns out to be water in grid1.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "count = 0",
        "for each (i, j) with grid2[i][j] == 1 and not seen:",
        "    queue, good = [(i, j)], True",
        "    seen[i][j] = True",
        "    while queue:",
        "        r, c = queue.pop(0)",
        "        if grid1[r][c] == 0: good = False",
        "        for each unseen land neighbour (x, y):",
        "            seen[x][y] = True; queue.append((x, y))",
        "    if good: count += 1",
        "return count",
      ],
      code: `def count_sub_islands(grid1, grid2):
    m, n = len(grid2), len(grid2[0])
    seen = [[False] * n for _ in range(m)]
    count = 0
    for i in range(m):
        for j in range(n):
            if grid2[i][j] == 0 or seen[i][j]:
                continue
            queue, good = [(i, j)], True
            seen[i][j] = True
            while queue:
                r, c = queue.pop(0)
                if grid1[r][c] == 0:
                    good = False
                for x, y in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                    if 0 <= x < m and 0 <= y < n and grid2[x][y] and not seen[x][y]:
                        seen[x][y] = True
                        queue.append((x, y))
            if good:
                count += 1
    return count`,
      steps: [
        {
          title: "Queue-based flood: start at (0,0)",
          body:
            "BFS keeps the same idea but swaps the stack for a queue plus a boolean `good`. `good` starts True and is flipped the moment a popped cell is water in grid1.\n\n(0,0) is enqueued and marked seen.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: { "0,0": "active" } },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[(0,0)]" },
                { name: "good", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0): land in grid1",
          body:
            "Check the popped cell against grid1: `grid1[0][0] = 1`, so `good` stays True. Its unvisited land neighbour (0,1) is enqueued.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid2",
              rows: GRID2,
              states: { "0,0": "compare", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[(0,1)]" },
                { name: "good", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Island A drains → count = 1",
          body:
            "The queue empties after visiting the same six cells. No popped cell was water in grid1, so `good` is still True and `count += 1`.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_A, "found") },
            {
              kind: "vars",
              items: [
                { name: "good", value: "True", state: "found" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Island (2,1): good flips to False",
          body:
            "Pop (2,1): `grid1[2][1] = 0`, so `good = False`. The queue is empty, so the island ends immediately.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_B, "out") },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[]" },
                { name: "good", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "if good is False → skipped",
          body:
            "The `if good` guard sees False, so `count` stays 1. The cell was marked seen, so the scan never revisits it.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: mark(ISLAND_B, "out") },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Island (3,0) → count = 2",
          body: "A single cell, land in both grids: `good` stays True and count becomes 2.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_C, "found") },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Island D: (3,2) is water in grid1",
          body:
            "Pop (3,2): `grid1[3][2] = 0` → `good = False`. Its land neighbours (3,3) and (4,3) are still enqueued - the BFS drains the island regardless.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: { "3,2": "out" } },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[(3,3), (4,3)]" },
                { name: "good", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Neighbours are still visited",
          body:
            "Even with `good = False` the neighbour check keeps running: (3,3) and (4,3) are marked seen and enqueued, then popped. The island is rejected as a whole, but fully visited.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "grid2", rows: GRID2, states: mark(ISLAND_D, "visited") },
            {
              kind: "vars",
              items: [
                { name: "good", value: "False" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Last island (4,1) → count = 3",
          body: "The final unvisited land is (4,1), land in grid1: `good` stays True and count becomes 3.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid1", rows: GRID1, states: mark(ISLAND_E, "found") },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "Three islands never touched water in grid1.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "BFS · O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
