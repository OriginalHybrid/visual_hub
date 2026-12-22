import type { CellState, Lesson } from "../../lib/types";

/** The 6x6 board after expanding [" /", "/ "] by 3: slash cells are walls. */
const slashBoard: (string | number)[][] = [
  ["·", "·", "·", "·", "·", "/"],
  ["·", "·", "·", "·", "/", "·"],
  ["·", "·", "·", "/", "·", "·"],
  ["·", "·", "/", "·", "·", "·"],
  ["·", "/", "·", "·", "·", "·"],
  ["/", "·", "·", "·", "·", "·"],
];

/** Same board with the first flood-filled region numbered 1. */
const region1Board: (string | number)[][] = slashBoard.map((row, r) =>
  row.map((v, c) => (v === "/" ? "/" : r + c < 5 ? 1 : "·")),
);

/** Same board with both regions numbered. */
const numberedBoard: (string | number)[][] = slashBoard.map((row, r) =>
  row.map((v, c) => (v === "/" ? "/" : r + c < 5 ? 1 : 2)),
);

/** Collect matrix states for every cell matching a predicate. */
const cellsWhere = (pred: (r: number, c: number) => boolean, state: CellState): Record<string, CellState> => {
  const out: Record<string, CellState> = {};
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      if (pred(r, c)) out[`${r},${c}`] = state;
    }
  }
  return out;
};

const grid: (string | number)[][] = [
  ["·", "/"],
  ["/", "·"],
];

export const regionsCutBySlashes: Lesson = {
  question: 959,
  statement:
    "An `n × n` grid of 1×1 cells is given, each holding a `'/'`, a `'\\'` or a space. The slashes cut the square into regions - return the number of connected regions. Slashes only meet at cell corners, and the regions are joined through open space in all four directions.",
  example: {
    input: 'grid = [" /", "/ "]',
    output: "2",
    explanation:
      "The two slashes meet at the center corner and form one wall from the bottom-left corner to the top-right corner, splitting the square into two regions.",
  },
  tags: ["Depth-First Search", "Breadth-First Search", "Union Find", "Matrix"],
  approaches: [
    {
      id: "expand-3x3-flood",
      name: "3×3 expansion + flood fill",
      tagline: "Blow every cell up to 3×3, stamp each slash as wall cells, then count connected open areas.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "n = len(grid); m = 3*n",
        "board = m x m grid, all open",
        "for each cell (i, j):",
        "    if grid[i][j] == '/': block (0,2), (1,1), (2,0) of its 3x3 block",
        "    if grid[i][j] == '\\\\': block (0,0), (1,1), (2,2) of its 3x3 block",
        "count = 0",
        "for every cell (r, c) of board:",
        "    if board[r][c] is open:",
        "        count += 1",
        "        flood fill (r, c), marking every reached cell as wall",
        "return count",
      ],
      code: `def regions_by_slashes(grid):
    n = len(grid)
    m = 3 * n
    board = [[0] * m for _ in range(m)]
    for i in range(n):
        for j in range(n):
            ch = grid[i][j]
            if ch == "/":
                board[3*i][3*j+2] = board[3*i+1][3*j+1] = board[3*i+2][3*j] = 1
            elif ch == "\\\\":
                board[3*i][3*j] = board[3*i+1][3*j+1] = board[3*i+2][3*j+2] = 1

    def fill(r, c):
        if r < 0 or r >= m or c < 0 or c >= m or board[r][c]:
            return
        board[r][c] = 1
        fill(r+1, c); fill(r-1, c); fill(r, c+1); fill(r, c-1)

    count = 0
    for r in range(m):
        for c in range(m):
            if not board[r][c]:
                count += 1
                fill(r, c)
    return count`,
      steps: [
        {
          title: "One cell becomes 3×3",
          body:
            "A slash only ever cuts a cell corner-to-corner, so enlarge every cell to 3×3 subcells: a '/' blocks the anti-diagonal and a '\\' blocks the main diagonal. Each wall is now made of whole cells, and the two sides cannot sneak through a corner.\n\nEverything else stays open.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "'/' blocks",
              rows: [
                ["·", "·", "/"],
                ["·", "/", "·"],
                ["/", "·", "·"],
              ],
              states: { "0,2": "active", "1,1": "active", "2,0": "active" },
              caption: "anti-diagonal",
            },
            {
              kind: "matrix",
              label: "'\\' blocks",
              rows: [
                ["\\", "·", "·"],
                ["·", "\\", "·"],
                ["·", "·", "\\"],
              ],
              states: { "0,0": "active", "1,1": "active", "2,2": "active" },
              caption: "main diagonal",
            },
          ],
        },
        {
          title: "Expand the whole grid: 6×6",
          body:
            "For `grid = [\" /\", \"/ \"]` each of the 4 cells becomes a 3×3 block, so the board is `m = 3n = 6` wide. The '/' in (0,1) stamps cells (0,5), (1,4), (2,3); the '/' in (1,0) stamps (3,2), (4,1), (5,0).\n\nThe two slashes meet at the center corner and form one continuous wall from (0,5) to (5,0).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board (6×6)",
              rows: slashBoard,
              states: { "0,5": "active", "1,4": "active", "2,3": "active", "3,2": "active", "4,1": "active", "5,0": "active" },
              caption: "· = open · / = wall",
            },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "m", value: "6" }] },
          ],
        },
        {
          title: "Scan finds (0,0): open",
          body:
            "Now count regions: walk the board row by row and seed a flood fill at the first open cell. At (0,0) the cell is open and unseen - a new region starts here.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: slashBoard,
              states: { "0,0": "active" },
              caption: "first open cell in scan order",
            },
            {
              kind: "hash",
              label: "scan check",
              entries: [
                { key: "(0,0)", value: "· open, not visited" },
                { key: "seed?", value: "yes → new region", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Seed region 1: count = 1",
          body:
            "The check passed, so increment: `count = 0 + 1 = 1`. This number is the id every cell of the flood will get.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            { kind: "matrix", label: "board", rows: slashBoard, states: { "0,0": "found" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Flood fills 15 cells",
          body:
            "Flood from (0,0): every 4-connected open cell reachable from it belongs to region 1. The wall stops the flood, so exactly the cells above-left of the anti-diagonal are marked.\n\n15 cells visited - and no cell of the other side was reached.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: region1Board,
              states: cellsWhere((r, c) => r + c < 5, "visited"),
              caption: "1 = region 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "filled", value: "15 cells" }] },
          ],
        },
        {
          title: "Scan resumes: (1,5) is open",
          body:
            "The scan continues from where it stopped. Every cell of region 1 is already visited and (0,5) is a wall, so the next seed is (1,5) - open and unseen.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: region1Board,
              states: { ...cellsWhere((r, c) => r + c < 5, "visited"), "1,5": "active" },
              caption: "region 1 done · next open cell",
            },
            {
              kind: "hash",
              label: "scan check",
              entries: [
                { key: "(1,5)", value: "· open, not visited" },
                { key: "seed?", value: "yes → new region", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Seed region 2: count = 2",
          body: "Second seed: `count = 1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: region1Board,
              states: { ...cellsWhere((r, c) => r + c < 5, "visited"), "1,5": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Flood fills the other side",
          body:
            "The remaining 15 open cells are all connected on the other side of the wall, so one flood marks them all as region 2.\n\nThe board is now completely covered: every open cell has a region id.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: numberedBoard,
              states: cellsWhere((r, c) => r + c > 5, "visited"),
              caption: "1 = region 1 · 2 = region 2",
            },
          ],
        },
        {
          title: "No open cell left → return 2",
          body:
            "The scan finishes without finding another open cell, so every region was counted exactly once. Return `count = 2`.\n\nThe board has 9n² cells and each is visited O(1) times: O(n²) time and space.",
          pseudoLine: 11,
          codeLine: 25,
          visual: [
            { kind: "matrix", label: "board", rows: numberedBoard, caption: "two regions" },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "union-find-triangles",
      name: "Union-Find on 4 triangles",
      tagline: "Split every cell into N/E/S/W triangles, union the ones a slash does not separate, and count the sets.",
      time: "O(n² · α(n²))",
      space: "O(n²)",
      pseudocode: [
        "parent = [0, 1, ..., 4n² - 1]; count = 4n²",
        "find(x): root of x, with path compression",
        "union(x, y): if roots differ, merge them and count -= 1",
        "for each cell (i, j):",
        "    if i > 0: union(S of (i-1, j), N of (i, j))",
        "    if j > 0: union(E of (i, j-1), W of (i, j))",
        "    if grid[i][j] != '/': union(N, E); union(S, W)",
        "    if grid[i][j] != '\\\\': union(W, N); union(E, S)",
        "return count",
      ],
      code: `def regions_by_slashes(grid):
    n = len(grid)
    parent = list(range(n * n * 4))
    count = n * n * 4

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(x, y):
        nonlocal count
        rx, ry = find(x), find(y)
        if rx == ry:
            return
        parent[rx] = ry
        count -= 1

    def index(i, j, k):
        return (i * n + j) * 4 + k

    N, E, S, W = 0, 1, 2, 3
    for i in range(n):
        for j in range(n):
            ch = grid[i][j]
            if i:
                union(index(i-1, j, S), index(i, j, N))
            if j:
                union(index(i, j-1, E), index(i, j, W))
            if ch != "/":
                union(index(i, j, N), index(i, j, E))
                union(index(i, j, S), index(i, j, W))
            if ch != "\\\\":
                union(index(i, j, W), index(i, j, N))
                union(index(i, j, E), index(i, j, S))
    return count`,
      steps: [
        {
          title: "Four triangles per cell",
          body:
            "The 3×3 board is wasteful: only the four corners of a cell really matter. Split each cell into four triangles - N, E, S, W, meeting at the center - and give every triangle its own set: `id = (i*n + j)*4 + k`.\n\nWith n = 2 that is 16 triangles, `count = 16`. Two triangles in the same set are in the same region.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,0": "active" }, caption: "· = space" },
            {
              kind: "hash",
              label: "triangles of (0,0)",
              entries: [
                { key: "N", value: "id 0" },
                { key: "E", value: "id 1" },
                { key: "S", value: "id 2" },
                { key: "W", value: "id 3" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "16" }] },
          ],
        },
        {
          title: "Cell (0,0) is a space: merge all 4",
          body:
            "No top or left neighbour exists (`i > 0` and `j > 0` are both false), so only the internal rules run. A space does not block anything: both `ch != '/'` and `ch != '\\'` hold.\n\nEach union computes the roots first, then merges only if they differ.",
          pseudoLine: 7,
          codeLine: 32,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,0": "active" } },
            {
              kind: "hash",
              label: "unions of (0,0)",
              entries: [
                { key: "N–E", value: "0,1 → merge · count 15" },
                { key: "S–W", value: "2,3 → merge · count 14" },
                { key: "W–N", value: "3,0 → merge · count 13" },
                { key: "E–S", value: "1,2 → already same · skip", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "13", state: "new" }] },
          ],
        },
        {
          title: "Cell (0,1): join W with (0,0)'s E",
          body:
            "`j > 0`, so this cell's left border touches the previous cell's right border - they are the same region. Compute the ids: `(0*2 + 1)*4 + 3 = 7` and `(0*2 + 0)*4 + 1 = 1`.\n\nRoots: `find(1) = 1`, `find(7) = 7` - different, so merge. `count = 12`.",
          pseudoLine: 6,
          codeLine: 30,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "active" } },
            {
              kind: "hash",
              label: "across the border",
              entries: [
                { key: "E of (0,0)", value: "id 1" },
                { key: "W of (0,1)", value: "id 7", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "roots",
              left: "1",
              op: "≠",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "different sets → merge",
            },
            { kind: "vars", items: [{ name: "count", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Cell (0,1) is '/': merge W–N and E–S",
          body:
            "A '/' separates the north-west side from the south-east side, so N–E and S–W are **blocked** (line 7 is skipped) while W–N and E–S are open.\n\nW–N: `7,4` → merge (`count = 11`). E–S: `5,6` → merge (`count = 10`).",
          pseudoLine: 8,
          codeLine: 35,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "active" } },
            {
              kind: "hash",
              label: "unions of (0,1)",
              entries: [
                { key: "N–E", value: "blocked by '/'", state: "muted" },
                { key: "S–W", value: "blocked by '/'", state: "muted" },
                { key: "W–N", value: "7,4 → merge · count 11" },
                { key: "E–S", value: "5,6 → merge · count 10" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Cell (1,0): join N with (0,0)'s S",
          body:
            "`i > 0`, so the top border of (1,0) is glued to the bottom border of (0,0). Ids: `(1*2 + 0)*4 + 0 = 8` and `(0*2 + 0)*4 + 2 = 2`.\n\n`find(2)` walks 2 → 3 → 1 → 7 → 4, so root 4. `find(8) = 8`: different → merge. `count = 9`.",
          pseudoLine: 5,
          codeLine: 28,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "1,0": "active" } },
            {
              kind: "hash",
              label: "across the border",
              entries: [
                { key: "S of (0,0)", value: "id 2 → root 4" },
                { key: "N of (1,0)", value: "id 8 → root 8", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "roots",
              left: "4",
              op: "≠",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "different sets → merge",
            },
            { kind: "vars", items: [{ name: "count", value: "9", state: "new" }] },
          ],
        },
        {
          title: "Cell (1,0) is '/': merge W–N and E–S",
          body:
            "Same rule as the other slash: N–E and S–W blocked, W–N and E–S merged.\n\nW–N: `11,8` → merge (`count = 8`). E–S: `9,10` → merge (`count = 7`).",
          pseudoLine: 8,
          codeLine: 36,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "1,0": "active" } },
            {
              kind: "hash",
              label: "unions of (1,0)",
              entries: [
                { key: "N–E", value: "blocked by '/'", state: "muted" },
                { key: "S–W", value: "blocked by '/'", state: "muted" },
                { key: "W–N", value: "11,8 → merge · count 8" },
                { key: "E–S", value: "9,10 → merge · count 7" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "7", state: "new" }] },
          ],
        },
        {
          title: "Cell (1,1): join N with (0,1)'s S",
          body:
            "The top border again: S of (0,1) is id 6, N of (1,1) is id 12. Roots 6 and 12 differ → merge, `count = 6`.",
          pseudoLine: 5,
          codeLine: 28,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "1,1": "active" } },
            {
              kind: "hash",
              label: "across the border",
              entries: [
                { key: "S of (0,1)", value: "id 6" },
                { key: "N of (1,1)", value: "id 12", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Cell (1,1): join W with (1,0)'s E",
          body:
            "And the left border: E of (1,0) is id 9, W of (1,1) is id 15. `find(9)` walks 9 → 10, so roots 10 and 15 differ → merge, `count = 5`.",
          pseudoLine: 6,
          codeLine: 30,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "1,1": "active" } },
            {
              kind: "hash",
              label: "across the border",
              entries: [
                { key: "E of (1,0)", value: "id 9 → root 10" },
                { key: "W of (1,1)", value: "id 15 → root 15", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Cell (1,1) is a space: the last merges",
          body:
            "Four internal unions, each starting from the roots:\n\nN–E `12,13` → merge (4). S–W `14,15` → merge (3). W–N: `find(15) = 15`, `find(12) = 13` → different → merge (2). E–S: `find(13) = 13`, `find(14) = 15 → 13` → already same, skip.",
          pseudoLine: 7,
          codeLine: 35,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "1,1": "active" } },
            {
              kind: "hash",
              label: "unions of (1,1)",
              entries: [
                { key: "N–E", value: "12,13 → merge · count 4" },
                { key: "S–W", value: "14,15 → merge · count 3" },
                { key: "W–N", value: "15,13 → different → merge · count 2" },
                { key: "E–S", value: "13,13 → already same · skip", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Every triangle has been offered to its neighbours once. What is left are exactly the regions: `{0,1,2,3,4,7,8,11}` and `{5,6,9,10,12,13,14,15}`.\n\nThe answer is the running `count`: 2. With path compression each find is nearly O(1), so the whole pass is O(n²·α).",
          pseudoLine: 9,
          codeLine: 37,
          visual: [
            {
              kind: "hash",
              label: "final sets",
              entries: [
                { key: "root 8", value: "{0,1,2,3,4,7,8,11}", state: "found" },
                { key: "root 13", value: "{5,6,9,10,12,13,14,15}", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²·α) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
