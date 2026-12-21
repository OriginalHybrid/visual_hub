import type { Lesson } from "../../lib/types";

const GRID = [
  ["1", "1", "0", "0", "0"],
  ["1", "1", "0", "0", "0"],
  ["0", "0", "1", "0", "0"],
  ["0", "0", "0", "1", "1"],
];

export const numberOfIslands: Lesson = {
  question: 200,
  statement:
    "Given an `m × n` grid of `'1'`s (land) and `'0'`s (water), count the islands. An island is a maximal group of land cells connected 4-directionally (up, down, left, right); the area outside the grid counts as water.",
  example: {
    input:
      "grid = [['1','1','0','0','0'], ['1','1','0','0','0'], ['0','0','1','0','0'], ['0','0','0','1','1']]",
    output: "3",
    explanation:
      "Three islands: the 2×2 block at the top-left, the lone 1 at (2,2), and the pair (3,3)-(3,4).",
  },
  tags: ["Array", "Matrix", "Depth-First Search", "Breadth-First Search", "Union Find"],
  approaches: [
    {
      id: "dfs-flood-fill",
      name: "DFS flood fill",
      tagline: "Scan for land, then sink the whole island with recursion.",
      time: "O(m·n)",
      space: "O(m·n) worst case for the call stack",
      pseudocode: [
        "count = 0",
        "for r in rows, for c in cols:",
        "    if grid[r][c] == '1':",
        "        count += 1",
        "        sink(r, c)",
        "sink(r, c):",
        "    if outside grid or grid[r][c] != '1': return",
        "    grid[r][c] = '0'",
        "    for each of 4 directions: sink(r + dr, c + dc)",
        "return count",
      ],
      code: `def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    def sink(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":
            return
        grid[r][c] = "0"
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            sink(r + dr, c + dc)
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)
    return count`,
      steps: [
        {
          title: "Scan reaches (0,0): land",
          body:
            "The scan visits cells in reading order. At (0,0) the value is `'1'`, so the `if` is true - this cell is about to become a new island.\n\nThe check comes first; nothing has been counted yet.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "rows never change; the shading says what happened to each cell",
            },
            {
              kind: "vars",
              items: [
                { name: "grid[0][0]", value: "'1'" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "New island → count = 1",
          body:
            "Every cell of an island already counted was sunk to `'0'`, so a `'1'` found by the scan always starts a brand-new island. `count` goes from 0 to 1.\n\nNow `sink(0,0)` takes over and erases the rest of this island.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "sink(0,0): guard passes → mark",
          body:
            "Inside `sink`, the guard checks bounds and the cell value: (0,0) is inside and still `'1'`, so we do not return early. Overwrite it with `'0'` - from now on this cell is water.\n\nThat mark is what stops the scan from counting the same island twice.",
          pseudoLine: 8,
          codeLine: 6,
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
              frames: [{ name: "sink", args: "r=0 · c=0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "0" },
                { name: "guard", value: "pass", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Neighbour (1,0) is land → recurse",
          body:
            "The direction loop tries down first: (1,0). It is in bounds and `'1'`, so the recursive call `sink(1,0)` is made - the neighbour is checked before anything is filled.\n\nThe parent frame stays alive, waiting for the child to finish.",
          pseudoLine: 9,
          codeLine: 8,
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
                { name: "sink", args: "r=1 · c=0", state: "active" },
                { name: "sink", args: "r=0 · c=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "neighbour", value: "(1,0)" },
                { name: "grid[1][0]", value: "'1'" },
                { name: "decision", value: "recurse", state: "active" },
              ],
            },
          ],
        },
        {
          title: "sink(1,0) marks (1,0)",
          body:
            "The new frame passes its own guard and sinks (1,0). The stack now holds two frames: the child on top, the parent waiting below.\n\nWhen the child finishes, the parent resumes exactly where it paused.",
          pseudoLine: 8,
          codeLine: 6,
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
                { name: "sink", args: "r=1 · c=0", state: "active" },
                { name: "sink", args: "r=0 · c=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(1,1) is land → recurse deeper",
          body:
            "From (1,0) the loop tries down (2,0) - water, skipped - then up (0,0) - just sunk - then right (1,1): `'1'` → call.\n\nThe stack grows to three frames.",
          pseudoLine: 9,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sink", args: "r=1 · c=1", state: "active" },
                { name: "sink", args: "r=1 · c=0", state: "waiting" },
                { name: "sink", args: "r=0 · c=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "sink(1,1) marks (1,1)",
          body:
            "Guard passes again, and (1,1) becomes water. Three cells of the 2×2 block are sunk now; only (0,1) is left.\n\nFrom here the loop checks down (2,1) - water - then up (0,1).",
          pseudoLine: 8,
          codeLine: 6,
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
                { name: "sink", args: "r=1 · c=1", state: "active" },
                { name: "sink", args: "r=1 · c=0", state: "waiting" },
                { name: "sink", args: "r=0 · c=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0,1) is land → fourth frame",
          body:
            "Down (2,1) is water, but up (0,1) is `'1'`, so `sink(0,1)` is called. The stack is now four frames deep - the whole 2×2 island sits on it.",
          pseudoLine: 9,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "0,1": "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sink", args: "r=0 · c=1", state: "active" },
                { name: "sink", args: "r=1 · c=1", state: "waiting" },
                { name: "sink", args: "r=1 · c=0", state: "waiting" },
                { name: "sink", args: "r=0 · c=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "sink(0,1): no land left → return",
          body:
            "(0,1) was marked on entry. Its neighbours are (1,1) - just sunk - out of bounds above, (0,2) - water - and (0,0) - sunk. The guard fails on all four, so this frame returns and the stack unwinds one by one.\n\nIsland 1 is complete: four cells, one count.",
          pseudoLine: 7,
          codeLine: 5,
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
                { name: "sink", args: "r=0 · c=1", state: "returning" },
                { name: "sink", args: "r=1 · c=1", state: "waiting" },
                { name: "sink", args: "r=1 · c=0", state: "waiting" },
                { name: "sink", args: "r=0 · c=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Two more islands → count = 3",
          body:
            "The scan continues. (2,2) is `'1'`: count becomes 2 and its fill finds only water. Then (3,3) is `'1'`: count becomes 3, and its fill reaches (3,4) to the right, sinking both.\n\nEvery `'1'` is now `'0'`, so the scan finds nothing else.",
          pseudoLine: 4,
          codeLine: 13,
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
                "2,2": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return count = 3",
          body: "Both loops end and `count` is returned: 3 islands.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid (final)",
              rows: GRID,
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,2": "found", "3,3": "found", "3,4": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "islands found" },
          ],
        },
      ],
    },
    {
      id: "bfs-flood-fill",
      name: "BFS flood fill",
      tagline: "Sink an island level by level with a queue instead of recursion.",
      time: "O(m·n)",
      space: "O(min(m, n)) for the queue",
      pseudocode: [
        "count = 0",
        "for each cell (r, c):",
        "    if grid[r][c] != '1': skip",
        "    count += 1",
        "    mark (r, c) sunk; q = [(r, c)]",
        "    while q:",
        "        (i, j) = q.popleft()",
        "        for each neighbour (ni, nj):",
        "            if inside grid and grid[ni][nj] == '1':",
        "                mark (ni, nj) sunk; q.append((ni, nj))",
        "return count",
      ],
      code: `from collections import deque
def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1":
                continue
            count += 1
            grid[r][c] = "0"
            q = deque([(r, c)])
            while q:
                i, j = q.popleft()
                for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    ni, nj = i + di, j + dj
                    if 0 <= ni < rows and 0 <= nj < cols and grid[ni][nj] == "1":
                        grid[ni][nj] = "0"
                        q.append((ni, nj))
    return count`,
      steps: [
        {
          title: "First land at (0,0)",
          body:
            "Same row-major scan, but the fill uses a **queue** instead of recursion. At (0,0) the value is `'1'`, so the `continue` is not taken.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" } },
            {
              kind: "vars",
              items: [
                { name: "grid[0][0]", value: "'1'" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "count = 1",
          body:
            "One more island found. Nothing is sunk yet - the queue does that next.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Mark (0,0) and seed the queue",
          body:
            "Mark the cell as water right away and push it: `q = [(0,0)]`. Marking on **enqueue** (not on pop) is what keeps a cell from ever being queued twice.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "visited" } },
            {
              kind: "array",
              label: "queue",
              values: ["(0,0)"],
              caption: "front on the left · popleft() takes index 0",
            },
          ],
        },
        {
          title: "Pop the front: (0,0)",
          body:
            "`popleft()` removes the oldest entry, so the queue is empty again. Now its four neighbours are inspected in the order down, up, right, left.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "visited" } },
            { kind: "array", label: "queue", values: [], caption: "empty after the pop" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Down neighbour (1,0) is land",
          body:
            "(1,0) is in bounds and `'1'`, so it is marked and appended. This check is the `if` - only qualifying neighbours enter the queue.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited" },
            },
            { kind: "array", label: "queue", values: ["(1,0)"] },
          ],
        },
        {
          title: "Right neighbour (0,1) is land",
          body:
            "Up (-1,0) and left (0,-1) are outside the grid; (0,1) is `'1'` → append it too. The queue now holds both neighbours of (0,0).",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited" },
            },
            { kind: "array", label: "queue", values: ["(1,0)", "(0,1)"] },
          ],
        },
        {
          title: "Pop (1,0) → enqueue (1,1)",
          body:
            "The next front is (1,0). Down (2,0) is water, up (0,0) is sunk, right (1,1) is `'1'` → mark and append.\n\nThe queue is now `[(0,1), (1,1)]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited", "1,1": "visited" },
            },
            { kind: "array", label: "queue", values: ["(0,1)", "(1,1)"] },
          ],
        },
        {
          title: "Queue drains: island 1 done",
          body:
            "Popping (0,1) and then (1,1) finds no new land - all their neighbours are water or already sunk. The queue empties and the `while` ends.\n\nFour cells sunk, with exactly four enqueues.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited", "1,1": "visited" },
            },
            { kind: "array", label: "queue", values: [], caption: "empty → while ends" },
          ],
        },
        {
          title: "(2,2) → count = 2",
          body:
            "The scan resumes and (2,2) is `'1'`: count becomes 2, it is queued, and the fill finds only water around it, so the queue empties at once.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited", "1,1": "visited", "2,2": "visited" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "(3,3) → count = 3",
          body:
            "Finally (3,3) is `'1'`: count = 3. Popping it inspects the right neighbour (3,4), which is also land - marked and appended - and the last fill drains too.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "0,1": "visited",
                "1,1": "visited",
                "2,2": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return count = 3",
          body: "All cells scanned, queue empty, answer 3.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid (final)",
              rows: GRID,
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,2": "found", "3,3": "found", "3,4": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m·n) time · O(min(m, n)) queue" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Count land cells, then merge neighbours - each merge removes one island.",
      time: "O(m·n·α(m·n)) ≈ O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "parent = identity; count = number of '1' cells",
        "for each land cell (r, c):",
        "    for neighbour (nr, nc) in ((r+1, c), (r, c+1)) that is land:",
        "        a, b = find(r*cols + c), find(nr*cols + nc)",
        "        if a != b:",
        "            parent[a] = b",
        "            count -= 1",
        "return count",
      ],
      code: `def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    parent = list(range(rows * cols))
    count = sum(row.count("1") for row in grid)
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1":
                continue
            for nr, nc in ((r + 1, c), (r, c + 1)):
                if nr < rows and nc < cols and grid[nr][nc] == "1":
                    a, b = find(r * cols + c), find(nr * cols + nc)
                    if a != b:
                        parent[a] = b
                        count -= 1
    return count`,
      steps: [
        {
          title: "Every land cell starts alone",
          body:
            "Give each cell an id `r * cols + c` and its own parent. `count` starts at the number of `'1'` cells - 7 here - because each is its own island.\n\nMerging two different islands will decrement it, so we never have to search the grid twice.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,2": "found",
                "3,3": "found",
                "3,4": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "7", state: "active" },
                { name: "parent[i]", value: "i", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(0,0) and (1,0): roots 0 and 5",
          body:
            "Walk the grid and only look right and down, so each edge is examined once. Both (0,0) and (1,0) are land, so ask `find` for their roots: `find(0) = 0`, `find(5) = 5`.\n\nCompute the roots first - the merge depends on them.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "compare", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "a = find(0)", value: "0" },
                { name: "b = find(5)", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Different roots → merge: count 6",
          body:
            "`0 != 5`, so the cells were in different islands: point `parent[0]` at 5 and drop `count` to 6.\n\nOne merge, one island fewer.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "parent[0]", value: "5", state: "new" },
                { name: "count", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(0,0)-(0,1): merge → count 5",
          body:
            "Right neighbour (0,1). `find(0)` now walks `0 → 5`, while `find(1) = 1` - different again, so merge and decrement: count 5.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "a = find(0)", value: "5" },
                { name: "b = find(1)", value: "1" },
                { name: "count", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(0,1)-(1,1): merge → count 4",
          body:
            "Pair (0,1) with (1,1) below it: roots 1 and 6 differ → merge, count 4. The whole 2×2 block is now one island.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited", "1,1": "visited" },
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "active" }] },
          ],
        },
        {
          title: "(1,0)-(1,1): same root → no merge",
          body:
            "Now the interesting pair: `find(5)` walks `5 → 1 → 6`, and `find(6) = 6`. Same root - these cells are already connected - so nothing changes.\n\nWithout the `a != b` check the count would drop wrongly.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "compare", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "a = find(5)", value: "6" },
                { name: "b = find(6)", value: "6" },
                { name: "count", value: "4 stays", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(3,3)-(3,4): merge → count 3",
          body:
            "The last land pair: roots 18 and 19 → merge, count 3. No other land cells touch, so the remaining components are exactly the islands.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "0,1": "visited",
                "1,1": "visited",
                "2,2": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "Seven land cells minus four successful merges = 3 islands.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid (final)",
              rows: GRID,
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,2": "found", "3,3": "found", "3,4": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m·n·α) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
