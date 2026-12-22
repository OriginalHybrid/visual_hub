import type { Lesson } from "../../lib/types";

const GRID = [
  [0, 0, 0, 0],
  [1, 0, 1, 0],
  [0, 1, 1, 0],
  [0, 0, 0, 0],
];

export const numberOfEnclaves: Lesson = {
  question: 1020,
  statement:
    "Given an `m x n` binary matrix `grid` where `0` is sea and `1` is land, a move walks from a land cell to a 4-directionally adjacent land cell, or off the grid from a border cell. Return the number of land cells from which you cannot walk off the boundary in any number of moves.",
  example: {
    input: "grid = [[0,0,0,0],[1,0,1,0],[0,1,1,0],[0,0,0,0]]",
    output: "3",
    explanation:
      "The land at (1,0) touches the left border and escapes. (1,2), (2,1) and (2,2) form an island that never reaches the border, so 3 cells are enclaves.",
  },
  tags: ["Matrix", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "per-cell-search",
      name: "Search from every land cell",
      tagline: "For each land cell, explore its whole island and check whether any cell touches the border.",
      time: "O((mn)²)",
      space: "O(mn)",
      pseudocode: [
        "escapes(i, j, seen):",
        "    if (i, j) is outside the grid or sea: return False",
        "    if (i, j) is on the border: return True",
        "    seen.add((i, j))",
        "    for each direction:",
        "        if neighbour unseen and escapes(neighbour): return True",
        "    return False",
        "",
        "total = 0",
        "for each cell (i, j):",
        "    if grid[i][j] == 1 and not escapes(i, j, set()):",
        "        total += 1",
        "return total",
      ],
      code: `def num_enclaves(grid):
    m, n = len(grid), len(grid[0])

    def escapes(i, j, seen):
        if not (0 <= i < m and 0 <= j < n) or grid[i][j] == 0:
            return False
        if i in (0, m-1) or j in (0, n-1):
            return True
        seen.add((i, j))
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            if (i+dr, j+dc) not in seen and escapes(i+dr, j+dc, seen):
                return True
        return False

    total = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1 and not escapes(i, j, set()):
                total += 1
    return total`,
      steps: [
        {
          title: "Test every land cell",
          body:
            "An enclave cell is a land cell whose island never touches the border - that is the definition, so the brute force tests exactly that for each of the four land cells: (1,0), (1,2), (2,1), (2,2).\n\n`m = 4`, `n = 4`, and `total` starts at 0.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "active", "1,2": "compare", "2,1": "compare", "2,2": "compare" },
              caption: "0 = sea · 1 = land - four land cells to test",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "n", value: "4" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(1,0) sits on the border",
          body:
            "The scan reaches the first land cell, (1,0). Before exploring anything, `escapes` checks the cell itself: `i = 1` is not `0` or `m-1 = 3`, but `j = 0` is the left edge.\n\nA border cell can step straight off the grid, so this first check already decides the case.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(1,0)" },
                { name: "i in (0, m-1)", value: "no" },
                { name: "j in (0, n-1)", value: "yes (j = 0)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Escapes → not counted",
          body:
            "`escapes` returns True, so `not escapes(i, j, set())` is False and the `total += 1` line is skipped. (1,0) is border-connected, not an enclave.\n\nThe scan moves on to the next land cell.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out" },
              caption: "(1,0) escaped - excluded",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "(1,2) starts a real search",
          body:
            "Next land cell: (1,2). Row 1 and column 2 are both interior, so the border check fails and the search begins: mark (1,2) seen, then try its neighbours.\n\n(0,2), (1,1) and (1,3) are sea - only (2,2) is land, so it becomes the first recursive call.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "1,2": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "escapes(1,2)", args: "i=1, j=2", state: "active" }],
            },
          ],
        },
        {
          title: "Descend into (2,2)",
          body:
            "Inside `escapes(2,2)`: not on the border either. Its neighbours are (3,2) sea, (1,2) already seen, (2,3) sea and (2,1) land.\n\nSo the call stack grows by one more frame, this time for (2,1).",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "1,2": "visited", "2,2": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "escapes(2,2)", args: "i=2, j=2", state: "active" },
                { name: "escapes(1,2)", args: "i=1, j=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Descend into (2,1)",
          body:
            "`escapes(2,1)` is called: (3,1) sea, (1,1) sea, (2,2) already seen, (2,0) sea. Every direction is exhausted without finding a border cell.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "1,2": "visited", "2,2": "visited", "2,1": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "escapes(2,1)", args: "i=2, j=1", state: "active" },
                { name: "escapes(2,2)", args: "i=2, j=2", state: "waiting" },
                { name: "escapes(1,2)", args: "i=1, j=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "No way out → return False",
          body:
            "The loop in (2,1) finishes, so it returns False. (2,2) has no other unseen neighbours and returns False too, and then (1,2) does the same - nothing in this island touches the border.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "1,2": "compare", "2,2": "compare", "2,1": "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "escapes(2,1)", args: "→ False", state: "returning" },
                { name: "escapes(2,2)", args: "i=2, j=2", state: "waiting" },
                { name: "escapes(1,2)", args: "i=1, j=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Count it: total = 1",
          body:
            "Back in the main loop, `not escapes(...)` is now True, so `total += 1`. (1,2) is an enclave - and so are its two island neighbours, but the brute force has not tested them yet.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "1,2": "found", "2,2": "visited", "2,1": "visited" },
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "The island is searched twice more",
          body:
            "The scan continues at (2,1): the same three cells are explored again from scratch, and again at (2,2). Each search costs the full island size, so `total` climbs 1 → 2 → 3.\n\nThat repetition is exactly why this approach is O((mn)²) in the worst case.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "1,2": "found", "2,2": "found", "2,1": "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every land cell has been tested and 3 of them have no escape route to the border. The answer is 3.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "1,2": "found", "2,2": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "enclave cells" },
          ],
        },
      ],
    },
    {
      id: "border-flood-fill",
      name: "Border flood fill (DFS)",
      tagline: "Sink every land cell connected to the border; whatever land survives is enclosed.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "sink(i, j):",
        "    if (i, j) inside grid and grid[i][j] == 1:",
        "        grid[i][j] = 0",
        "        sink each of the 4 neighbours",
        "",
        "for every border cell (i, j):",
        "    sink(i, j)",
        "return sum of all remaining cells",
      ],
      code: `def num_enclaves(grid):
    m, n = len(grid), len(grid[0])

    def sink(i, j):
        if 0 <= i < m and 0 <= j < n and grid[i][j] == 1:
            grid[i][j] = 0
            for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                sink(i+dr, j+dc)

    for i in range(m):
        sink(i, 0)
        sink(i, n-1)
    for j in range(1, n-1):
        sink(0, j)
        sink(m-1, j)
    return sum(sum(row) for row in grid)`,
      steps: [
        {
          title: "Start from the border, not the cells",
          body:
            "Flip the question: any land reachable from the border can escape, so sink it (turn it into sea). Whatever land survives the flood fill is enclosed.\n\nThe border ring of a 4 × 4 grid has `16 − 4 = 12` cells - the middle `2 × 2` block is the only part not on the edge, and every border cell is a starting point.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,0": "compare", "0,1": "compare", "0,2": "compare", "0,3": "compare",
                "1,0": "compare", "2,0": "compare", "3,0": "compare", "3,1": "compare",
                "3,2": "compare", "3,3": "compare", "1,3": "compare", "2,3": "compare",
              },
              caption: "the border ring = every possible escape route",
            },
            {
              kind: "calc",
              label: "border cells = m·n − (m−2)(n−2)",
              left: "16",
              op: "−",
              right: "4",
              result: "12",
            },
          ],
        },
        {
          title: "Left column: one land cell",
          body:
            "Walk the left edge top to bottom and read each value: (0,0) = 0, (1,0) = 1, (2,0) = 0, (3,0) = 0.\n\nOnly (1,0) needs flooding - it is the one highlighted cell.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "muted", "1,0": "active", "2,0": "muted", "3,0": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "(0,0)", value: "0" },
                { name: "(1,0)", value: "1", state: "found" },
                { name: "(2,0)", value: "0" },
                { name: "(3,0)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "sink(1,0): land becomes sea",
          body:
            "Inside the flood fill: grid[1][0] is 1, so it is set to 0. Then each neighbour is tried - (0,0), (2,0) and (1,1) are all sea (and (1,-1) is outside the grid), so the recursion stops immediately.\n\nOne sunken cell, nothing else reached.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "0,0": "compare", "2,0": "compare", "1,1": "compare" },
              caption: "(1,0) is now 0 - the flood has nowhere to spread",
            },
            { kind: "vars", items: [{ name: "sunk", value: "1" }] },
          ],
        },
        {
          title: "The other borders are all sea",
          body:
            "Right column (j = 3), top row (i = 0) and bottom row (i = 3) contain only zeros. Every `sink` call there fails the `grid[i][j] == 1` test and returns without doing anything.\n\nSo the whole flood fill was just the single cell (1,0).",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "1,0": "out",
                "0,0": "muted", "0,1": "muted", "0,2": "muted", "0,3": "muted",
                "1,3": "muted", "2,3": "muted",
                "3,0": "muted", "3,1": "muted", "3,2": "muted", "3,3": "muted",
              },
              caption: "all zero - no land to sink",
            },
          ],
        },
        {
          title: "Count the surviving land",
          body:
            "No interior land was reachable from the border, so every remaining 1 is an enclave. Row sums are 0, 1, 2, 0 - rows 1 and 2 contribute `1 + 2 = 3`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,2": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "0" },
                { name: "row 1", value: "1" },
                { name: "row 2", value: "2" },
                { name: "row 3", value: "0" },
              ],
            },
            { kind: "calc", label: "land left", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Return 3",
          body:
            "The modified grid sums to 3 - the answer. Every cell is visited a constant number of times, so the flood fill is O(mn).",
          pseudoLine: 8,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Mutating the input",
            text: "Many judges let you modify the grid. If yours must not, sink into a copy or keep a visited set instead.",
          },
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(mn) time · O(mn) space" }],
        },
      ],
    },
    {
      id: "border-bfs",
      name: "Border BFS (queue)",
      tagline: "Same border flood fill with an explicit queue - no recursion, so a huge grid cannot overflow the stack.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "q = empty queue",
        "for every border cell (i, j):",
        "    if it is land: mark sea and push (i, j)",
        "while q is not empty:",
        "    (r, c) = pop front",
        "    for each neighbour (nr, nc):",
        "        if inside and land:",
        "            mark sea and push",
        "return the remaining land count",
      ],
      code: `from collections import deque

def num_enclaves(grid):
    m, n = len(grid), len(grid[0])
    q = deque()
    for i in range(m):
        for j in range(n):
            if (i in (0, m-1) or j in (0, n-1)) and grid[i][j] == 1:
                grid[i][j] = 0
                q.append((i, j))
    while q:
        r, c = q.popleft()
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r+dr, c+dc
            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:
                grid[nr][nc] = 0
                q.append((nr, nc))
    return sum(map(sum, grid))`,
      steps: [
        {
          title: "Seed the queue with border land",
          body:
            "The BFS version keeps the same idea but uses an explicit queue instead of recursion. Scan every border cell; when it is land, mark it sea and enqueue it.\n\nOf the 12 border cells only (1,0) holds a 1, so the queue starts as [(1,0)].",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "active", "0,1": "muted", "0,2": "muted", "1,3": "muted", "2,3": "muted", "3,1": "muted", "3,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[(1,0)]" },
                { name: "sunk", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,0)",
          body:
            "`q.popleft()` returns (1,0) - first in, first out. The queue is empty again, and the popped cell is the only one the next checks look at.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "1,0": "compare" } },
            {
              kind: "vars",
              items: [
                { name: "current", value: "(1,0)" },
                { name: "q", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Check its four neighbours",
          body:
            "(0,0), (2,0) and (1,1) are sea; (1,-1) is outside the grid. None is land, so nothing is enqueued and the flood cannot spread.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "0,0": "compare", "2,0": "compare", "1,1": "compare" },
            },
            { kind: "vars", items: [{ name: "pushed", value: "none", state: "muted" }] },
          ],
        },
        {
          title: "Queue empty → flood finished",
          body:
            "`while q` is False, so the loop ends. Every land cell connected to the border has been sunk - and only (1,0) ever was.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out" },
              caption: "no border-connected land left",
            },
          ],
        },
        {
          title: "Sum the remaining rows",
          body:
            "Row sums: `0 + 1 + 2 + 0`. Rows 1 and 2 contribute `1 + 2 = 3`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "1,0": "out", "1,2": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "0" },
                { name: "row 1", value: "1" },
                { name: "row 2", value: "2" },
                { name: "row 3", value: "0" },
              ],
            },
            { kind: "calc", label: "land left", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Return 3",
          body:
            "The answer is 3. Each cell enters the queue at most once, so the BFS is O(mn) - and unlike the recursive version it cannot hit Python's recursion limit on a large grid.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(mn) time · O(mn) space" }],
        },
      ],
    },
  ],
};
