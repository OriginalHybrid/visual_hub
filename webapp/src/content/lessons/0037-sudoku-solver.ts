import type { CellState, Lesson } from "../../lib/types";

/** Canonical LeetCode puzzle - exactly one solution. */
const puzzle: string[][] = [
  ["5", "3", ".", ".", "7", ".", ".", ".", "."],
  ["6", ".", ".", "1", "9", "5", ".", ".", "."],
  [".", "9", "8", ".", ".", ".", ".", "6", "."],
  ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
  ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
  ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
  [".", "6", ".", ".", ".", ".", "2", "8", "."],
  [".", ".", ".", "4", "1", "9", ".", ".", "5"],
  [".", ".", ".", ".", "8", ".", ".", "7", "9"],
];

/** The unique solution of {@link puzzle}. */
const solved: string[][] = [
  ["5", "3", "4", "6", "7", "8", "9", "1", "2"],
  ["6", "7", "2", "1", "9", "5", "3", "4", "8"],
  ["1", "9", "8", "3", "4", "2", "5", "6", "7"],
  ["8", "5", "9", "7", "6", "1", "4", "2", "3"],
  ["4", "2", "6", "8", "5", "3", "7", "9", "1"],
  ["7", "1", "3", "9", "2", "4", "8", "5", "6"],
  ["9", "6", "1", "5", "3", "7", "2", "8", "4"],
  ["2", "8", "7", "4", "1", "9", "6", "3", "5"],
  ["3", "4", "5", "2", "8", "6", "1", "7", "9"],
];

/** A copy of the puzzle with the given cells overwritten. */
const place = (cells: [number, number, string][]): string[][] => {
  const out = puzzle.map((row) => [...row]);
  for (const [r, c, d] of cells) out[r][c] = d;
  return out;
};

/** Cell states for one row / column / box of a board. */
const markUnit = (b: string[][], kind: "row" | "col" | "box", r0: number, c0: number, state: CellState): Record<string, CellState> => {
  const out: Record<string, CellState> = {};
  for (let k = 0; k < 9; k++) {
    const r = kind === "row" ? r0 : kind === "col" ? k : 3 * Math.floor(r0 / 3) + Math.floor(k / 3);
    const c = kind === "row" ? k : kind === "col" ? c0 : 3 * Math.floor(c0 / 3) + (k % 3);
    out[`${r},${c}`] = b[r][c] === "." ? "muted" : state;
  }
  return out;
};

/** Board snapshots of the row-major search - shared by the first two approaches. */
const p1 = place([[0, 2, "1"]]);
const p2 = place([
  [0, 2, "1"],
  [0, 3, "2"],
]);
const p3 = place([
  [0, 2, "1"],
  [0, 3, "2"],
  [0, 5, "4"],
  [0, 6, "8"],
  [0, 7, "9"],
]);
const p4 = place([
  [0, 2, "1"],
  [0, 3, "2"],
  [0, 5, "4"],
  [0, 6, "8"],
  [0, 7, "."],
]);
const p5 = place([
  [0, 2, "1"],
  [0, 3, "2"],
  [0, 5, "6"],
]);

/** MRV snapshots: after 1, 2 and 10 forced placements. */
const m1 = place([[4, 4, "5"]]);
const m2 = place([
  [4, 4, "5"],
  [4, 1, "2"],
]);
const m3 = place([
  [4, 4, "5"],
  [4, 1, "2"],
  [4, 7, "9"],
  [4, 2, "6"],
  [4, 6, "7"],
  [5, 3, "9"],
  [3, 3, "7"],
  [6, 4, "3"],
  [2, 4, "4"],
  [2, 5, "2"],
]);

/** How many digits fit in each cell of the untouched puzzle. */
const optionCounts: (string | number)[][] = [
  ["-", "-", 3, 2, "-", 4, 4, 4, 3],
  ["-", 3, 3, "-", "-", "-", 4, 3, 4],
  [2, "-", "-", 2, 2, 2, 5, "-", 3],
  ["-", 3, 4, 3, "-", 3, 4, 4, "-"],
  ["-", 2, 4, "-", 1, "-", 3, 3, "-"],
  ["-", 2, 4, 2, "-", 2, 4, 3, "-"],
  [3, "-", 6, 3, 2, 1, "-", "-", 1],
  [2, 3, 3, "-", "-", "-", 2, 1, "-"],
  [3, 4, 5, 4, "-", 2, 4, "-", "-"],
];

export const sudokuSolver: Lesson = {
  question: 37,
  statement:
    "Fill the empty cells of a 9×9 Sudoku board. Every row, column and 3×3 box must contain the digits `1`-`9` exactly once. `'.'` marks an empty cell, the puzzle has exactly one solution, and you modify the board in place.",
  example: {
    input:
      'board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]',
    output:
      '[["5","3","4","6","7","8","9","1","2"],["6","7","2","1","9","5","3","4","8"],["1","9","8","3","4","2","5","6","7"],["8","5","9","7","6","1","4","2","3"],["4","2","6","8","5","3","7","9","1"],["7","1","3","9","2","4","8","5","6"],["9","6","1","5","3","7","2","8","4"],["2","8","7","4","1","9","6","3","5"],["3","4","5","2","8","6","1","7","9"]]',
    explanation: "The single solution - the function writes it into `board` and returns nothing.",
  },
  tags: ["Array", "Backtracking", "Matrix"],
  approaches: [
    {
      id: "naive-backtracking",
      name: "Naive backtracking",
      tagline: "Find the first empty cell, try 1-9, rescan the peers each time, and undo when stuck.",
      time: "O(9^(empties))",
      space: "O(empties) recursion",
      pseudocode: [
        "valid(r, c, d):",
        "    return d not in row r, column c or box of (r, c)",
        "solve():",
        "    for each cell (r, c) in row-major order:",
        "        if board[r][c] == '.':",
        "            for d in '1'..'9':",
        "                if valid(r, c, d):",
        "                    board[r][c] = d",
        "                    if solve(): return True",
        "                    board[r][c] = '.'",
        "            return False",
        "    return True",
        "solve()",
      ],
      code: `def solve_sudoku(board):
    def valid(r, c, d):
        row = board[r]
        col = [board[i][c] for i in range(9)]
        br, bc = 3 * (r // 3), 3 * (c // 3)
        box = [board[i][j] for i in range(br, br + 3) for j in range(bc, bc + 3)]
        return d not in row and d not in col and d not in box

    def solve():
        for r in range(9):
            for c in range(9):
                if board[r][c] == '.':
                    for d in '123456789':
                        if valid(r, c, d):
                            board[r][c] = d
                            if solve():
                                return True
                            board[r][c] = '.'
                    return False
        return True

    solve()`,
      steps: [
        {
          title: "First empty cell: (0,2)",
          body:
            "Backtracking fills one cell at a time: find the first dot in row-major order, try digits until one is legal, recurse, and undo if the recursion fails.\n\nThe first dot is at row 0, column 2 - that is where the first call starts.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: puzzle,
              states: { "0,2": "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "solve()", args: "first empty cell (0,2)", state: "active" }] },
          ],
        },
        {
          title: "Try d = 1: collect the peers",
          body:
            "`valid` builds the three peer groups of (0,2): row 0 = `{5,3,7}`, column 2 = `{8}`, box 0 = `{5,3,6,9,8}`.\n\nThe union is `{3,5,6,7,8,9}` - and `1` is not in it, so 1 is legal.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: puzzle,
              states: { ...markUnit(puzzle, "row", 0, 2, "visited"), ...markUnit(puzzle, "col", 0, 2, "visited"), ...markUnit(puzzle, "box", 0, 2, "compare"), "0,2": "active" },
              caption: "row, column and box of (0,2)",
            },
            {
              kind: "hash",
              label: "peers",
              entries: [
                { key: "row 0", value: "{5, 3, 7}" },
                { key: "col 2", value: "{8}" },
                { key: "box 0", value: "{5, 3, 6, 9, 8}" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "'1'" }, { name: "1 in peers", value: "no", state: "found" }] },
          ],
        },
        {
          title: "Place 1 → recurse to (0,3)",
          body:
            "`board[0][2] = '1'`, then `solve()` is called again. The new call scans from the top and finds the next dot at (0,3).\n\nThe old call stays on the stack, waiting for the answer of the new one.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p1,
              states: { "0,2": "found", "0,3": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve()", args: "first empty (0,3) · trying 1", state: "active" },
                { name: "solve()", args: "at (0,2) · placed 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0,3): d = 1 is rejected",
          body:
            "At (0,3) the row is now `{5,3,7,1}` - it contains the 1 we just placed. The row scan rejects `d = 1` immediately.\n\nThe loop moves on to `d = 2`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p1,
              states: { ...markUnit(p1, "row", 0, 3, "visited"), "0,3": "active", "0,2": "found" },
            },
            {
              kind: "hash",
              label: "peers of (0,3)",
              entries: [
                { key: "row 0", value: "{5, 3, 7, 1}", state: "found" },
                { key: "col 3", value: "{1, 8, 4}" },
                { key: "box 1", value: "{7, 1, 9, 5}" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "'1'" }, { name: "1 in row 0", value: "yes → reject", state: "found" }] },
          ],
        },
        {
          title: "(0,3): d = 2 passes → place",
          body:
            "`2` is not in row 0, not in column 3, not in box 1 - legal. Place it and recurse again; the next dot is (0,5).\n\nNotice the board now has two guesses: 1 and 2.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p2,
              states: { "0,2": "found", "0,3": "found", "0,5": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve()", args: "first empty (0,5) · trying 1", state: "active" },
                { name: "solve()", args: "at (0,3) · placed 2", state: "waiting" },
                { name: "solve()", args: "at (0,2) · placed 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The corner fills: 4, 8, 9",
          body:
            "The same loop continues: (0,5) needs 1, 2, 3 rejected before `4` fits; (0,6) rejects seven digits before `8`; (0,7) takes `9`.\n\nThe stack is six calls deep and every frame is waiting on the one above it.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p3,
              states: { "0,2": "found", "0,3": "found", "0,5": "found", "0,6": "found", "0,7": "found", "0,8": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve()", args: "at (0,8) · trying 1", state: "active" },
                { name: "solve()", args: "at (0,7) · placed 9", state: "waiting" },
                { name: "solve()", args: "at (0,6) · placed 8", state: "waiting" },
                { name: "solve()", args: "at (0,5) · placed 4", state: "waiting" },
                { name: "solve()", args: "at (0,3) · placed 2", state: "waiting" },
                { name: "solve()", args: "at (0,2) · placed 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0,8): nothing fits → False",
          body:
            "Row 0 is missing only `6` - the other eight digits are already there. But column 8 contains `6` and box 2 contains `6` too, so `6` is rejected as well.\n\nAll nine digits failed, so the loop ends and this call returns `False`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p3,
              states: { ...markUnit(p3, "row", 0, 8, "visited"), ...markUnit(p3, "col", 0, 8, "compare"), ...markUnit(p3, "box", 0, 8, "compare"), "0,8": "active" },
            },
            {
              kind: "hash",
              label: "peers of (0,8)",
              entries: [
                { key: "row 0", value: "{5, 3, 7, 1, 2, 4, 8, 9}" },
                { key: "col 8", value: "{6}", state: "found" },
                { key: "box 2", value: "{6}", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve()", args: "at (0,8) · no digit fits", state: "returning" },
                { name: "solve()", args: "at (0,7) · waiting", state: "waiting" },
                { name: "solve()", args: "at (0,6) · waiting", state: "waiting" },
                { name: "solve()", args: "at (0,5) · waiting", state: "waiting" },
                { name: "solve()", args: "at (0,3) · waiting", state: "waiting" },
                { name: "solve()", args: "at (0,2) · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: undo (0,7) = 9",
          body:
            "`False` bubbles to the caller. The frame at (0,7) resumes right after its recursive call and runs `board[0][7] = '.'` - the 9 disappears.\n\nThen its digit loop is exhausted too (9 was the last), so it returns `False` as well.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p4,
              states: { "0,7": "out", "0,8": "muted" },
              caption: "the 9 is removed - cell (0,7) is empty again",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve()", args: "at (0,7) · 9 undone, loop exhausted", state: "returning" },
                { name: "solve()", args: "at (0,6) · waiting", state: "waiting" },
                { name: "solve()", args: "at (0,5) · waiting", state: "waiting" },
                { name: "solve()", args: "at (0,3) · waiting", state: "waiting" },
                { name: "solve()", args: "at (0,2) · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The corner collapses",
          body:
            "The same undo repeats: (0,6) removes 8, tries 9, fails again at (0,7), removes 9; (0,5) removes 4, rejects 5, and finally places `6`.\n\nThree levels of guesses were wiped out by one dead end - that is the *back* in backtracking.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p5,
              states: { "0,2": "found", "0,3": "found", "0,5": "found", "0,6": "active", "0,7": "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve()", args: "at (0,6) · trying 1", state: "active" },
                { name: "solve()", args: "at (0,5) · placed 6", state: "waiting" },
                { name: "solve()", args: "at (0,3) · placed 2", state: "waiting" },
                { name: "solve()", args: "at (0,2) · placed 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Eventually the board is full",
          body:
            "The search keeps placing and undoing until a call finds no dot left - then it returns `True`, and every waiting frame passes that `True` up without undoing anything.\n\nOn this puzzle the naive order needed 4209 calls, with long stretches of blind rescanning.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "board (final)",
              rows: solved,
              states: Object.fromEntries(solved.flatMap((row, r) => row.map((_, c) => [`${r},${c}`, "found" as CellState]))),
            },
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "solve()", args: "no empty cell → True", state: "returning" },
                { name: "solve()", args: "True", state: "returning" },
                { name: "solve()", args: "True", state: "returning" },
              ],
            },
            { kind: "answer", label: "done", value: "board solved", sub: "modified in place - no return value" },
          ],
        },
      ],
    },
    {
      id: "bitmask-backtracking",
      name: "Backtracking + bitmask",
      tagline: "Keep one 9-bit mask per unit so each legality test is a single AND.",
      time: "O(9^(empties)) worst case",
      space: "O(empties) recursion",
      pseudocode: [
        "rows, cols, boxes = bitmasks of the givens",
        "empties = all empty cells in row-major order",
        "solve(k):",
        "    if k == len(empties): return True",
        "    r, c = empties[k]",
        "    b = (r // 3) * 3 + c // 3",
        "    for d in 1..9:",
        "        bit = 1 << d",
        "        if rows[r] & bit or cols[c] & bit or boxes[b] & bit: continue",
        "        board[r][c] = str(d)",
        "        update the three masks with |=",
        "        if solve(k + 1): return True",
        "        board[r][c] = '.'; restore the masks with ^=",
        "    return False",
      ],
      code: `def solve_sudoku(board):
    rows, cols, boxes = [0] * 9, [0] * 9, [0] * 9
    for r in range(9):
        for c in range(9):
            if board[r][c] != '.':
                bit = 1 << int(board[r][c])
                rows[r] |= bit; cols[c] |= bit; boxes[r // 3 * 3 + c // 3] |= bit
    empties = [(r, c) for r in range(9) for c in range(9) if board[r][c] == '.']

    def solve(k):
        if k == len(empties):
            return True
        r, c = empties[k]
        b = r // 3 * 3 + c // 3
        for d in range(1, 10):
            bit = 1 << d
            if rows[r] & bit or cols[c] & bit or boxes[b] & bit:
                continue
            board[r][c] = str(d)
            rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit
            if solve(k + 1):
                return True
            board[r][c] = '.'
            rows[r] ^= bit; cols[c] ^= bit; boxes[b] ^= bit
        return False

    solve(0)`,
      steps: [
        {
          title: "Masks instead of scanning",
          body:
            "The naive version rebuilds `row`, `col` and `box` for every digit it tries. Here each unit is one integer: bit `d` set means digit `d` is already used.\n\nAfter reading the givens: `rows[0] = 168`, `cols[0] = 496`, `boxes[0] = 872`, and there are 51 empty cells to fill.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: puzzle,
              states: Object.fromEntries(puzzle.flatMap((row, r) => row.flatMap((v, c) => (v === "." ? [] : [[`${r},${c}`, "visited" as CellState]])))),
            },
            {
              kind: "hash",
              label: "masks after reading the givens",
              entries: [
                { key: "rows[0]", value: "168 = 0b0010101000" },
                { key: "cols[0]", value: "496 = 0b0111110000" },
                { key: "boxes[0]", value: "872 = 0b1101101000" },
              ],
            },
            { kind: "vars", items: [{ name: "empties", value: "51" }] },
          ],
        },
        {
          title: "The empty cells, in order",
          body:
            "`empties` is a flat list of the dots in row-major order, so `k` is both the recursion depth and the index of the cell being filled.\n\n`empties[0] = (0,2)`, `empties[1] = (0,3)`, `empties[2] = (0,5)`, and so on.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "empties",
              values: ["(0,2)", "(0,3)", "(0,5)", "(0,6)", "(0,7)", "(0,8)", "(1,1)", "(1,2)", "(1,6)", "…"],
              pointers: [{ name: "k", index: 0 }],
              states: { 0: "active" },
              caption: "51 cells in total",
            },
          ],
        },
        {
          title: "k = 0: used = 1000",
          body:
            "For (0,2) the three masks are `rows[0] = 168`, `cols[2] = 256`, `boxes[0] = 872`. OR them together to get everything this cell cannot be: `used = 1000 = 0b1111101000`.\n\nThe bits 3, 5, 6, 7, 8, 9 are set - only 1, 2 and 4 are missing.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: puzzle,
              states: { ...markUnit(puzzle, "row", 0, 2, "visited"), ...markUnit(puzzle, "col", 0, 2, "visited"), ...markUnit(puzzle, "box", 0, 2, "compare"), "0,2": "active" },
            },
            {
              kind: "hash",
              label: "masks for (0,2)",
              entries: [
                { key: "rows[0]", value: "168 = 0b0010101000" },
                { key: "cols[2]", value: "256 = 0b0100000000" },
                { key: "boxes[0]", value: "872 = 0b1101101000" },
                { key: "used = or", value: "1000 = 0b1111101000", state: "active" },
              ],
            },
          ],
        },
        {
          title: "d = 1: 1000 & 2 = 0 → place",
          body:
            "`bit = 1 << 1 = 2`. The test `1000 & 2 = 0` misses, so 1 is legal. Set the bit in all three masks: `rows[0] = 170`, `cols[2] = 258`, `boxes[0] = 874`.\n\nThen recurse with `k = 1`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p1,
              states: { "0,2": "found", "0,3": "active" },
            },
            { kind: "calc", label: "used & bit", left: "1000", op: "&", right: "2", result: "0", verdict: "match", verdictText: "free → place 1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(k=1)", args: "cell (0,3)", state: "active" },
                { name: "solve(k=0)", args: "placed 1 at (0,2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 1: used = 954, try 1 then 2",
          body:
            "At (0,3): `used = 954 = 0b1110111010`. Testing `1`: `954 & 2 = 2` - non-zero, so 1 is already in a peer. Testing `2`: `954 & 4 = 0` - free.\n\nOne AND answers what the naive version answered with three list scans.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p1,
              states: { ...markUnit(p1, "row", 0, 3, "visited"), "0,3": "active", "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "used", value: "954 = 0b1110111010" },
                { name: "bit for 1", value: "2" },
                { name: "954 & 2", value: "2 → blocked", state: "muted" },
                { name: "954 & 4", value: "0 → free", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Place 2 → k = 2",
          body:
            "`board[0][3] = '2'` and the masks become `rows[0] = 174`, `cols[3] = 278`, `boxes[1] = 678`.\n\nThe next empty cell is (0,5), so the stack grows again.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p2,
              states: { "0,2": "found", "0,3": "found", "0,5": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(k=2)", args: "cell (0,5)", state: "active" },
                { name: "solve(k=1)", args: "placed 2 at (0,3)", state: "waiting" },
                { name: "solve(k=0)", args: "placed 1 at (0,2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0,8): used = 1022 → no digit",
          body:
            "Deeper in, the masks have grown: at (0,8) `used = 1022 = 0b1111111110` - every bit from 1 to 9 is set, so all nine digits hit the `continue`.\n\nThe loop ends and the call returns `False`.",
          pseudoLine: 14,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p3,
              states: { ...markUnit(p3, "row", 0, 8, "visited"), ...markUnit(p3, "col", 0, 8, "compare"), ...markUnit(p3, "box", 0, 8, "compare"), "0,8": "active" },
            },
            {
              kind: "hash",
              label: "mask for (0,8)",
              entries: [{ key: "used", value: "1022 = 0b1111111110", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(k=5)", args: "cell (0,8) · used 1022", state: "returning" },
                { name: "solve(k=4)", args: "cell (0,7)", state: "waiting" },
                { name: "solve(k=3)", args: "cell (0,6)", state: "waiting" },
                { name: "solve(k=2)", args: "cell (0,5)", state: "waiting" },
                { name: "solve(k=1)", args: "cell (0,3)", state: "waiting" },
                { name: "solve(k=0)", args: "cell (0,2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Undo 9 at (0,7)",
          body:
            "The caller at (0,7) resumes after its recursive call: `board[0][7] = '.'` and the three masks are restored with XOR - `rows[0] ^= 512` removes exactly the bit that was added.\n\nXOR is its own inverse, which is why undo is one line.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p4,
              states: { "0,7": "out", "0,8": "muted" },
            },
            {
              kind: "hash",
              label: "rows[0]",
              entries: [
                { key: "before undo", value: "958 = 0b1110111110" },
                { key: "after ^ 512", value: "446 = 0b0110111110", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The corner collapses",
          body:
            "At (0,7) no digit is left, so it returns `False`; (0,6) undoes 8, tries 9, fails again, undoes 9; (0,5) undoes 4, rejects 5 (`686 & 32 = 32`), and accepts 6 (`686 & 64 = 0`).\n\nSame search as the naive version - only the legality test got cheaper.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: p5,
              states: { "0,2": "found", "0,3": "found", "0,5": "found", "0,6": "active", "0,7": "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(k=3)", args: "cell (0,6) · trying 1", state: "active" },
                { name: "solve(k=2)", args: "placed 6 at (0,5)", state: "waiting" },
                { name: "solve(k=1)", args: "placed 2 at (0,3)", state: "waiting" },
                { name: "solve(k=0)", args: "placed 1 at (0,2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Fill the board → True",
          body:
            "When `k` reaches 51 every empty cell is filled, the base case returns `True`, and the whole stack unwinds with the solved board in place.\n\nThe masks are only bookkeeping - the answer lives in `board`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board (final)",
              rows: solved,
              states: Object.fromEntries(solved.flatMap((row, r) => row.map((_, c) => [`${r},${c}`, "found" as CellState]))),
            },
            { kind: "answer", label: "done", value: "board solved", sub: "O(1) legality test per digit" },
          ],
        },
      ],
    },
    {
      id: "mrv",
      name: "Bitmask + MRV",
      tagline: "Same masks, but always fill the empty cell with the fewest options first.",
      time: "O(9^(empties)) worst case, far fewer branches",
      space: "O(empties) recursion",
      pseudocode: [
        "rows, cols, boxes = bitmasks filled from the givens",
        "options(r, c) = digits d whose bit is missing from all three masks",
        "solve():",
        "    cells = every empty cell",
        "    if cells is empty: return True",
        "    pick (r, c) with the fewest options        # MRV",
        "    for d in options(r, c):",
        "        place d and update the three masks",
        "        if solve(): return True",
        "        undo d and restore the masks",
        "    return False",
      ],
      code: `def solve_sudoku(board):
    rows, cols, boxes = [0] * 9, [0] * 9, [0] * 9
    for r in range(9):
        for c in range(9):
            if board[r][c] != '.':
                bit = 1 << int(board[r][c])
                rows[r] |= bit; cols[c] |= bit; boxes[r // 3 * 3 + c // 3] |= bit

    def options(r, c):
        used = rows[r] | cols[c] | boxes[r // 3 * 3 + c // 3]
        return [d for d in range(1, 10) if not used & (1 << d)]

    def solve():
        cells = [(r, c) for r in range(9) for c in range(9) if board[r][c] == '.']
        if not cells:
            return True
        r, c = min(cells, key=lambda rc: len(options(*rc)))
        b = r // 3 * 3 + c // 3
        for d in options(r, c):
            bit = 1 << d
            board[r][c] = str(d)
            rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit
            if solve():
                return True
            board[r][c] = '.'
            rows[r] ^= bit; cols[c] ^= bit; boxes[b] ^= bit
        return False

    solve()`,
      steps: [
        {
          title: "Same masks, different question",
          body:
            "The masks from the previous approach stay exactly as they are. What changes is *which* empty cell we fill next.\n\nRow-major order can wander into a cell with nine candidates while a forced cell waits elsewhere. MRV - minimum remaining values - always picks the cell with the fewest options.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: puzzle,
              states: Object.fromEntries(puzzle.flatMap((row, r) => row.flatMap((v, c) => (v === "." ? [] : [[`${r},${c}`, "visited" as CellState]])))),
            },
            {
              kind: "hash",
              label: "masks after reading the givens",
              entries: [
                { key: "rows[4]", value: "282 = 0b0100011010" },
                { key: "cols[4]", value: "966 = 0b1111000110" },
                { key: "boxes[4]", value: "332 = 0b0101001100" },
              ],
            },
          ],
        },
        {
          title: "Count options for every empty cell",
          body:
            "For each dot, `options` ORs its three masks and counts the missing bits. The matrix shows the counts: most cells have 2-4, the worst has 6, and `(4,4)` has just **1**.\n\n`min` returns the first cell with the smallest count - the center cell.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "options per cell",
              rows: optionCounts,
              states: { "4,4": "active", "6,2": "compare" },
              caption: "numbers = how many digits fit · - = already filled",
            },
            {
              kind: "vars",
              items: [
                { name: "fewest", value: "1 option", state: "found" },
                { name: "chosen", value: "(4,4)" },
                { name: "most", value: "6 options at (6,2)" },
              ],
            },
          ],
        },
        {
          title: "(4,4): only 5 is missing",
          body:
            "`used = rows[4] | cols[4] | boxes[4] = 990 = 0b1111011110`. Every bit except 5 is set, so `options(4,4) = [5]` - one digit, no choice to make.\n\nPlace it: the masks gain bit 5.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: m1,
              states: { ...markUnit(m1, "row", 4, 4, "visited"), ...markUnit(m1, "col", 4, 4, "visited"), ...markUnit(m1, "box", 4, 4, "compare"), "4,4": "active" },
            },
            {
              kind: "hash",
              label: "masks for (4,4)",
              entries: [
                { key: "rows[4]", value: "282 = 0b0100011010" },
                { key: "cols[4]", value: "966 = 0b1111000110" },
                { key: "boxes[4]", value: "332 = 0b0101001100" },
                { key: "used = or", value: "990 = 0b1111011110", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "options", value: "[5] → place 5", state: "found" }] },
          ],
        },
        {
          title: "Next pick: (4,1), again forced",
          body:
            "After placing 5, `used` at (4,1) is `1018 = 0b1111111010` - only bit 2 is missing, so `options = [2]`.\n\nOne placement created another forced cell; the board keeps handing us singletons.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: m2,
              states: { "4,4": "found", ...markUnit(m2, "row", 4, 1, "visited"), ...markUnit(m2, "col", 1, 1, "visited"), ...markUnit(m2, "box", 4, 1, "compare"), "4,1": "active" },
            },
            {
              kind: "hash",
              label: "masks for (4,1)",
              entries: [
                { key: "rows[4]", value: "314 = 0b0100111010" },
                { key: "cols[1]", value: "584 = 0b1001001000" },
                { key: "boxes[3]", value: "400 = 0b0110010000" },
                { key: "used = or", value: "1018 = 0b1111111010", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve()", args: "→ (4,1) · options [2]", state: "active" },
                { name: "solve()", args: "→ (4,4) · placed 5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Ten forced placements",
          body:
            "The cascade continues: `(4,7)=9`, `(4,2)=6`, `(4,6)=7`, `(5,3)=9`, `(3,3)=7`, `(6,4)=3`, `(2,4)=4`, `(2,5)=2`.\n\nRow 4 is almost complete, and each step narrowed the next cell down to a single digit before we ever looked at it.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: m3,
              states: Object.fromEntries([[4, 4], [4, 1], [4, 7], [4, 2], [4, 6], [5, 3], [3, 3], [6, 4], [2, 4], [2, 5]].map(([r, c]) => [`${r},${c}`, "found" as CellState])),
            },
            { kind: "vars", items: [{ name: "placements", value: "10" }, { name: "backtracks", value: "0", state: "found" }] },
          ],
        },
        {
          title: "52 calls, zero undos",
          body:
            "On this puzzle every pick is a singleton, so `solve` runs 51 placements and then hits the base case - 52 calls in total. The same code would branch normally on a harder board: `for d in options` tries each digit and the `^=` lines undo the ones that fail.\n\nWith no cell ever forced to guess, the frames only ever grow.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack (top and bottom)",
              frames: [
                { name: "solve()", args: "no empty cell → True", state: "returning" },
                { name: "solve()", args: "51st placement", state: "waiting" },
                { name: "solve()", args: "… 49 more frames", state: "waiting" },
                { name: "solve()", args: "→ (4,4) · placed 5", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "naive calls", value: "4209", state: "muted" },
                { name: "MRV calls", value: "52", state: "found" },
                { name: "undos", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the solved board",
          body:
            "All 81 cells are filled and every unit holds 1-9 exactly once. Choosing the most constrained cell first turned a 4209-call search into a 52-call walk.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board (final)",
              rows: solved,
              states: Object.fromEntries(solved.flatMap((row, r) => row.map((_, c) => [`${r},${c}`, "found" as CellState]))),
            },
            { kind: "answer", label: "done", value: "board solved", sub: "modified in place - no return value" },
          ],
        },
      ],
    },
  ],
};
