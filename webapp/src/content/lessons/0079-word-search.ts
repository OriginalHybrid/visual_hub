import type { Lesson } from "../../lib/types";

/** Canonical LeetCode board. */
const board: string[][] = [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];

/** A copy of the board with some cells overwritten. */
const withMarks = (marks: [number, number, string][]): string[][] => {
  const out = board.map((row) => [...row]);
  for (const [r, c, ch] of marks) out[r][c] = ch;
  return out;
};

/** A visited grid with the given cells set to T. */
const visitedGrid = (cells: [number, number][]): string[][] => {
  const out = board.map((row) => row.map(() => "F"));
  for (const [r, c] of cells) out[r][c] = "T";
  return out;
};

export const wordSearch: Lesson = {
  question: 79,
  statement:
    "Given an `m × n` grid of characters `board` and a string `word`, return `true` if `word` can be traced through horizontally or vertically adjacent cells. The same cell may not be used twice in one path.",
  example: {
    input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
    output: "true",
    explanation: "A(0,0) → B(0,1) → C(0,2) → C(1,2) → E(2,2) → D(2,1).",
  },
  tags: ["Array", "String", "Backtracking", "Matrix"],
  approaches: [
    {
      id: "dfs-visited",
      name: "DFS + visited matrix",
      tagline: "From every cell, walk the word in all four directions and keep a grid of cells already used.",
      time: "O(m · n · 3ᴸ)",
      space: "O(m · n + L)",
      pseudocode: [
        "rows, cols = len(board), len(board[0])",
        "visited = [[False] * cols for _ in range(rows)]",
        "for i in range(rows):",
        "    for j in range(cols):",
        "        if dfs(i, j, 0): return True",
        "return False",
        "",
        "dfs(i, j, k):",
        "    if k == len(word): return True",
        "    if (i, j) is off the board: return False",
        "    if visited[i][j] or board[i][j] != word[k]: return False",
        "    visited[i][j] = True",
        "    for (di, dj) in ((1,0), (-1,0), (0,1), (0,-1)):",
        "        if dfs(i + di, j + dj, k + 1): return True",
        "    visited[i][j] = False",
        "    return False",
      ],
      code: `def exist(board, word):
    rows, cols = len(board), len(board[0])
    visited = [[False] * cols for _ in range(rows)]

    def dfs(i, j, k):
        if k == len(word):
            return True
        if i < 0 or i >= rows or j < 0 or j >= cols:
            return False
        if visited[i][j] or board[i][j] != word[k]:
            return False
        visited[i][j] = True
        found = (dfs(i+1, j, k+1) or dfs(i-1, j, k+1)
                 or dfs(i, j+1, k+1) or dfs(i, j-1, k+1))
        visited[i][j] = False
        return found

    return any(dfs(i, j, 0) for i in range(rows) for j in range(cols))`,
      steps: [
        {
          title: "First start cell: (0,0) is 'A'",
          body:
            "The scan tries every cell as the start of the word. For (0,0): `board[0][0] = 'A'` and `word[0] = 'A'` - they match, so `dfs(0, 0, 0)` is called.\n\nIf they differed, the scan would simply move to the next cell.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "active" } },
            {
              kind: "hash",
              label: "start check",
              entries: [
                { key: "board[0][0]", value: "'A'" },
                { key: "word[0]", value: "'A'", state: "found" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0, k=0)", args: "'A' = 'A'", state: "active" }] },
          ],
        },
        {
          title: "Mark (0,0) as visited",
          body:
            "Before exploring, the cell is flagged in `visited` so no later call on this path may reuse it.\n\n`visited[0][0] = True` - the second matrix mirrors the board.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "visited" } },
            { kind: "matrix", label: "visited", rows: visitedGrid([[0, 0]]), states: { "0,0": "visited" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0, k=0)", args: "marked (0,0)", state: "active" }] },
          ],
        },
        {
          title: "Neighbour (1,0): 'S' ≠ 'B'",
          body:
            "Neighbours are tried down, up, right, left. Down is (1,0): it is on the board, so the character check runs - `board[1][0] = 'S'` but `word[1] = 'B'`.\n\nMismatch → this branch returns False immediately, (1,0) is never marked.",
          pseudoLine: 11,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "visited", "1,0": "compare" } },
            {
              kind: "hash",
              label: "check (1,0)",
              entries: [
                { key: "(1,0) holds", value: "'S'" },
                { key: "word[1]", value: "'B'", state: "found" },
                { key: "verdict", value: "no match", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(0,1) holds 'B' = word[1]",
          body:
            "Up is off the board, so the scan tries right: `board[0][1] = 'B'` equals `word[1] = 'B'`.\n\nThe check passes and `dfs(0, 1, 1)` starts; the parent frame waits for its result.",
          pseudoLine: 11,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "visited", "0,1": "active" } },
            {
              kind: "hash",
              label: "check (0,1)",
              entries: [
                { key: "(0,1) holds", value: "'B'" },
                { key: "word[1]", value: "'B'", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1, k=1)", args: "matching 'B'", state: "active" },
                { name: "dfs(0, 0, k=0)", args: "waiting on (0,1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Mark (0,1), look right: 'C'",
          body:
            "`visited[0][1] = True`, then the neighbours of (0,1) are tested. (0,2) holds `'C'`, exactly `word[2]`.\n\nTwo cells are marked now - the path is A → B → C.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "visited", "0,1": "visited", "0,2": "active" } },
            { kind: "matrix", label: "visited", rows: visitedGrid([[0, 0], [0, 1]]), states: { "0,0": "visited", "0,1": "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 2, k=2)", args: "matching 'C'", state: "active" },
                { name: "dfs(0, 1, k=1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0, k=0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0,2) → down to (1,2): 'C' = word[3]",
          body:
            "From (0,2), down is tried first: `board[1][2] = 'C'` equals `word[3] = 'C'`.\n\nNotice (0,3) holds `'E'` - it would be tested later, but the `or` short-circuits as soon as down succeeds.",
          pseudoLine: 14,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,2": "active" } },
            {
              kind: "hash",
              label: "check (1,2)",
              entries: [
                { key: "(1,2) holds", value: "'C'" },
                { key: "word[3]", value: "'C'", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 2, k=3)", args: "matching 'C'", state: "active" },
                { name: "dfs(0, 2, k=2)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 1, k=1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(1,2) → down to (2,2): 'E' = word[4]",
          body:
            "Again down first: `board[2][2] = 'E'` equals `word[4] = 'E'`. The path is A → B → C → C → E.\n\n(0,2) is visited, so going back up is rejected by the visited check.",
          pseudoLine: 14,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,2": "visited", "2,2": "active" } },
            { kind: "matrix", label: "visited", rows: visitedGrid([[0, 0], [0, 1], [0, 2], [1, 2]]), states: { "1,2": "visited", "2,2": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2, k=4)", args: "matching 'E'", state: "active" },
                { name: "dfs(1, 2, k=3)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 2, k=2)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From (2,2): test 'D' candidates",
          body:
            "Down is off the board, up is visited. Right is (2,3): `board[2,3] = 'E'` but `word[5] = 'D'` → rejected.\n\nLeft is (2,1): `board[2,1] = 'D'` equals `word[5] = 'D'` → descend.",
          pseudoLine: 11,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "2,2": "visited", "2,3": "compare", "2,1": "active" } },
            {
              kind: "hash",
              label: "neighbours of (2,2)",
              entries: [
                { key: "(1,2)", value: "visited → skip", state: "muted" },
                { key: "(2,3)", value: "'E' ≠ 'D'", state: "muted" },
                { key: "(2,1)", value: "'D' = 'D'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mark (2,1), recurse with k = 6",
          body:
            "`visited[2][1] = True` and the next call is made with `k = 6`, one past the last index of the 6-letter word.\n\nThe direction order gives down (3,1) first - a cell outside the board.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "2,1": "visited", "2,2": "visited" } },
            { kind: "matrix", label: "visited", rows: visitedGrid([[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1]]), states: { "2,1": "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1, k=6)", args: "k = len(word)", state: "active" },
                { name: "dfs(2, 1, k=5)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 2, k=4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 6 = len(word) → True",
          body:
            "The very first check is `k == len(word)`: `6 == 6` → true, so the call returns True without even looking at (3,1).\n\nThat True travels back through every `or`, so no other neighbour is tried.",
          pseudoLine: 9,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "k", value: "6" }, { name: "len(word)", value: "6" }, { name: "k == len", value: "true", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1, k=6)", args: "returning True", state: "returning" },
                { name: "dfs(2, 1, k=5)", args: "gets True", state: "returning" },
                { name: "dfs(2, 2, k=4)", args: "gets True", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Unwind: every cell is unmarked",
          body:
            "Before returning, each frame runs `visited[i][j] = False`. The visited grid ends all False - important, because the next start cell may need these letters.\n\nThe first start already succeeded, so the answer is `true`.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,2": "found", "2,2": "found", "2,1": "found" } },
            { kind: "matrix", label: "visited (after unwind)", rows: visitedGrid([]) },
            { kind: "answer", label: "return", value: "true", sub: '"ABCCED" traced from (0,0)' },
          ],
        },
      ],
    },
    {
      id: "dfs-in-place",
      name: "DFS with in-place marking",
      tagline: "Drop the visited grid: overwrite each used cell with '#' and write the letter back when the call returns.",
      time: "O(m · n · 3ᴸ)",
      space: "O(L) recursion only",
      pseudocode: [
        "rows, cols = len(board), len(board[0])",
        "",
        "dfs(i, j, k):",
        "    if k == len(word): return True",
        "    if (i, j) is off the board: return False",
        "    if board[i][j] != word[k]: return False",
        "    saved = board[i][j]",
        "    board[i][j] = '#'          # mark used",
        "    for each neighbour (ni, nj):",
        "        if dfs(ni, nj, k + 1): return True",
        "    board[i][j] = saved        # restore",
        "    return False",
        "",
        "for i, j in every cell:",
        "    if dfs(i, j, 0): return True",
        "return False",
      ],
      code: `def exist(board, word):
    rows, cols = len(board), len(board[0])

    def dfs(i, j, k):
        if k == len(word):
            return True
        if i < 0 or i >= rows or j < 0 or j >= cols:
            return False
        if board[i][j] != word[k]:
            return False
        saved = board[i][j]
        board[i][j] = '#'
        found = (dfs(i+1, j, k+1) or dfs(i-1, j, k+1)
                 or dfs(i, j+1, k+1) or dfs(i, j-1, k+1))
        board[i][j] = saved
        return found

    for i in range(rows):
        for j in range(cols):
            if dfs(i, j, 0):
                return True
    return False`,
      steps: [
        {
          title: "Start scan: (0,0) 'A' = word[0]",
          body:
            "Same outer scan - every cell is a potential start. At (0,0) the characters match, so the DFS begins.\n\nThe difference from the previous approach: there is no `visited` grid at all.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "active" } },
            { kind: "vars", items: [{ name: "board[0][0]", value: "'A'" }, { name: "word[0]", value: "'A'", state: "found" }, { name: "visited grid", value: "none", state: "muted" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0, k=0)", args: "'A' = 'A'", state: "active" }] },
          ],
        },
        {
          title: "Mark (0,0) with '#'",
          body:
            "Save the letter, then overwrite the cell with `'#'`. Any later call that steps on (0,0) will read `'#'` and fail the character check - the mark *is* the visited check.\n\n`saved = 'A'` is kept on the stack for the restore.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"]]), states: { "0,0": "visited" } },
            { kind: "vars", items: [{ name: "saved", value: "'A'" }, { name: "board[0][0]", value: "'#'", state: "active" }] },
          ],
        },
        {
          title: "(1,0) is 'S', not 'B'",
          body:
            "Down first: `board[1][0] = 'S'` versus `word[1] = 'B'` → mismatch, this branch returns False.\n\nThe cell was never modified, so nothing needs restoring here.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"]]), states: { "0,0": "visited", "1,0": "compare" } },
            {
              kind: "hash",
              label: "check (1,0)",
              entries: [
                { key: "board[1][0]", value: "'S'" },
                { key: "word[1]", value: "'B'", state: "found" },
                { key: "verdict", value: "no match", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(0,1) is 'B' = word[1] → descend",
          body: "Up is off the board; right is (0,1) with `'B'`, exactly `word[1]`. A new frame starts there.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"]]), states: { "0,0": "visited", "0,1": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1, k=1)", args: "matching 'B'", state: "active" },
                { name: "dfs(0, 0, k=0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Mark (0,1) too",
          body: "Now two cells are overwritten. The board itself records the path - no auxiliary matrix is allocated.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"], [0, 1, "#"]]), states: { "0,0": "visited", "0,1": "visited" } },
            { kind: "vars", items: [{ name: "marks", value: "2" }, { name: "extra space", value: "O(L) stack", state: "muted" }] },
          ],
        },
        {
          title: "(0,2) is 'C' = word[2] → descend",
          body: "Right from (0,1): `board[0][2] = 'C'` equals `word[2]`. The path keeps growing.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"], [0, 1, "#"]]), states: { "0,0": "visited", "0,1": "visited", "0,2": "active" } },
            { kind: "hash", label: "check (0,2)", entries: [{ key: "board[0][2]", value: "'C'" }, { key: "word[2]", value: "'C'", state: "found" }] },
          ],
        },
        {
          title: "(1,2) is 'C' = word[3] → descend",
          body: "Down from (0,2): `'C'` matches `word[3]`. This is the same character as the previous cell, but a different cell - allowed.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"], [0, 1, "#"], [0, 2, "#"]]), states: { "0,2": "visited", "1,2": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 2, k=3)", args: "matching 'C'", state: "active" },
                { name: "dfs(0, 2, k=2)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 1, k=1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(2,2) is 'E' = word[4] → descend",
          body: "Down again: `'E'` equals `word[4]`. Five cells are on the path, four of them marked `'#'`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"], [0, 1, "#"], [0, 2, "#"], [1, 2, "#"]]), states: { "1,2": "visited", "2,2": "active" } },
            { kind: "vars", items: [{ name: "k", value: "4" }, { name: "word[k]", value: "'E'", state: "found" }] },
          ],
        },
        {
          title: "From (2,2): '#' and 'E', then 'D'",
          body:
            "Up is (1,2), now `'#'` → the character check rejects it, exactly like a visited flag. Right is (2,3) `'E'`, but `word[5] = 'D'` → rejected too.\n\nLeft is (2,1) `'D'` = `word[5]` → descend.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"], [0, 1, "#"], [0, 2, "#"], [1, 2, "#"], [2, 2, "#"]]), states: { "2,2": "visited", "2,3": "compare", "2,1": "active" } },
            {
              kind: "hash",
              label: "neighbours of (2,2)",
              entries: [
                { key: "(1,2)", value: "'#' - used", state: "muted" },
                { key: "(2,3)", value: "'E' ≠ 'D'", state: "muted" },
                { key: "(2,1)", value: "'D' = 'D'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mark (2,1); k = 6 → True",
          body:
            "The last letter is marked and a call is made with `k = 6`. Its first check `k == len(word)` succeeds, so it returns True - even though the first direction, (3,1), is off the board.\n\nThat True propagates through every `or`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "board", rows: withMarks([[0, 0, "#"], [0, 1, "#"], [0, 2, "#"], [1, 2, "#"], [2, 2, "#"], [2, 1, "#"]]), states: { "2,1": "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1, k=6)", args: "k = len(word) → True", state: "returning" },
                { name: "dfs(2, 1, k=5)", args: "gets True", state: "returning" },
                { name: "dfs(2, 2, k=4)", args: "gets True", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Restore the board on the way out",
          body:
            "Every frame writes `board[i][j] = saved` before returning, so all the `'#'` marks disappear and the board ends exactly as it started.\n\nThat is why the next start cell still sees the original letters. The scan returns `true` on the first success.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "board (restored)", rows: board, states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,2": "found", "2,2": "found", "2,1": "found" } },
            { kind: "answer", label: "return", value: "true", sub: "no visited matrix · O(L) extra space" },
          ],
        },
      ],
    },
  ],
};
