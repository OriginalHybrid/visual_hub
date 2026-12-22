import type { Lesson } from "../../lib/types";

/** The canonical LeetCode example board: a 6x6 grid with two ladders and one snake. */
const board = [
  [-1, -1, -1, -1, -1, -1],
  [-1, -1, -1, -1, -1, -1],
  [-1, -1, -1, -1, -1, -1],
  [-1, 35, -1, -1, 13, -1],
  [-1, -1, -1, -1, -1, -1],
  [-1, 15, -1, -1, -1, -1],
];

export const snakesAndLadders: Lesson = {
  question: 909,
  statement:
    "The board is an `n x n` matrix whose cells are numbered `1` to `n²` in boustrophedon order, starting from the bottom-left corner and alternating direction each row. Starting at square 1, each move rolls a 6-sided die and advances 1-6 squares; if you land on a snake or ladder (a cell that is not `-1`) you must move to its destination. Return the fewest rolls needed to reach square `n²`, or `-1` if it is impossible.",
  example: {
    input:
      "board = [[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,35,-1,-1,13,-1],[-1,-1,-1,-1,-1,-1],[-1,15,-1,-1,-1,-1]]",
    output: "4",
    explanation: "1 → 2 (ladder to 15) → 17 (snake to 13) → 14 (ladder to 35) → 36.",
  },
  tags: ["Breadth-First Search", "Matrix", "Array"],
  approaches: [
    {
      id: "enumerate-every-path",
      name: "Enumerate every path",
      tagline: "Expand all roll sequences level by level without remembering anything - correct but exponentially wasteful.",
      time: "O(6^moves)",
      space: "O(6^moves)",
      pseudocode: [
        "frontier, moves = [1], 0",
        "while frontier and moves <= n*n:",
        "    nxt = []",
        "    for s in frontier:",
        "        if s == n*n: return moves",
        "        for t in s+1 .. min(s+6, n*n):",
        "            v = value(t)              # board lookup of square t",
        "            nxt.append(v if v != -1 else t)",
        "    frontier, moves = nxt, moves + 1",
        "return -1",
      ],
      code: `def snakes_and_ladders(board):
    n = len(board)

    def value(s):
        r, c = divmod(s - 1, n)
        row = n - 1 - r
        return board[row][c if row % 2 != n % 2 else n - 1 - c]

    frontier, moves = [1], 0
    while frontier and moves <= n * n:
        nxt = []
        for s in frontier:
            if s == n * n:
                return moves
            for t in range(s + 1, min(s + 6, n * n) + 1):
                v = value(t)
                nxt.append(v if v != -1 else t)
        frontier, moves = nxt, moves + 1
    return -1`,
      steps: [
        {
          title: "Level 0: one path at square 1",
          body:
            "A path is a sequence of die rolls. `frontier` holds every square reachable after exactly `moves` rolls - right now just square 1, at row 5, col 0.\n\nThere is deliberately **no visited set**: if ten roll sequences reach square 20, all ten are kept. That is what makes this the brute-force version.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "5,0": "active" },
              caption: "square 1 lives at row 5, col 0 (bottom-left)",
            },
            { kind: "array", label: "frontier", values: [1] },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "Expand: roll 1-6 from square 1",
          body:
            "From square 1 the six die faces lead to squares 2-7. Square 2 is at row 5, col 1; square 7 is at row 4, col 5, because the row above runs right-to-left.\n\nEach destination is looked up on the board before it is kept.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: {
                "5,0": "found",
                "5,1": "compare",
                "5,2": "compare",
                "5,3": "compare",
                "5,4": "compare",
                "5,5": "compare",
                "4,5": "compare",
              },
            },
            { kind: "array", label: "rolled", values: [2, 3, 4, 5, 6, 7] },
          ],
        },
        {
          title: "Square 2 is a ladder: 2 → 15",
          body:
            "`value(2)` reads `board[5][1] = 15`. Because 15 ≠ −1, the path never stops on 2 - it continues at square 15, which sits at row 3, col 2.\n\nThe rule applies once per roll: if 15 were itself a ladder we would **not** follow it again in the same move.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "5,1": "active", "3,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "square", value: "2" },
                { name: "row, col", value: "5, 1" },
                { name: "board value", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Level 1 frontier: [15, 3, 4, 5, 6, 7]",
          body:
            "After the first roll the frontier holds six entries - one per die face - and `moves` becomes 1.\n\nOne shortcut already happened: 2 was replaced by 15, so the frontier is not simply `[2..7]`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: {
                "5,0": "found",
                "3,2": "visited",
                "5,2": "visited",
                "5,3": "visited",
                "5,4": "visited",
                "5,5": "visited",
                "4,5": "visited",
              },
            },
            { kind: "array", label: "frontier", values: [15, 3, 4, 5, 6, 7] },
            { kind: "vars", items: [{ name: "moves", value: "1" }] },
          ],
        },
        {
          title: "Level 2: 15 expands to 16-21",
          body:
            "Expand 15: the die gives squares 16-21. Square 17 is at row 3, col 4 and holds `board[3][4] = 13` - a snake - so it joins the frontier as 13.\n\nEvery entry of level 1 expands too: 6 entries × 6 faces = 36 paths at level 2.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: {
                "3,2": "found",
                "3,3": "compare",
                "3,4": "active",
                "3,5": "compare",
                "2,5": "compare",
                "2,4": "compare",
                "2,3": "compare",
                "3,0": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "board[3][4]", value: "13", state: "found" },
                { name: "paths at level 2", value: "36" },
              ],
            },
          ],
        },
        {
          title: "Same squares, many copies",
          body:
            "Without a visited set the same square appears again and again: 36 paths at level 2, but only 15 distinct squares. Level 3 would carry 216 paths and level 4 up to 1296.\n\nThat growth is the cost of brute force - the BFS approach fixes it by remembering what was already seen.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "level 2 paths", value: "36" },
                { name: "distinct squares", value: "15" },
                { name: "level 3 paths", value: "216", state: "muted" },
                { name: "level 4 paths", value: "1296", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Level 3: 13 → 14 → 35",
          body:
            "The shortest path reaches 13 at move 2. Rolling 1 lands on square 14, and `board[3][1] = 35` sends the path up to 35 at move 3.\n\nIn each duplicate copy of 13 the same jump is recomputed - brute force cannot share that work.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "3,0": "found", "3,1": "found" },
            },
            { kind: "vars", items: [{ name: "moves", value: "3" }] },
          ],
        },
        {
          title: "Level 4: 35 → 36, return 4",
          body:
            "From 35 the next square 36 = n² appears in the frontier, so the check fires on move 4: `1 → 2(15) → 17(13) → 14(35) → 36`.\n\nLevel-by-level expansion always finds the shortest path first - it just pays for many duplicate paths along the way.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "found", "3,2": "found", "3,0": "found", "3,1": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "four rolls" },
          ],
        },
      ],
    },
    {
      id: "bfs-visited",
      name: "BFS with a visited set",
      tagline: "The standard solution: shortest path on an unweighted graph, each square enqueued at most once.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "dist = {1: 0}, q = [1]",
        "while q:",
        "    s = pop left",
        "    if s == n*n: return dist[s]",
        "    for nxt in s+1 .. min(s+6, n*n):",
        "        row, col = cell(nxt)",
        "        if board[row][col] != -1:",
        "            nxt = board[row][col]",
        "        if nxt not in dist:",
        "            dist[nxt] = dist[s] + 1",
        "            q.append(nxt)",
        "return -1",
      ],
      code: `import collections

def snakes_and_ladders(board):
    n = len(board)

    def cell(s):
        r, c = divmod(s - 1, n)
        row = n - 1 - r
        return row, (c if row % 2 != n % 2 else n - 1 - c)

    dist, q = {1: 0}, collections.deque([1])
    while q:
        s = q.popleft()
        if s == n * n:
            return dist[s]
        for nxt in range(s + 1, min(s + 6, n * n) + 1):
            row, col = cell(nxt)
            if board[row][col] != -1:
                nxt = board[row][col]
            if nxt not in dist:
                dist[nxt] = dist[s] + 1
                q.append(nxt)
    return -1`,
      steps: [
        {
          title: "Start: dist[1] = 0",
          body:
            "BFS keeps two structures: `dist`, the fewest rolls to reach each square, and `q`, the queue of squares to expand. Square 1 is free: `dist[1] = 0`.\n\nSquare 1 sits at row 5, col 0 - the bottom-left corner.",
          pseudoLine: 1,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "5,0": "active" },
              caption: "square 1 = bottom-left",
            },
            { kind: "hash", label: "dist", entries: [{ key: "1", value: "0", state: "found" }] },
            { kind: "array", label: "q", values: [1] },
          ],
        },
        {
          title: "Pop 1, roll 1-6",
          body:
            "Dequeue 1. The die gives squares 2-7; for each one we first find its row and column, then read the board there.\n\nSquare 2 → row 5, col 1. Square 7 → row 4, col 5.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: {
                "5,0": "found",
                "5,1": "compare",
                "5,2": "compare",
                "5,3": "compare",
                "5,4": "compare",
                "5,5": "compare",
                "4,5": "compare",
              },
            },
            { kind: "array", label: "q", values: [1] },
          ],
        },
        {
          title: "Map square 2 to (5, 1)",
          body:
            "`divmod(2 - 1, 6) = (0, 1)`, so `row = 6 - 1 - 0 = 5`. Row 5 is odd and `n = 6` is even, so the row runs left-to-right and `col = 1`.\n\nThis parity rule is the only tricky part of the whole problem.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "5,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "square", value: "2" },
                { name: "divmod → r, c", value: "0, 1" },
                { name: "row, col", value: "5, 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "board[5][1] = 15, so go to 15",
          body:
            "The cell holds 15, and 15 ≠ −1, so the destination is 15 - not 2. Square 15 is at row 3, col 2.\n\nA plain square would keep `nxt` unchanged; here the ladder overrides it.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "5,1": "active", "3,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "2 → 15", state: "found" },
                { name: "dist[15]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Enqueue six destinations",
          body:
            "Only unseen squares are added: `dist[15] = dist[3] = ... = dist[7] = 1`, and the queue becomes `[15, 3, 4, 5, 6, 7]`.\n\nA square enters the queue at most once - that is the whole difference from brute force.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "15", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
                { key: "4", value: "1", state: "new" },
                { key: "5", value: "1", state: "new" },
                { key: "6", value: "1", state: "new" },
                { key: "7", value: "1", state: "new" },
              ],
            },
            { kind: "array", label: "q", values: [15, 3, 4, 5, 6, 7] },
          ],
        },
        {
          title: "Pop 15, roll 2 → 17 → 13",
          body:
            "15 is dequeued at distance 1. Rolling 2 lands on 17, at row 3, col 4 - and `board[3][4] = 13`, a snake. So `dist[13] = 2`.\n\nThe other rolls (16, 18-21) are enqueued at distance 2 as well.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "3,2": "found", "3,4": "active", "3,0": "found" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "15", value: "1", state: "muted" },
                { key: "13", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 13, roll 1 → 14 → 35",
          body:
            "13 is dequeued at distance 2. One step lands on 14, where `board[3][1] = 35` - a ladder - so `dist[35] = 3`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "3,0": "found", "3,1": "found" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "13", value: "2", state: "muted" },
                { key: "35", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 35 → 36 → return 4",
          body:
            "35 is dequeued at distance 3, and `35 + 1 = 36 = n²`. The check `if s == n * n` fires and returns `dist[36] = 4`.\n\nBecause BFS expands in order of distance, the first time 36 is popped it is guaranteed optimal.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "found", "3,1": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "1 → 15 → 13 → 35 → 36" },
          ],
        },
      ],
    },
    {
      id: "flattened-bfs",
      name: "BFS on a flattened board",
      tagline: "Convert square numbers to board values once, then run BFS on a plain 1-D array.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "jump = array of size n*n + 1",
        "for s in 1 .. n*n:",
        "    row, col = cell(s)",
        "    jump[s] = board[row][col]",
        "dist = [-1] * (n*n + 1), dist[1] = 0",
        "q = [1]",
        "while q:",
        "    s = pop left",
        "    for t in s+1 .. min(s+6, n*n):",
        "        nxt = jump[t] if jump[t] != -1 else t",
        "        if dist[nxt] == -1:",
        "            dist[nxt] = dist[s] + 1",
        "            q.append(nxt)",
        "return dist[n*n]",
      ],
      code: `import collections

def snakes_and_ladders(board):
    n = len(board)
    jump = [0] * (n * n + 1)          # jump[s] = board value at square s
    for s in range(1, n * n + 1):
        r, c = divmod(s - 1, n)
        row = n - 1 - r
        col = c if row % 2 != n % 2 else n - 1 - c
        jump[s] = board[row][col]

    dist = [-1] * (n * n + 1)
    dist[1] = 0
    q = collections.deque([1])
    while q:
        s = q.popleft()
        for t in range(s + 1, min(s + 6, n * n) + 1):
            nxt = jump[t] if jump[t] != -1 else t
            if dist[nxt] == -1:
                dist[nxt] = dist[s] + 1
                q.append(nxt)
    return dist[n * n]`,
      steps: [
        {
          title: "Flatten the board once",
          body:
            "Instead of converting a square to (row, col) for every neighbour of every BFS node, do it once for all `n²` squares and store the result in `jump`.\n\nFor our board only three squares are special: `jump[2] = 15`, `jump[14] = 35`, `jump[17] = 13`; every other entry is −1.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "5,1": "found", "3,1": "found", "3,4": "found" },
            },
            {
              kind: "hash",
              label: "jump (non −1 cells)",
              entries: [
                { key: "2", value: "15" },
                { key: "14", value: "35" },
                { key: "17", value: "13" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "n²", value: "36" }] },
          ],
        },
        {
          title: "Square 14: divmod(13, 6) = (2, 1)",
          body:
            "Take square 14 as an example. `divmod(14 - 1, 6) = (2, 1)`, so `row = 6 - 1 - 2 = 3`. Row 3 is odd while `n = 6` is even, so the row runs left-to-right and `col = 1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "3,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "14" },
                { name: "r, c", value: "2, 1" },
                { name: "row, col", value: "3, 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "jump[14] = board[3][1] = 35",
          body:
            "Reading the board at that cell gives 35, so `jump[14] = 35`. One array write now replaces a divmod plus parity check on every future visit.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "3,1": "found" },
            },
            { kind: "hash", label: "jump", entries: [{ key: "14", value: "35", state: "found" }] },
          ],
        },
        {
          title: "BFS on the flat array",
          body:
            "The grid is gone: `dist` is a plain array of length 37 with `dist[1] = 0`, and the queue starts as `[1]`.\n\nEvery edge is `t → jump[t] if jump[t] != -1 else t` - two array reads, no coordinate math.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "dist", entries: [{ key: "1", value: "0", state: "found" }] },
            { kind: "array", label: "q", values: [1] },
            { kind: "vars", items: [{ name: "dist length", value: "37" }] },
          ],
        },
        {
          title: "From 1: jump[2] = 15 → dist 1",
          body:
            "Rolls 1-6 give squares 2-7. For square 2, `jump[2] = 15`, so 15 receives distance 1; squares 3-7 receive distance 1 as well.\n\nSquare 2 itself never enters the queue - it is only a doorway.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "5,1": "active", "3,2": "found" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "15", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
                { key: "7", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "From 15: 17 → 13 → dist 2",
          body:
            "15 pops at distance 1 and its rolls reach 16-21. Square 17 has `jump[17] = 13`, so `dist[13] = 2`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "3,2": "found", "3,4": "active", "3,0": "found" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "15", value: "1", state: "muted" },
                { key: "13", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "From 13: 14 → 35 → dist 3",
          body:
            "13 pops at distance 2, roll 1 lands on 14, and `jump[14] = 35` gives `dist[35] = 3`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "3,0": "found", "3,1": "found" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "13", value: "2", state: "muted" },
                { key: "35", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return dist[36] = 4",
          body:
            "35 pops at distance 3 and reaches 36, so `dist[36] = 4`. The queue drains, the loop ends, and `return dist[n * n]` returns 4.\n\nIf 36 had never been reached its entry would still be −1 - that is exactly the `-1` answer case.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "found", "3,1": "found" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "35", value: "3", state: "muted" },
                { key: "36", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
