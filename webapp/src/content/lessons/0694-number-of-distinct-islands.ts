import type { Lesson } from "../../lib/types";

const GRID = [
  [1, 1, 0, 0, 0],
  [1, 1, 0, 0, 0],
  [0, 0, 0, 1, 1],
  [0, 0, 0, 1, 1],
];

export const numberOfDistinctIslands: Lesson = {
  question: 694,
  statement:
    "Given an `m × n` binary matrix `grid`, count how many distinct islands it contains. An island is a maximal group of `1`s connected 4-directionally (up, down, left, right). Two islands have the same shape if one can be translated - moved without rotating or flipping - to match the other exactly.",
  example: {
    input:
      "grid = [[1,1,0,0,0],[1,1,0,0,0],[0,0,0,1,1],[0,0,0,1,1]]",
    output: "1",
    explanation:
      "Both islands are 2×2 blocks - the same shape at different positions - so there is only one distinct island.",
  },
  tags: ["Array", "Hash Table", "Depth-First Search", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "direction-path",
      name: "Direction path (DFS)",
      tagline: "Record the walk itself: a letter per move and a B per backtrack. Equal shapes write equal paths.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "shapes = set()",
        "for each cell (r, c) with grid[r][c] == 1:",
        "    path = []",
        "    dfs(r, c, path, \"O\")",
        "    shapes.add(\"\".join(path))",
        "return len(shapes)",
        "dfs(r, c, path, d):",
        "    if outside grid or grid[r][c] != 1: return",
        "    grid[r][c] = 0",
        "    path.append(d)",
        "    for dr, dc, nd in ((1,0,\"D\"), (-1,0,\"U\"), (0,1,\"R\"), (0,-1,\"L\")):",
        "        dfs(r + dr, c + dc, path, nd)",
        "    path.append(\"B\")",
      ],
      code: `def num_distinct_islands(grid):
    rows, cols = len(grid), len(grid[0])
    shapes = set()

    def dfs(r, c, path, d):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != 1:
            return
        grid[r][c] = 0
        path.append(d)
        for dr, dc, nd in ((1, 0, "D"), (-1, 0, "U"), (0, 1, "R"), (0, -1, "L")):
            dfs(r + dr, c + dc, path, nd)
        path.append("B")

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                path = []
                dfs(r, c, path, "O")
                shapes.add("".join(path))
    return len(shapes)`,
      steps: [
        {
          title: "Scan finds the first 1 at (0,0)",
          body:
            "Row-major scan checks each cell. At (0,0) the value is `1`, so a brand-new island starts here.\n\nNothing is recorded yet - the path starts empty.",
          pseudoLine: 2,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "visited cells stay 1 on screen; the shading is what dfs changes",
            },
            {
              kind: "vars",
              items: [
                { name: "shapes", value: "{}" },
                { name: "path", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Enter (0,0): record O",
          body:
            "The guard passes - inside the grid and still `1` - so the cell is sunk (`grid[r][c] = 0`) and the direction that got here is appended. The origin is `O`.\n\nAfter this, (0,0) can never be entered again.",
          pseudoLine: 10,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "(0,0) · d = O", state: "active" }],
            },
            { kind: "vars", items: [{ name: "path", value: "O" }] },
          ],
        },
        {
          title: "Down to (1,0): record D",
          body:
            "The direction loop tries down first: (1,0) is in bounds and `1`, so `dfs(1,0,\"D\")` is called. The child passes its guard, sinks the cell and appends `D`.\n\nThe parent frame waits below while the child works.",
          pseudoLine: 12,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(1,0) · d = D", state: "active" },
                { name: "dfs", args: "(0,0) · d = O", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "OD" }] },
          ],
        },
        {
          title: "Right to (1,1): record R",
          body:
            "From (1,0): down (2,0) is water, up (0,0) is sunk, right (1,1) is `1` → recurse. The cell is sunk and `R` is appended.",
          pseudoLine: 12,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(1,1) · d = R", state: "active" },
                { name: "dfs", args: "(1,0) · d = D", state: "waiting" },
                { name: "dfs", args: "(0,0) · d = O", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "ODR" }] },
          ],
        },
        {
          title: "Up to (0,1): record U",
          body:
            "From (1,1): down (2,1) is water, up (0,1) is `1` → recurse. Sink it and append `U`. All four cells of the block are now marked.",
          pseudoLine: 12,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "0,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(0,1) · d = U", state: "active" },
                { name: "dfs", args: "(1,1) · d = R", state: "waiting" },
                { name: "dfs", args: "(1,0) · d = D", state: "waiting" },
                { name: "dfs", args: "(0,0) · d = O", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "ODRU" }] },
          ],
        },
        {
          title: "(0,1) is a dead end → B",
          body:
            "From (0,1): down (1,1) is sunk, up is outside, right (0,2) is water, left (0,0) is sunk. No call succeeds, so the loop ends and the frame appends a backtrack marker `B` before returning.",
          pseudoLine: 13,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "0,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(0,1) · d = U", state: "returning" },
                { name: "dfs", args: "(1,1) · d = R", state: "waiting" },
                { name: "dfs", args: "(1,0) · d = D", state: "waiting" },
                { name: "dfs", args: "(0,0) · d = O", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "ODRUB" }] },
          ],
        },
        {
          title: "Unwind: one B per finished cell",
          body:
            "Back in (1,1): right (1,2) is water, left is sunk → append `B`. Same for (1,0) and (0,0): each finished frame writes its own `B`.\n\nThe full signature is `ODRUBBBB` - the walk plus where it turned back.",
          pseudoLine: 13,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "0,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "(0,0) · d = O", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "path", value: "ODRUBBBB", state: "found" }] },
          ],
        },
        {
          title: "Second island → same path",
          body:
            "The scan continues and finds (2,3). Its DFS walks down, right, up - `D`, `R`, `U` - then backtracks four times, writing exactly `ODRUBBBB` again.\n\nBoth islands are 2×2 blocks, so the set receives the same string twice: it still holds one entry.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "path of island 2", value: "ODRUBBBB" },
                { name: "shapes", value: "{ 'ODRUBBBB' }" },
              ],
            },
          ],
        },
        {
          title: "Return len(shapes) = 1",
          body:
            "Every island has been walked. The set contains exactly one distinct path string, so the answer is 1.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid (final)",
              rows: GRID,
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,3": "found",
                "2,4": "found",
                "3,3": "found",
                "3,4": "found",
              },
            },
            { kind: "answer", label: "return", value: "1", sub: "one distinct walk signature" },
          ],
        },
      ],
    },
    {
      id: "normalized-dfs",
      name: "Normalized shape (DFS)",
      tagline: "Collect each island's cells, shift them to the origin and compare the sorted offsets.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "seen, shapes = set(), set()",
        "for each cell (r, c) with grid[r][c] == 1 and (r, c) not in seen:",
        "    cells = []",
        "    dfs(r, c, cells)",
        "    base_r, base_c = min row, min col of cells",
        "    shape = tuple(sorted((r - base_r, c - base_c) for each cell))",
        "    shapes.add(shape)",
        "return len(shapes)",
        "dfs(r, c, cells):",
        "    if outside grid or grid[r][c] != 1 or (r, c) in seen: return",
        "    seen.add((r, c))",
        "    cells.append((r, c))",
        "    for each neighbour: dfs(neighbour, cells)",
      ],
      code: `def num_distinct_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen, shapes = set(), set()

    def dfs(r, c, cells):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != 1 or (r, c) in seen:
            return
        seen.add((r, c))
        cells.append((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(r + dr, c + dc, cells)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and (r, c) not in seen:
                cells = []
                dfs(r, c, cells)
                base_r, base_c = min(i for i, _ in cells), min(j for _, j in cells)
                shape = tuple(sorted((i - base_r, j - base_c) for i, j in cells))
                shapes.add(shape)
    return len(shapes)`,
      steps: [
        {
          title: "Scan finds (0,0): start an island",
          body:
            "Unlike the path approach, the grid is not mutated - a separate `seen` set tracks visited cells, and each island is stored as its list of coordinates.\n\n(0,0) is `1` and unseen, so a new collection begins.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "1 = land, 0 = water",
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{}" },
                { name: "shapes", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "dfs marks and collects (0,0)",
          body:
            "The guard passes, so (0,0) is added to `seen` and appended to `cells`. That pair is the whole job of a dfs call.",
          pseudoLine: 12,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "(0,0)", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{ (0,0) }" },
                { name: "cells", value: "[ (0,0) ]" },
              ],
            },
          ],
        },
        {
          title: "Down (1,0) is land → recurse",
          body:
            "The neighbour loop tries down first. (1,0) is in bounds, `1`, and unseen, so `dfs(1,0,cells)` is called. The parent frame pauses until it returns.",
          pseudoLine: 13,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(1,0)", state: "active" },
                { name: "dfs", args: "(0,0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "neighbour", value: "(1,0) = 1" }] },
          ],
        },
        {
          title: "(1,0) collected",
          body:
            "The child marks (1,0) and appends it. `cells` now holds two coordinates.",
          pseudoLine: 12,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(1,0)", state: "active" },
                { name: "dfs", args: "(0,0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "cells", value: "[ (0,0), (1,0) ]" }] },
          ],
        },
        {
          title: "Right (1,1) → collected",
          body:
            "From (1,0): down (2,0) is water, up (0,0) is seen, right (1,1) is land → recurse and collect.",
          pseudoLine: 12,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(1,1)", state: "active" },
                { name: "dfs", args: "(1,0)", state: "waiting" },
                { name: "dfs", args: "(0,0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "cells", value: "[ (0,0), (1,0), (1,1) ]" }] },
          ],
        },
        {
          title: "Up (0,1) → collected, dead end",
          body:
            "From (1,1): down (2,1) is water, up (0,1) is land → collect it. Its own neighbours are all water, seen or outside, so all frames unwind.\n\nIsland 1 is complete with four cells.",
          pseudoLine: 12,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "0,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "(0,1)", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "cells", value: "[ (0,0), (1,0), (1,1), (0,1) ]", state: "found" }] },
          ],
        },
        {
          title: "Find the base: min row = 0, min col = 0",
          body:
            "To compare shapes across the grid, move each island to the origin: subtract its smallest row and smallest column from every cell.\n\nThis island already touches row 0 and column 0, so the base is (0,0).",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "cells",
              values: ["(0,0)", "(1,0)", "(1,1)", "(0,1)"],
            },
            {
              kind: "vars",
              items: [
                { name: "base_r", value: "0", state: "new" },
                { name: "base_c", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Subtract the base → shape",
          body:
            "Each cell becomes `(r - base_r, c - base_c)`, then the offsets are sorted so that the order in which DFS found them stops mattering.\n\nThe result is a canonical tuple: `((0,0), (0,1), (1,0), (1,1))`.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "shape (sorted offsets)",
              values: ["(0,0)", "(0,1)", "(1,0)", "(1,1)"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "shape", value: "((0,0),(0,1),(1,0),(1,1))" }],
            },
          ],
        },
        {
          title: "Add the shape to the set",
          body:
            "The tuple is hashable, so `shapes` can store it directly. One entry now exists.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "shapes",
              entries: [
                { key: "(0,0),(0,1),(1,0),(1,1)", value: "1 island", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second island: (2,3) collects 4 cells",
          body:
            "The scan resumes and reaches (2,3), the top-left of the second block. Its DFS collects `(2,3), (3,3), (3,4), (2,4)` - again four cells.",
          pseudoLine: 12,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
            },
            {
              kind: "vars",
              items: [{ name: "cells", value: "[ (2,3), (3,3), (3,4), (2,4) ]" }],
            },
          ],
        },
        {
          title: "Base (2,3) → identical offsets",
          body:
            "Subtracting the new base `(2,3)` gives `(0,0), (1,0), (1,1), (0,1)` - after sorting, exactly the tuple already in the set.\n\nTranslation is invisible to this encoding, which is precisely the definition of the same shape.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "shape of island 2",
              values: ["(0,0)", "(0,1)", "(1,0)", "(1,1)"],
            },
            {
              kind: "vars",
              items: [
                { name: "base_r", value: "2", state: "new" },
                { name: "base_c", value: "3", state: "new" },
                { name: "same tuple?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Duplicate → return 1",
          body:
            "Adding the same tuple changes nothing: `len(shapes)` is still 1. Two islands were found, but only one distinct shape.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "shapes",
              entries: [
                { key: "(0,0),(0,1),(1,0),(1,1)", value: "island 1 + island 2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "normalized-bfs",
      name: "Normalized shape (BFS)",
      tagline: "Same canonical shape, but flood each island with a queue - no recursion limit.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "seen, shapes = set(), set()",
        "for each cell (r, c) with grid[r][c] == 1 and (r, c) not in seen:",
        "    q = deque([(r, c)]); seen.add((r, c)); cells = []",
        "    while q:",
        "        i, j = q.popleft()",
        "        cells.append((i, j))",
        "        for each neighbour (ni, nj):",
        "            if inside grid and grid[ni][nj] == 1 and (ni, nj) not in seen:",
        "                seen.add((ni, nj)); q.append((ni, nj))",
        "    base_r, base_c = min row, min col of cells",
        "    shapes.add(tuple(sorted((i - base_r, j - base_c) for i, j in cells)))",
        "return len(shapes)",
      ],
      code: `from collections import deque

def num_distinct_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen, shapes = set(), set()
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1 or (r, c) in seen:
                continue
            seen.add((r, c))
            q = deque([(r, c)])
            cells = []
            while q:
                i, j = q.popleft()
                cells.append((i, j))
                for ni, nj in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                    if 0 <= ni < rows and 0 <= nj < cols and grid[ni][nj] == 1 and (ni, nj) not in seen:
                        seen.add((ni, nj))
                        q.append((ni, nj))
            base_r, base_c = min(i for i, _ in cells), min(j for _, j in cells)
            shapes.add(tuple(sorted((i - base_r, j - base_c) for i, j in cells)))
    return len(shapes)`,
      steps: [
        {
          title: "Seed the queue at (0,0)",
          body:
            "BFS flood-fills the island level by level. The starting cell is marked seen immediately and put in the queue.\n\nMarking on **enqueue** - not on pop - is what keeps a cell from entering the queue twice.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited" },
            },
            { kind: "array", label: "queue", values: ["(0,0)"], caption: "front on the left · popleft() takes index 0" },
            { kind: "vars", items: [{ name: "cells", value: "[]" }] },
          ],
        },
        {
          title: "Pop (0,0) → cells",
          body:
            "`popleft()` removes the front, so the queue empties. (0,0) is appended to `cells`, and its neighbours are inspected next.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited" },
            },
            { kind: "array", label: "queue", values: [] },
            {
              kind: "vars",
              items: [
                { name: "i, j", value: "0, 0" },
                { name: "cells", value: "[ (0,0) ]" },
              ],
            },
          ],
        },
        {
          title: "Enqueue land neighbours (1,0) and (0,1)",
          body:
            "Down (1,0) and right (0,1) are `1` and unseen → mark and append. Up and left are outside the grid.\n\nQueue: `[(1,0), (0,1)]`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "compare", "0,1": "compare" },
            },
            { kind: "array", label: "queue", values: ["(1,0)", "(0,1)"] },
          ],
        },
        {
          title: "Pop (1,0) → enqueue (1,1)",
          body:
            "Down (2,0) is water, up (0,0) is seen, right (1,1) is land → enqueue it. `cells` grows to two.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "compare", "1,1": "compare" },
            },
            { kind: "array", label: "queue", values: ["(0,1)", "(1,1)"] },
            { kind: "vars", items: [{ name: "cells", value: "[ (0,0), (1,0) ]" }] },
          ],
        },
        {
          title: "Pop (0,1): (1,1) already queued",
          body:
            "From (0,1), down (1,1) is land - but it is already in `seen` because it was marked when (1,0) enqueued it. The `if` fails and nothing is added.\n\nThis is exactly why marking happens on enqueue.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited", "1,1": "compare" },
            },
            { kind: "array", label: "queue", values: ["(1,1)"] },
            { kind: "vars", items: [{ name: "cells", value: "[ (0,0), (1,0), (0,1) ]" }] },
          ],
        },
        {
          title: "Pop (1,1): queue empties → island done",
          body:
            "All of (1,1)'s neighbours are seen, water or outside. The queue becomes empty, the `while` ends, and `cells` holds four coordinates.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited", "1,1": "visited" },
            },
            { kind: "array", label: "queue", values: [], caption: "empty → while ends" },
            { kind: "vars", items: [{ name: "cells", value: "[ (0,0), (1,0), (0,1), (1,1) ]", state: "found" }] },
          ],
        },
        {
          title: "Normalize: base = (0,0)",
          body:
            "Exactly as in the DFS version: the minimum row and column are subtracted from every cell, producing offsets that do not depend on where the island sits.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "cells",
              values: ["(0,0)", "(1,0)", "(0,1)", "(1,1)"],
            },
            {
              kind: "vars",
              items: [
                { name: "base_r", value: "0", state: "new" },
                { name: "base_c", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sorted tuple added to shapes",
          body:
            "Sorting removes the queue order, so the key is identical no matter how the flood visited the cells.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "shapes",
              entries: [
                { key: "(0,0),(0,1),(1,0),(1,1)", value: "1 island", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second island seeds at (2,3)",
          body:
            "The scan skips everything seen and starts a new BFS at (2,3).",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,3": "visited",
              },
            },
            { kind: "array", label: "queue", values: ["(2,3)"] },
            { kind: "vars", items: [{ name: "cells", value: "[]" }] },
          ],
        },
        {
          title: "Queue drains: 4 cells collected",
          body:
            "The BFS reaches (3,3), (3,4) and (2,4) and stops - the rest is water. Four cells again.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
            },
            { kind: "array", label: "queue", values: [] },
            { kind: "vars", items: [{ name: "cells", value: "[ (2,3), (3,3), (2,4), (3,4) ]" }] },
          ],
        },
        {
          title: "Base (2,3) → same shape",
          body:
            "Subtracting (2,3) and sorting yields `((0,0),(0,1),(1,0),(1,1))` - the tuple already in the set. The duplicate is ignored.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "shape of island 2",
              values: ["(0,0)", "(0,1)", "(1,0)", "(1,1)"],
            },
            {
              kind: "vars",
              items: [
                { name: "base_r", value: "2", state: "new" },
                { name: "base_c", value: "3", state: "new" },
                { name: "same tuple?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return len(shapes) = 1",
          body:
            "One entry, one distinct island. The queue version visits every cell once and never risks a recursion limit - the same O(m·n) bound as DFS.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "shapes",
              entries: [
                { key: "(0,0),(0,1),(1,0),(1,1)", value: "island 1 + island 2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
