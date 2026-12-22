import type { CellState, Lesson } from "../../lib/types";

/** Canonical LeetCode example grid: 5 rows, 8 columns. */
const GRID = [
  [1, 1, 1, 1, 1, 1, 1, 0],
  [1, 0, 0, 0, 0, 1, 1, 0],
  [1, 0, 1, 0, 1, 1, 1, 0],
  [1, 0, 0, 0, 0, 1, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0],
];

/** All land cells of the big interior island. */
const POCKET: [number, number][] = [
  [1, 1], [1, 2], [1, 3], [1, 4],
  [2, 1], [2, 3],
  [3, 1], [3, 2], [3, 3], [3, 4],
];

/** Land cells connected to the right edge. */
const EDGE: [number, number][] = [[0, 7], [1, 7], [2, 7], [4, 7]];

/** The example grid with the given cells turned into water (1). */
const water = (cells: [number, number][]): number[][] => {
  const out = GRID.map((row) => [...row]);
  for (const [r, c] of cells) out[r][c] = 1;
  return out;
};

/** A matrix `states` map that paints every given cell with one state. */
const mark = (cells: [number, number][], state: CellState): Record<string, CellState> =>
  Object.fromEntries(cells.map(([r, c]) => [`${r},${c}`, state]));

export const numberOfClosedIslands: Lesson = {
  question: 1254,
  statement:
    "Given an `m × n` binary matrix `grid` where `0` is land and `1` is water, an island is a maximal 4-directionally connected group of land cells. A closed island is completely surrounded by water - it never touches the border of the grid. Return the number of closed islands.",
  example: {
    input:
      "grid = [[1,1,1,1,1,1,1,0],[1,0,0,0,0,1,1,0],[1,0,1,0,1,1,1,0],[1,0,0,0,0,1,0,1],[1,1,1,1,1,1,1,0]]",
    output: "2",
    explanation:
      "The big pocket in rows 1-3 and the single cell (3,6) are surrounded by water → 2 closed islands. The land in column 7 touches the right edge, so it is open.",
  },
  tags: ["Matrix", "Depth-First Search"],
  approaches: [
    {
      id: "flood-each-island",
      name: "Flood each island, keep a flag",
      tagline: "For every unvisited island, flood it with a stack and remember whether any cell sits on the border.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "seen, count = set(), 0",
        "for each cell (i, j):",
        "    if grid[i][j] == 1 or (i, j) in seen: continue",
        "    stack, closed = [(i, j)], True",
        "    while stack:",
        "        r, c = stack.pop()",
        "        closed = closed and (r, c) is interior",
        "        push unseen land neighbours",
        "    count += closed",
        "return count",
      ],
      code: `def closed_island(grid):
    m, n = len(grid), len(grid[0])
    seen = set()
    count = 0
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1 or (i, j) in seen:
                continue
            stack, closed = [(i, j)], True
            seen.add((i, j))
            while stack:
                r, c = stack.pop()
                closed = closed and 0 < r < m-1 and 0 < c < n-1
                for dr, dc in dirs:
                    x, y = r + dr, c + dc
                    if 0 <= x < m and 0 <= y < n and grid[x][y] == 0 and (x, y) not in seen:
                        seen.add((x, y))
                        stack.append((x, y))
            count += closed
    return count`,
      steps: [
        {
          title: "Scan for unvisited land",
          body:
            "`grid` holds `1` for water and `0` for land, with `m = 5` rows and `n = 8` columns. The outer loops visit every cell in row-major order and skip water or land that is already seen.\n\nThe first untouched land is (0,7) in the top-right corner, so a new island flood starts there.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,7": "active" },
              caption: "0 = land · 1 = water",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "stack", value: "[]" }, { name: "closed", value: "–" }] },
          ],
        },
        {
          title: "Open a flood at (0,7)",
          body:
            "`stack` holds the cells of this island still to explore, and `closed` starts True - we assume the island is closed until a border cell proves otherwise.\n\n(0,7) is pushed and added to `seen` right away, so it can never enter the stack twice.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,7": "visited" } },
            { kind: "stack", label: "stack", items: [{ value: "(0,7)", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "seen", entries: [{ key: "(0,7)", value: "island 1", state: "new" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "closed", value: "True" }] },
          ],
        },
        {
          title: "Pop (0,7): row 0 is the border",
          body:
            "The popped cell is checked first: is its row `0` or `m-1 = 4`, or its column `0` or `n-1 = 7`? Row 0 is the top edge, so `0 < r` is False.\n\nThe expression `closed and ...` becomes False - this island can never be closed.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,7": "compare" } },
            {
              kind: "hash",
              label: "border test (0,7)",
              entries: [
                { key: "row 0 in {0, 4}", value: "yes → not interior", state: "found" },
                { key: "col 7 in {0, 7}", value: "yes, also the edge" },
                { key: "closed", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The flood runs down column 7",
          body:
            "Neighbours of (0,7): (1,7) is land and unseen, (-1,7) is outside, (0,8) is outside, (0,6) is water. So (1,7) is pushed, then (2,7), until the stack empties.\n\nThree cells were visited, all in the same edge-connected island.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,7": "visited", "1,7": "visited", "2,7": "visited" },
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0,7)", value: "island 1" },
                { key: "(1,7)", value: "island 1" },
                { key: "(2,7)", value: "island 1" },
              ],
            },
          ],
        },
        {
          title: "Open island → count stays 0",
          body:
            "Back in the outer loop, `count += closed` adds 0: an island touching the edge is not closed no matter how large it is.\n\nThe scan continues to the next unseen land cell.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: mark([[0, 7], [1, 7], [2, 7]], "out") },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Next: (1,1) starts a new flood",
          body:
            "The next unseen land is (1,1). A fresh stack `[(1,1)]` and `closed = True` are created, and the cell is marked seen.\n\nThis time the island sits well inside the grid.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { ...mark([[0, 7], [1, 7], [2, 7]], "out"), "1,1": "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1,1)", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "closed", value: "True (reset)" }] },
          ],
        },
        {
          title: "Pop (1,1): interior, so closed stays True",
          body:
            "Row 1 is not 0 or 4, and column 1 is not 0 or 7: `0 < 1 < 4` and `0 < 1 < 7` are both True.\n\n`closed = True and True` is still True - now the flood explores the whole pocket.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { ...mark([[0, 7], [1, 7], [2, 7]], "out"), "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "border test (1,1)",
              entries: [
                { key: "row 1 in {0, 4}", value: "no" },
                { key: "col 1 in {0, 7}", value: "no" },
                { key: "closed", value: "stays True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The pocket drains → count = 1",
          body:
            "The flood visits all ten cells of the pocket and every one of them is interior, so `closed` is never flipped. After the while loop, `count += True` makes count 1.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { ...mark([[0, 7], [1, 7], [2, 7]], "out"), ...mark(POCKET, "visited") } },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }, { name: "closed", value: "True" }] },
          ],
        },
        {
          title: "(3,6) is fenced → count = 2",
          body:
            "The scan reaches the lone (3,6). Its row 3 and column 6 are interior, and all four neighbours are water, so `closed` remains True and count becomes 2.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { ...mark([[0, 7], [1, 7], [2, 7]], "out"), ...mark(POCKET, "found"), "3,6": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(4,7) touches the bottom edge → still 2",
          body:
            "The final land cell is (4,7) in the bottom row. `0 < r < 4` fails for r = 4, so its island is open and adds nothing.\n\nEvery land cell has now been visited exactly once.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { ...mark(EDGE, "out"), ...mark(POCKET, "found"), "3,6": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body: "The loops are done and count holds the number of closed islands.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { ...mark(EDGE, "out"), ...mark(POCKET, "found"), "3,6": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "two closed islands" },
          ],
        },
      ],
    },
    {
      id: "border-first-dfs",
      name: "Border flood first",
      tagline: "Erase every island reachable from the edge, then each remaining island is closed by construction - just count them.",
      time: "O(m · n)",
      space: "O(m · n) recursion",
      pseudocode: [
        "fill(i, j):",
        "    if out of bounds or grid[i][j] == 1: return False",
        "    grid[i][j] = 1",
        "    for each neighbour: fill(neighbour)",
        "    return True",
        "for every border cell: fill(cell)   # erase open land",
        "count = 0",
        "for every interior cell (i, j):",
        "    count += fill(i, j)",
        "return count",
      ],
      code: `def closed_island(grid):
    m, n = len(grid), len(grid[0])

    def fill(i, j):
        if not (0 <= i < m and 0 <= j < n and grid[i][j] == 0):
            return False
        grid[i][j] = 1
        for x, y in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
            fill(x, y)
        return True

    for j in range(n):
        fill(0, j), fill(m-1, j)
    for i in range(1, m):
        fill(i, 0), fill(i, n-1)

    count = 0
    for i in range(1, m-1):
        for j in range(1, n-1):
            count += fill(i, j)
    return count`,
      steps: [
        {
          title: "Flood from the border inward",
          body:
            "Instead of judging islands one by one, start from the outside: any land reachable from a border cell is open by definition. Turn all of it into water.\n\nWhatever land remains afterwards cannot reach the border, so every remaining island is closed - and can simply be counted.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, caption: "border = row 0, row 4, column 0, column 7" },
            { kind: "vars", items: [{ name: "m", value: "5" }, { name: "n", value: "8" }] },
          ],
        },
        {
          title: "Top row: (0,7) starts a flood",
          body:
            "The loop calls `fill(0, j)` for every column of row 0. Almost every cell is water and returns False immediately - only (0,7) is land.\n\n`fill` marks it as water and then recurses into its neighbours.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: water([[0, 7]]), states: { "0,7": "out" } },
            { kind: "frames", label: "call stack", frames: [{ name: "fill(0,7)", args: "i=0, j=7", state: "active" }] },
          ],
        },
        {
          title: "The flood runs down column 7",
          body:
            "From (0,7) the recursion reaches (1,7) and (2,7) - both land - painting them water too. (3,7) is water, so that branch stops.\n\nThese cells are all connected to the edge, so they are erased before any island is counted.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: water([[0, 7], [1, 7], [2, 7]]), states: mark([[0, 7], [1, 7], [2, 7]], "out") },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fill(2,7)", args: "i=2, j=7", state: "active" },
                { name: "fill(1,7)", args: "i=1, j=7", state: "waiting" },
                { name: "fill(0,7)", args: "i=0, j=7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Bottom row and the side columns",
          body:
            "`fill(4, j)` erases (4,7), the other edge-connected cell; the left column is water already. The right-column loop over rows 1..4 finds nothing new - (3,7) is water.\n\nEverything that can escape has now been erased: four cells became water.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: water(EDGE), states: mark(EDGE, "out") },
            { kind: "vars", items: [{ name: "erased", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Interior: (1,1) is still land",
          body:
            "Now scan only the interior - rows 1..3, columns 1..6. The first land is (1,1), so `fill(1,1)` is called.\n\n`fill` returns True exactly when it actually flooded something, which is precisely the \"this island was closed\" signal.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid", rows: water(EDGE), states: { ...mark(EDGE, "out"), "1,1": "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "fill(1,1)", args: "i=1, j=1", state: "active" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "The whole pocket becomes water",
          body:
            "`fill` paints (1,1), then recurses: (2,1), (1,2), (3,1) ... all ten cells of the pocket are reachable and get erased.\n\nNo branch can step outside the interior because the ring around the pocket is water.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: water([...EDGE, ...POCKET]), states: { ...mark(EDGE, "out"), ...mark(POCKET, "found") } },
            { kind: "vars", items: [{ name: "cells erased", value: "10" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "fill returns True → count = 1",
          body:
            "The original call `fill(1,1)` returns True because it painted at least one cell, so `count += True` makes count 1.\n\nOnly islands that survived the border pass can trigger this.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "grid", rows: water([...EDGE, ...POCKET]), states: { ...mark(EDGE, "out"), ...mark(POCKET, "found") } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Next: (3,6) → count = 2",
          body:
            "The scan continues. (3,6) is the last remaining land cell; `fill(3,6)` paints it and returns True, so `count` becomes 2.\n\nEvery other cell is water now.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid", rows: water([...EDGE, ...POCKET, [3, 6]]), states: { ...mark(EDGE, "out"), ...mark(POCKET, "found"), "3,6": "found" } },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "The double loop ends and `count` holds the number of closed islands. The grid itself was destroyed along the way - an acceptable price when the caller does not need it back.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(m·n) time · O(m·n) recursion" },
          ],
        },
      ],
    },
    {
      id: "verdict-dfs",
      name: "One DFS, one verdict",
      tagline: "Fuse both passes: each DFS floods its island and returns True only if every cell it touched was interior.",
      time: "O(m · n)",
      space: "O(m · n) recursion",
      pseudocode: [
        "dfs(i, j):",
        "    inside = (i, j) is not on the border",
        "    grid[i][j] = 1",
        "    for each land neighbour:",
        "        inside = inside and dfs(neighbour)",
        "    return inside",
        "count = 0",
        "for each cell: if land and dfs(cell): count += 1",
        "return count",
      ],
      code: `def closed_island(grid):
    m, n = len(grid), len(grid[0])

    def dfs(i, j):
        inside = 0 < i < m-1 and 0 < j < n-1
        grid[i][j] = 1
        for x, y in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
            if 0 <= x < m and 0 <= y < n and grid[x][y] == 0:
                enclosed = dfs(x, y)
                inside = inside and enclosed
        return inside

    count = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 0 and dfs(i, j):
                count += 1
    return count`,
      steps: [
        {
          title: "One DFS that returns a verdict",
          body:
            "The border pass and the counting pass can be fused: let `dfs(i, j)` flood an island and return True only if **every** cell it visited is interior.\n\nThen the outer scan simply adds the verdict for each new island - starting with the first land cell in row-major order, (0,7).",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,7": "active" } },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "dfs(0,7): row 0 → inside = False",
          body:
            "The verdict starts with the current cell: `0 < i < m-1 and 0 < j < n-1`. Here `i = 0`, so the very first comparison fails.\n\n`inside` is False - and it is about to be ANDed with everything the flood discovers.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "grid", rows: water([[0, 7]]), states: { "0,7": "visited" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0,7)", args: "inside = False", state: "active" }] },
            { kind: "vars", items: [{ name: "inside", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Recurse into (1,7): border too",
          body:
            "(1,7) is land, so `enclosed = dfs(1,7)` runs. Its own check: row 1 is interior, but column 7 is the right edge → False.\n\nBack in the caller, `inside = False and False` stays False. A single border cell poisons the whole island.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: water([[0, 7], [1, 7]]), states: { "0,7": "visited", "1,7": "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1,7)", args: "inside = False", state: "active" },
                { name: "dfs(0,7)", args: "inside = False · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "False → not counted",
          body:
            "`dfs(0,7)` returns False, so `count += 1` is skipped. The open island disappears from the grid without changing the answer.\n\nThe bottom-row land at (4,7) meets the same fate later.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "grid", rows: water([[0, 7], [1, 7], [2, 7]]), states: mark([[0, 7], [1, 7], [2, 7]], "out") },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "dfs(1,1): interior → inside = True",
          body:
            "The scan reaches (1,1): `0 < 1 < 4` and `0 < 1 < 7`, so `inside` starts True and the cell is painted water.\n\n`enclosed = dfs(2,1)` is called next - row 2 and column 1 are interior as well.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: water([[0, 7], [1, 7], [2, 7], [1, 1], [2, 1]]),
              states: { ...mark([[0, 7], [1, 7], [2, 7]], "out"), "1,1": "visited", "2,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2,1)", args: "inside = True", state: "active" },
                { name: "dfs(1,1)", args: "inside = True · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Every cell agrees → count = 1",
          body:
            "All ten cells of the pocket are interior, so every frame returns True and `inside` stays True all the way up. `count` becomes 1.\n\nA single border cell anywhere in the island would have ANDed the verdict down to False.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "grid", rows: water([[0, 7], [1, 7], [2, 7], ...POCKET]), states: { ...mark([[0, 7], [1, 7], [2, 7]], "out"), ...mark(POCKET, "found") } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1,1)", args: "returns True", state: "returning" }] },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "(3,6) returns True → count = 2",
          body:
            "The single cell (3,6) is interior and has no land neighbours, so `dfs` returns True and `count` becomes 2.\n\nEvery cell of the pocket and the first edge island are already water.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: water([[0, 7], [1, 7], [2, 7], ...POCKET, [3, 6]]),
              states: { ...mark([[0, 7], [1, 7], [2, 7]], "out"), ...mark(POCKET, "found"), "3,6": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(4,7) returns False → still 2",
          body:
            "The last land is (4,7) in the bottom row: `inside = False`, so its flood is not counted.\n\nAll land is water now and count is final.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: water([...EDGE, ...POCKET, [3, 6]]),
              states: { ...mark(EDGE, "out"), ...mark(POCKET, "found"), "3,6": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "One pass, one recursive rule: an island is closed exactly when all of its cells are interior.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(m·n) time · O(m·n) recursion" },
          ],
        },
      ],
    },
  ],
};
