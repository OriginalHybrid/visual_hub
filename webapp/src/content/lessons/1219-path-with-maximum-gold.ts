import type { Lesson } from "../../lib/types";

const grid: number[][] = [
  [0, 6, 0],
  [5, 8, 7],
  [0, 9, 0],
];

/** A copy of the grid with the given cells overwritten by 0 (used to show in-place marking). */
const withZeros = (cells: [number, number][]): number[][] => {
  const out = grid.map((row) => [...row]);
  for (const [r, c] of cells) out[r][c] = 0;
  return out;
};

/** A boolean-style visited grid with the given cells set to T. */
const visitedGrid = (cells: [number, number][]): string[][] => {
  const out = grid.map((row) => row.map(() => "F"));
  for (const [r, c] of cells) out[r][c] = "T";
  return out;
};

export const pathWithMaximumGold: Lesson = {
  question: 1219,
  statement:
    "You are given an `m × n` grid where each cell holds a non-negative amount of gold. Starting anywhere, you may walk up, down, left or right, collecting gold, but you may never enter a cell twice or step on a 0 cell. Return the maximum gold you can collect along one such path.",
  example: {
    input: "grid = [[0,6,0],[5,8,7],[0,9,0]]",
    output: "24",
    explanation: "Start at 9, walk to 8, then to 7: 9 + 8 + 7 = 24.",
  },
  tags: ["Array", "Backtracking", "Matrix"],
  approaches: [
    {
      id: "visited-backtracking",
      name: "Backtracking with visited matrix",
      tagline: "Try every path, carry the running total, and keep a separate grid of used cells.",
      time: "O((mn) · 3^(mn)) worst case",
      space: "O(mn) visited + O(mn) stack",
      pseudocode: [
        "best = 0",
        "visited = all False",
        "dfs(i, j, total):",
        "    visited[i][j] = True",
        "    total = total + grid[i][j]",
        "    best = max(best, total)",
        "    for each neighbour (ni, nj) inside the grid:",
        "        if grid[ni][nj] > 0 and not visited[ni][nj]:",
        "            dfs(ni, nj, total)",
        "    visited[i][j] = False",
        "for each cell (i, j) with gold:",
        "    dfs(i, j, 0)",
        "return best",
      ],
      code: `def get_maximum_gold(grid):
    rows, cols = len(grid), len(grid[0])
    visited = [[False] * cols for _ in range(rows)]
    best = 0
    def dfs(i, j, total):
        nonlocal best
        visited[i][j] = True
        total += grid[i][j]
        best = max(best, total)
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ni, nj = i + di, j + dj
            if 0 <= ni < rows and 0 <= nj < cols:
                if grid[ni][nj] > 0 and not visited[ni][nj]:
                    dfs(ni, nj, total)
        visited[i][j] = False
    for i in range(rows):
        for j in range(cols):
            if grid[i][j] > 0:
                dfs(i, j, 0)
    return best`,
      steps: [
        {
          title: "First gold cell: (0,1) = 6",
          body:
            "Every cell with gold is a possible start. The outer scan runs row by row: (0,0) is 0 so it is skipped, and (0,1) = 6 is the first start.\n\n`best` is still 0 - nothing has been collected yet.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "active" } },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Enter (0,1): total = 0 + 6 = 6",
          body:
            "`dfs(0, 1, 0)` marks the cell visited and adds its gold to the running total: `0 + 6 = 6`.\n\nThen `best = max(0, 6) = 6`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "visited" } },
            { kind: "matrix", label: "visited", rows: visitedGrid([[0, 1]]), states: { "0,1": "visited" } },
            { kind: "calc", left: "0", op: "+", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "Only neighbour: (1,1) = 8",
          body:
            "Neighbours of (0,1): (0,0) = 0, (0,2) = 0, (1,1) = 8, and (-1,1) is outside. Only (1,1) has gold and is unvisited.\n\nDescend and add: `6 + 8 = 14`, so `best` becomes 14.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "visited", "0,0": "muted", "0,2": "muted", "1,1": "active" } },
            { kind: "matrix", label: "visited", rows: visitedGrid([[0, 1], [1, 1]]), states: { "0,1": "visited", "1,1": "active" } },
            { kind: "calc", left: "6", op: "+", right: "8", result: "14" },
            { kind: "vars", items: [{ name: "best", value: "14" }] },
          ],
        },
        {
          title: "Down to (2,1) = 9 → total 23",
          body:
            "From (1,1) the first direction tried is down, (2,1) = 9, which is free. Add it: `14 + 9 = 23`.\n\nThis is the best total so far, so `best` becomes 23.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "visited", "1,1": "visited", "2,1": "active" } },
            { kind: "matrix", label: "visited", rows: visitedGrid([[0, 1], [1, 1], [2, 1]]), states: { "1,1": "visited", "2,1": "active" } },
            { kind: "calc", left: "14", op: "+", right: "9", result: "23" },
            { kind: "vars", items: [{ name: "best", value: "23" }] },
          ],
        },
        {
          title: "(2,1) is a dead end → backtrack",
          body:
            "Neighbours of (2,1): (2,0) = 0, (2,2) = 0, (1,1) already visited. No move is possible, so the cell is unmarked and the call returns - the running total drops back to 14 in the parent frame.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "2,1": "out" } },
            { kind: "matrix", label: "visited", rows: visitedGrid([[0, 1], [1, 1]]), states: { "2,1": "out" } },
            {
              kind: "hash",
              label: "moves from (2,1)",
              entries: [
                { key: "(2,0)", value: "0", state: "muted" },
                { key: "(2,2)", value: "0", state: "muted" },
                { key: "(1,1)", value: "visited", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "total (back at 1,1)", value: "14" }] },
          ],
        },
        {
          title: "Try 7 and 5 - neither beats 23",
          body:
            "Back at (1,1), the remaining neighbours are (1,2) = 7 and (1,0) = 5. Their totals from 14 are `14 + 7 = 21` and `14 + 5 = 19`, both below the best 23.\n\nBoth cells are unmarked again after their calls.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "14",
              op: "+",
              right: "7",
              result: "21",
              verdict: "too-small",
              verdictText: "21 < best 23",
            },
            {
              kind: "calc",
              left: "14",
              op: "+",
              right: "5",
              result: "19",
              verdict: "too-small",
              verdictText: "19 < best 23",
            },
            { kind: "vars", items: [{ name: "best", value: "23" }] },
          ],
        },
        {
          title: "Unwind back to the start",
          body:
            "After the children, `visited[1][1] = False` and `visited[0][1] = False` run as the frames return. The visited grid is clean again and `best` stays 23.",
          pseudoLine: 10,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why unmark?",
            text: "The visited flag belongs to the current path only. Once a branch is abandoned, other paths must be free to use those cells again.",
          },
          visual: [
            { kind: "matrix", label: "visited (after unwind)", rows: visitedGrid([]) },
            { kind: "vars", items: [{ name: "best", value: "23" }] },
          ],
        },
        {
          title: "Remaining starts - best is 24",
          body:
            "The scan continues over every gold cell. Starting at 5 collects 22, at 8 collects 17, at 7 collects 24 and at 9 collects 24 again.\n\nThe maximum is 24, along the path 7 → 8 → 9 (or 9 → 8 → 7).",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "best per start",
              entries: [
                { key: "start (0,1) = 6", value: "23" },
                { key: "start (1,0) = 5", value: "22" },
                { key: "start (1,1) = 8", value: "17" },
                { key: "start (1,2) = 7", value: "24", state: "found" },
                { key: "start (2,1) = 9", value: "24", state: "found" },
              ],
            },
            { kind: "matrix", label: "grid", rows: grid, states: { "1,1": "found", "1,2": "found", "2,1": "found" } },
            { kind: "vars", items: [{ name: "best", value: "24", state: "found" }] },
          ],
        },
        {
          title: "Return best = 24",
          body: "All starts are explored and every path is undone. The answer is 24.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "24", sub: "7 + 8 + 9" }],
        },
      ],
    },
    {
      id: "in-place-backtracking",
      name: "In-place backtracking",
      tagline: "No visited grid: zero the cell on the way in, restore it on the way out, and return gold + best extension.",
      time: "O((mn) · 3^(mn)) worst case",
      space: "O(mn) recursion stack only",
      pseudocode: [
        "best = 0",
        "dfs(i, j):",
        "    gold = grid[i][j]",
        "    grid[i][j] = 0          # mark used",
        "    nxt = 0",
        "    for each neighbour (ni, nj) with gold left:",
        "        nxt = max(nxt, dfs(ni, nj))",
        "    grid[i][j] = gold      # restore",
        "    return gold + nxt",
        "for each cell (i, j) with gold:",
        "    best = max(best, dfs(i, j))",
        "return best",
      ],
      code: `def get_maximum_gold(grid):
    rows, cols = len(grid), len(grid[0])
    best = 0
    def dfs(i, j):
        gold = grid[i][j]
        grid[i][j] = 0
        nxt = 0
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ni, nj = i + di, j + dj
            if 0 <= ni < rows and 0 <= nj < cols and grid[ni][nj] > 0:
                nxt = max(nxt, dfs(ni, nj))
        grid[i][j] = gold
        return gold + nxt
    for i in range(rows):
        for j in range(cols):
            if grid[i][j] > 0:
                best = max(best, dfs(i, j))
    return best`,
      steps: [
        {
          title: "Start at (2,1): gold 9, mark 0",
          body:
            "`dfs(i, j)` returns the most gold obtainable from `(i, j)` onward, including this cell. First read `gold = grid[2][1] = 9`, then overwrite the cell with 0 so the path cannot revisit it.\n\n`nxt` - the best extension - starts at 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "grid", rows: withZeros([[2, 1]]), states: { "2,1": "visited" } },
            {
              kind: "vars",
              items: [
                { name: "gold", value: "9" },
                { name: "nxt", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Only gold neighbour: (1,1) = 8",
          body:
            "Checking the four directions: (2,0) = 0, (2,2) = 0, (1,1) = 8, and (3,1) is outside. Only (1,1) is greater than 0.\n\nSo `dfs(1, 1)` is called - inside it, 8 is marked 0 and its own `nxt` starts at 0.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: withZeros([[2, 1], [1, 1]]), states: { "2,1": "visited", "1,1": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "gold = 8", state: "active" },
                { name: "dfs(2, 1)", args: "nxt = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From (1,1): (0,1) = 6 returns 6",
          body:
            "Down is (2,1), now 0 - skipped. The gold neighbours of (1,1) are (0,1) = 6, (1,2) = 7 and (1,0) = 5. Up is tried first.\n\n`dfs(0, 1)` finds no further gold, so it returns `6 + 0 = 6`. The parent computes `nxt = max(0, 6) = 6`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: withZeros([[2, 1], [1, 1], [0, 1]]), states: { "2,1": "visited", "1,1": "visited", "0,1": "visited" } },
            { kind: "calc", left: "6", op: "+", right: "0", result: "6" },
            { kind: "vars", items: [{ name: "nxt", value: "6" }] },
          ],
        },
        {
          title: "Right (1,2) = 7 → nxt = 7",
          body:
            "(0,1) was restored to 6 on its way out, so only the cells on the current path stay 0. Next is (1,2) = 7.\n\n`dfs(1, 2)` returns `7 + 0 = 7`. Compare first: `7 > 6`, so `nxt` becomes 7.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: withZeros([[2, 1], [1, 1], [1, 2]]), states: { "2,1": "visited", "1,1": "visited", "1,2": "visited", "0,1": "muted" } },
            {
              kind: "vars",
              items: [
                { name: "dfs(1, 2)", value: "7 + 0 = 7" },
                { name: "nxt", value: "max(6, 7) = 7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Left (1,0) = 5 → nxt stays 7",
          body:
            "`dfs(1, 0)` returns 5. Compare: `5 < 7`, so `nxt` keeps 7. Every child of (1,1) has now been tried.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: withZeros([[2, 1], [1, 1], [1, 0]]), states: { "2,1": "visited", "1,1": "visited", "1,0": "visited", "0,1": "muted", "1,2": "muted" } },
            {
              kind: "vars",
              items: [
                { name: "dfs(1, 0)", value: "5" },
                { name: "nxt", value: "max(7, 5) = 7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Restore 8 and return 8 + 7 = 15",
          body:
            "No more neighbours, so `grid[1][1] = 8` again and the call returns `gold + nxt = 8 + 7 = 15`.\n\nBack in `dfs(2,1)`: `nxt = max(0, 15) = 15`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: withZeros([[2, 1]]), states: { "1,1": "found", "2,1": "visited" } },
            { kind: "calc", left: "8", op: "+", right: "7", result: "15" },
            { kind: "vars", items: [{ name: "nxt (in dfs(2,1))", value: "15" }] },
          ],
        },
        {
          title: "Restore 9 and return 9 + 15 = 24",
          body: "`grid[2][1] = 9`, then return `9 + 15 = 24`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "2,1": "found" } },
            { kind: "calc", left: "9", op: "+", right: "15", result: "24" },
          ],
        },
        {
          title: "best = max(0, 24) = 24",
          body:
            "The outer scan calls `dfs` from every gold cell and keeps the maximum - no other start collects more than 24. The grid is fully restored, so the next start sees the original values.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid (restored)", rows: grid },
            { kind: "answer", label: "return", value: "24", sub: "9 + 8 + 7 · grid restored" },
          ],
        },
      ],
    },
  ],
};
