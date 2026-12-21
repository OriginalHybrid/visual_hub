import type { Lesson } from "../../lib/types";

/** Canonical LeetCode board. */
const board: string[][] = [
  ["X", "X", "X", "X"],
  ["X", "O", "O", "X"],
  ["X", "X", "O", "X"],
  ["X", "O", "X", "X"],
];

/** A copy of the board with some cells overwritten. */
const marked = (marks: [number, number, string][]): string[][] => {
  const out = board.map((row) => [...row]);
  for (const [r, c, v] of marks) out[r][c] = v;
  return out;
};

export const surroundedRegions: Lesson = {
  question: 130,
  statement:
    "Given an `m × n` board containing `'X'` and `'O'`, capture every region of `'O'`s that is completely surrounded by `'X'`s by flipping all of its `'O'`s to `'X'` in place. A region is connected 4-directionally, and any `'O'` connected to the edge of the board can never be captured.",
  example: {
    input: 'board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]',
    output: '[["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]',
    explanation:
      "The O at (3,1) touches the bottom edge and survives. The connected O's at (1,1), (1,2) and (2,2) are fully enclosed, so they become X.",
  },
  tags: ["Array", "Matrix", "Depth-First Search", "Breadth-First Search", "Union Find"],
  approaches: [
    {
      id: "flood-each-region",
      name: "Flood each region, then decide",
      tagline: "Collect every connected O region first, note whether it touches the border, and flip it only if it doesn't.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "seen = set()",
        "for every cell (i, j):",
        "    if board[i][j] != 'O' or (i, j) in seen: continue",
        "    region, stack, safe = [], [(i, j)], False",
        "    seen.add((i, j))",
        "    while stack:",
        "        r, c = stack.pop()",
        "        region.append((r, c))",
        "        if r is a border row or c is a border col: safe = True",
        "        push each unseen 'O' neighbour, marking it seen",
        "    if not safe:",
        "        flip every cell in region to 'X'",
      ],
      code: `def solve(board):
    m, n = len(board), len(board[0])
    seen = set()
    for i in range(m):
        for j in range(n):
            if board[i][j] != 'O' or (i, j) in seen:
                continue
            region, stack, safe = [], [(i, j)], False
            seen.add((i, j))
            while stack:
                r, c = stack.pop()
                region.append((r, c))
                safe = safe or r in (0, m-1) or c in (0, n-1)
                for x, y in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                    if 0 <= x < m and 0 <= y < n and board[x][y] == 'O' and (x, y) not in seen:
                        seen.add((x, y))
                        stack.append((x, y))
            if not safe:
                for r, c in region:
                    board[r][c] = 'X'`,
      steps: [
        {
          title: "Scan finds the first 'O' at (1,1)",
          body:
            "The outer loops walk the board row by row and skip every cell that is `'X'` or already seen. The first survivor is (1,1).\n\nEach unvisited `'O'` starts a fresh region.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "1,1": "active" } },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing collected yet" },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(1,1) = 'O'" },
                { name: "in seen?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Open the region at (1,1)",
          body:
            "Three helpers are created: `region` collects the cells, `stack` holds cells still to explore, and `safe` remembers whether any cell touches the border. (1,1) goes into the stack and into `seen` immediately.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "1,1": "visited" } },
            { kind: "hash", label: "seen", entries: [{ key: "(1,1)", value: "region 1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "stack", value: "[(1, 1)]" },
                { name: "region", value: "[]" },
                { name: "safe", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,1): border check",
          body:
            "The popped cell is tested against the border: is its row `0` or `m-1`, or its column `0` or `n-1`? With `m = n = 4` the border rows and columns are 0 and 3. Row 1 and column 1 are neither.\n\n`safe` stays False - this cell alone proves nothing yet.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "1,1": "compare" } },
            {
              kind: "hash",
              label: "border check (1,1)",
              entries: [
                { key: "row 1", value: "border rows: 0, 3 → no" },
                { key: "col 1", value: "border cols: 0, 3 → no" },
                { key: "safe", value: "stays False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push 'O' neighbours (1,2), (2,2)",
          body:
            "From (1,1): (2,1), (0,1) and (1,0) are `'X'`; only (1,2) is `'O'`, so it is marked seen and pushed.\n\nPopping (1,2) next, its only unseen `'O'` neighbour is (2,2) - also pushed.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "1,1": "visited", "1,2": "compare", "2,2": "compare" } },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1,1)", value: "region 1" },
                { key: "(1,2)", value: "region 1", state: "new" },
                { key: "(2,2)", value: "region 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "stack", value: "[(2, 2)]" }] },
          ],
        },
        {
          title: "Pop (2,2): region closes",
          body:
            "The neighbours of (2,2) are (3,2) `'X'`, (1,2) already seen, (2,3) `'X'` and (2,1) `'X'`. The stack empties.\n\nThe region is exactly the three cells on the board, and the border check failed for every one of them: `safe` is still False.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "1,1": "visited", "1,2": "visited", "2,2": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "region", value: "[(1,1), (1,2), (2,2)]" },
                { name: "safe", value: "False", state: "active" },
                { name: "stack", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "safe is False → flip to 'X'",
          body:
            "The decision now uses the flag computed during the flood: `if not safe` is True, so every cell of the region becomes `'X'`.\n\nNothing here touched the border, so the whole pocket was surrounded.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"]]),
              states: { "1,1": "active", "1,2": "active", "2,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "safe", value: "False" },
                { name: "decision", value: "capture", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Next region: (3,1) is on the border",
          body:
            "The scan continues and reaches the last `'O'` at (3,1). Popping it runs the same check: row 3 equals `m-1`, so it IS a border cell and `safe` becomes True immediately.\n\nAll of its neighbours are `'X'`, so the region is just this one cell.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"]]),
              states: { "3,1": "compare" },
            },
            {
              kind: "hash",
              label: "border check (3,1)",
              entries: [
                { key: "row 3", value: "= m-1 → border!" },
                { key: "safe", value: "becomes True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "safe is True → keep; final board",
          body:
            "For this region `if not safe` is False, so no cell is flipped - (3,1) stays `'O'`. The final board keeps exactly the O's that can reach the edge.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"]]),
              states: { "3,1": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "None (in place)",
              sub: "1 border-connected O kept · 3 enclosed O's → X",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-from-border",
      name: "BFS from the border",
      tagline: "Start from every border O, flood inward, and paint the reachable cells 'V'. Everything still O afterwards is trapped.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "q = deque()",
        "for every border cell (i, j):",
        "    if board[i][j] == 'O':",
        "        board[i][j] = 'V'",
        "        q.append((i, j))",
        "while q:",
        "    i, j = q.popleft()",
        "    for each neighbour (x, y) on the board:",
        "        if board[x][y] == 'O':",
        "            board[x][y] = 'V'",
        "            q.append((x, y))",
        "for every cell:",
        "    board[i][j] = 'O' if board[i][j] == 'V' else 'X'",
      ],
      code: `from collections import deque

def solve(board):
    m, n = len(board), len(board[0])
    q = deque()
    for i in range(m):
        for j in range(n):
            if (i in (0, m-1) or j in (0, n-1)) and board[i][j] == 'O':
                board[i][j] = 'V'
                q.append((i, j))
    while q:
        i, j = q.popleft()
        for x, y in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
            if 0 <= x < m and 0 <= y < n and board[x][y] == 'O':
                board[x][y] = 'V'
                q.append((x, y))
    for i in range(m):
        for j in range(n):
            board[i][j] = 'O' if board[i][j] == 'V' else 'X'`,
      steps: [
        {
          title: "Only the border can be safe",
          body:
            "An `'O'` region survives exactly when it touches the edge - the outside of the board is open, so nothing on the border can be surrounded.\n\nInstead of testing each region, start from every border cell and flood inward through `'O'`s. Whatever gets reached is safe; the rest must be captured.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "0,3": "compare",
                "1,0": "compare",
                "1,3": "compare",
                "2,0": "compare",
                "2,3": "compare",
                "3,0": "compare",
                "3,1": "compare",
                "3,2": "compare",
                "3,3": "compare",
              },
              caption: "the border ring: row 0, row 3, column 0, column 3",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "n", value: "4" },
              ],
            },
          ],
        },
        {
          title: "(3,1): border and 'O' → seed",
          body:
            "The double loop visits every border cell. For (3,1) both halves of the condition are computed: is it on the border? row 3 = `m-1` → yes. Is it `'O'`? `board[3][1] = 'O'` → yes.\n\nSo it becomes the first seed of the search.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "3,1": "active" } },
            {
              kind: "hash",
              label: "condition at (3,1)",
              entries: [
                { key: "on border?", value: "row 3 = m-1 → yes" },
                { key: "board[3][1]", value: "'O'" },
                { key: "verdict", value: "seed it", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Paint 'V' and enqueue",
          body:
            "The seed is overwritten with `'V'` - a third color meaning *safe* - and appended to the queue.\n\nWhy a new color? `'O'` still means *undecided* and `'X'` already means wall. `'V'` remembers which O's were reachable from the border.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[3, 1, "V"]]),
              states: { "3,1": "found" },
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "(3,1)", args: "seed", state: "active" }],
            },
          ],
        },
        {
          title: "Pop (3,1): test 4 neighbours",
          body:
            "BFS pops the front and checks each neighbour: (2,1) = `'X'`, (3,0) = `'X'`, (3,2) = `'X'`, and (4,1) is outside the board. None of them is `'O'`, so the queue gets nothing new.\n\nOnly `'O'` neighbours would be painted and pushed.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[3, 1, "V"]]),
              states: { "3,1": "visited", "2,1": "compare", "3,0": "compare", "3,2": "compare" },
            },
            {
              kind: "hash",
              label: "neighbours of (3,1)",
              entries: [
                { key: "(2,1)", value: "'X' → skip", state: "muted" },
                { key: "(3,0)", value: "'X' → skip", state: "muted" },
                { key: "(3,2)", value: "'X' → skip", state: "muted" },
                { key: "(4,1)", value: "off the board", state: "muted" },
              ],
            },
            { kind: "frames", label: "queue (front first)", frames: [{ name: "(3,1)", args: "popped", state: "returning" }] },
          ],
        },
        {
          title: "Queue empty → search done",
          body:
            "When the queue runs dry, every safe `'O'` has been painted. Here the safe set is just `{(3,1)}`.\n\nThe three O's at (1,1), (1,2) and (2,2) were never reached from the border, so they are fully surrounded.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [] },
            {
              kind: "vars",
              items: [
                { name: "safe cells", value: "1" },
                { name: "enclosed O's", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(1,1), (1,2): 'O' is not 'V' → X",
          body:
            "The last pass rewrites each cell. At (1,1) the value is `'O'` - not `'V'` - so this O was never connected to the border: flip it to `'X'`. Same for (1,2).\n\nThe comparison is made before the write.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [3, 1, "V"]]),
              states: { "1,1": "active", "1,2": "active", "3,1": "found" },
            },
            {
              kind: "hash",
              label: "sweep check",
              entries: [
                { key: "(1,1)", value: "'O' ≠ 'V' → 'X'" },
                { key: "(1,2)", value: "'O' ≠ 'V' → 'X'" },
              ],
            },
          ],
        },
        {
          title: "(2,2): 'O' is not 'V' → X",
          body: "At (2,2) the same test: `'O'`, not `'V'` → capture. All three enclosed O's are now walls.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"], [3, 1, "V"]]),
              states: { "2,2": "active", "3,1": "found" },
            },
            {
              kind: "hash",
              label: "sweep check",
              entries: [{ key: "(2,2)", value: "'O' ≠ 'V' → 'X'" }],
            },
          ],
        },
        {
          title: "(3,1) is 'V' → restore 'O'",
          body:
            "At (3,1) the value is `'V'`: it was reachable from the border, so it must stay O. The marker is turned back into `'O'`.\n\nThat is the whole job of the temporary color - decide first, restore after.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"], [3, 1, "O"]]),
              states: { "3,1": "found" },
            },
            {
              kind: "hash",
              label: "sweep check",
              entries: [{ key: "(3,1)", value: "'V' → restore 'O'", state: "found" }],
            },
          ],
        },
        {
          title: "Final board",
          body:
            "Every cell entered the queue at most once and was scanned a constant number of times: O(m · n) time. The queue can hold every cell, so space is O(m · n) worst case.",
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"]]),
              states: { "3,1": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "None (in place)",
              sub: "O(m · n) time · O(m · n) space",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-from-border",
      name: "DFS from the border",
      tagline: "Same border flood, but recursive: mark 'V' on the way in, let the call stack carry the frontier.",
      time: "O(m · n)",
      space: "O(m · n) recursion",
      pseudocode: [
        "def dfs(i, j):",
        "    if (i, j) is off the board or board[i][j] != 'O': return",
        "    board[i][j] = 'V'",
        "    dfs(i+1, j); dfs(i-1, j); dfs(i, j+1); dfs(i, j-1)",
        "for every border cell (i, j):",
        "    dfs(i, j)",
        "for every cell:",
        "    board[i][j] = 'O' if board[i][j] == 'V' else 'X'",
      ],
      code: `def solve(board):
    m, n = len(board), len(board[0])

    def dfs(i, j):
        if i < 0 or i >= m or j < 0 or j >= n or board[i][j] != 'O':
            return
        board[i][j] = 'V'
        dfs(i+1, j)
        dfs(i-1, j)
        dfs(i, j+1)
        dfs(i, j-1)

    for i in range(m):
        for j in range(n):
            if i in (0, m-1) or j in (0, n-1):
                dfs(i, j)
    for i in range(m):
        for j in range(n):
            board[i][j] = 'O' if board[i][j] == 'V' else 'X'`,
      steps: [
        {
          title: "dfs(0, 0): 'X' fails the guard",
          body:
            "Every border cell is passed to `dfs`. The very first line of `dfs` is a guard: off the board, or not `'O'` → return immediately.\n\n`board[0][0] = 'X'`, so the call ends without touching anything.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "compare" } },
            {
              kind: "hash",
              label: "guard at (0,0)",
              entries: [
                { key: "board[0][0]", value: "'X'" },
                { key: "== 'O'?", value: "no → return", state: "muted" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0)", args: "'X' → return", state: "returning" }] },
          ],
        },
        {
          title: "dfs(3, 1): 'O' passes the guard",
          body:
            "The scan reaches (3,1) - on the bottom border. This time `board[3][1] = 'O'`, so the guard lets the call continue.\n\nOnly now can the cell be marked.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "3,1": "active" } },
            {
              kind: "hash",
              label: "guard at (3,1)",
              entries: [
                { key: "board[3][1]", value: "'O'" },
                { key: "== 'O'?", value: "yes → continue", state: "found" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(3, 1)", args: "'O' passes", state: "active" }] },
          ],
        },
        {
          title: "Mark (3,1) as 'V'",
          body:
            "The cell becomes `'V'` - the safe marker. Any later dfs that reaches it sees `'V' ≠ 'O'` and stops, so each cell is entered once.\n\nThen the four recursive calls start, down first: `dfs(4, 1)`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[3, 1, "V"]]),
              states: { "3,1": "found" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(3, 1)", args: "marked 'V'", state: "active" }] },
          ],
        },
        {
          title: "dfs(4, 1) is off the board → returns",
          body:
            "`i = 4` is not `< m = 4`, so the guard fires and the call returns at once. The parent frame waits for that result and continues with the next direction.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 1)", args: "i = 4 ≥ m → return", state: "returning" },
                { name: "dfs(3, 1)", args: "waiting on down", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "direction", value: "down" }] },
          ],
        },
        {
          title: "Up, right, left: all 'X' → unwind",
          body:
            "The next three calls - `dfs(2, 1)`, `dfs(3, 2)`, `dfs(3, 0)` - each hit the same guard: their cell is `'X'`. One by one they return, and `dfs(3, 1)` has nothing left to do.\n\nThe safe region is complete: just (3,1).",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[3, 1, "V"]]),
              states: { "3,1": "visited", "2,1": "compare", "3,2": "compare", "3,0": "compare" },
            },
            {
              kind: "hash",
              label: "remaining calls",
              entries: [
                { key: "dfs(2, 1)", value: "'X' → return", state: "muted" },
                { key: "dfs(3, 2)", value: "'X' → return", state: "muted" },
                { key: "dfs(3, 0)", value: "'X' → return", state: "muted" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(3, 1)", args: "all calls returned", state: "returning" }] },
          ],
        },
        {
          title: "Sweep: untouched 'O's become 'X'",
          body:
            "After the border dfs calls, the sweep rewrites every cell: `'V'` → `'O'` (safe), anything else → `'X'`.\n\n(1,1), (1,2) and (2,2) are still plain `'O'` - never marked - so they are captured.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"], [3, 1, "V"]]),
              states: { "1,1": "active", "1,2": "active", "2,2": "active", "3,1": "found" },
            },
            {
              kind: "hash",
              label: "sweep check",
              entries: [
                { key: "(1,1)", value: "'O' ≠ 'V' → 'X'" },
                { key: "(1,2)", value: "'O' ≠ 'V' → 'X'" },
                { key: "(2,2)", value: "'O' ≠ 'V' → 'X'" },
              ],
            },
          ],
        },
        {
          title: "(3,1) was 'V' → restored to 'O'",
          body:
            "The one marked cell turns back into `'O'`. The temporary color has done its job: it distinguished border-connected O's from enclosed ones.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"], [3, 1, "O"]]),
              states: { "3,1": "found" },
            },
            {
              kind: "hash",
              label: "sweep check",
              entries: [{ key: "(3,1)", value: "'V' → 'O'", state: "found" }],
            },
          ],
        },
        {
          title: "Final board",
          body:
            "Same O(m · n) work as BFS, but the frontier lives on the call stack instead of in a queue. Worst-case recursion depth is m · n, which is why the space bound does not improve.",
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[1, 1, "X"], [1, 2, "X"], [2, 2, "X"]]),
              states: { "3,1": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "None (in place)",
              sub: "recursive flood · O(m · n) time",
            },
          ],
        },
      ],
    },
  ],
};
