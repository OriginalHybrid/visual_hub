import type { Lesson } from "../../lib/types";

export const nQueens: Lesson = {
  question: 51,
  statement:
    "The n-queens puzzle asks you to place `n` queens on an `n × n` chessboard so that no two queens attack each other - no shared row, column or diagonal. Given `n`, return every distinct solution, each rendered as a list of strings where `'Q'` marks a queen and `'.'` an empty cell.",
  example: {
    input: "n = 4",
    output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]',
    explanation: "Two distinct boards - the second is the mirror of the first.",
  },
  tags: ["Array", "Backtracking"],
  approaches: [
    {
      id: "all-placements",
      name: "All placements, then validate",
      tagline: "One queen per row in every possible column, keep only the boards where nothing attacks.",
      time: "O(nⁿ · n²)",
      space: "O(n) + output",
      pseudocode: [
        "for cols in product(range(n), repeat=n):",
        "    if any pair r < c shares a column or a diagonal:",
        "        continue",
        "    results.append(build_board(cols))",
        "return results",
      ],
      code: `from itertools import product
def solve_n_queens(n):
    results = []
    for cols in product(range(n), repeat=n):
        if any(cols[r] == cols[c] or abs(cols[r] - cols[c]) == c - r
               for r in range(n) for c in range(r + 1, n)):
            continue
        results.append(["." * cols[r] + "Q" + "." * (n - 1 - cols[r])
                        for r in range(n)])
    return results`,
      steps: [
        {
          title: "One queen per row: 4⁴ = 256 boards",
          body:
            "The most literal idea: describe a board by a tuple `cols` where `cols[r]` is the column of the queen in row `r`. Rows are then unique by construction - only columns and diagonals can still clash.\n\nFor `n = 4` each of the 4 rows picks one of 4 columns, so there are `4⁴ = 256` candidate tuples. Most are nonsense.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "candidates",
              left: "4",
              op: "^",
              right: "4",
              result: "256",
              verdictText: "n rows, n choices each",
            },
            {
              kind: "matrix",
              label: "empty 4 × 4 board",
              rows: [
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              caption: "rows 0-3 top to bottom, columns 0-3 left to right",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "cols = (0,0,0,0): column clash",
          body:
            "Take the very first tuple. Queens sit at (0,0), (1,0), (2,0), (3,0) - all in column 0, attacking each other vertically.\n\nThe first pair checked is `r = 0, c = 1`: `cols[0] == cols[1]` is `0 == 0` → clash, so the whole tuple is discarded.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board for (0,0,0,0)",
              rows: [
                ["Q", ".", ".", "."],
                ["Q", ".", ".", "."],
                ["Q", ".", ".", "."],
                ["Q", ".", ".", "."],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "out", "3,0": "out" },
            },
            {
              kind: "calc",
              label: "column test: cols[r] == cols[c]",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdictText: "same column → discard this tuple",
            },
          ],
        },
        {
          title: "cols = (0,1,2,3): diagonal clash",
          body:
            "Skip ahead to a tuple whose columns are all different: `(0,1,2,3)` - a clean staircase, so no column clash.\n\nBut rows 0 and 1 hold queens at (0,0) and (1,1): the column gap is `|0 − 1| = 1` and the row gap is also 1, so they share a diagonal.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board for (0,1,2,3)",
              rows: [
                ["Q", ".", ".", "."],
                [".", "Q", ".", "."],
                [".", ".", "Q", "."],
                [".", ".", ".", "Q"],
              ],
              states: { "0,0": "compare", "1,1": "compare", "2,2": "out", "3,3": "out" },
            },
            {
              kind: "calc",
              label: "diagonal test: |cols[r] − cols[c]| == c − r",
              left: "1",
              op: "=",
              right: "1",
              result: "True",
              verdictText: "column gap = row gap → diagonal clash",
            },
          ],
        },
        {
          title: "cols = (1,3,0,2): no attack → keep",
          body:
            "Many tuples later, `(1,3,0,2)` survives every pair check: columns 1, 3, 0, 2 are all distinct, and no column gap equals its row gap.\n\nThe board is built from the tuple - `.Q..`, `...Q`, `Q...`, `..Q.` - and appended to `results`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board for (1,3,0,2)",
              rows: [
                [".", "Q", ".", "."],
                [".", ".", ".", "Q"],
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
              ],
              states: { "0,1": "found", "1,3": "found", "2,0": "found", "3,2": "found" },
            },
            { kind: "vars", items: [{ name: "results", value: "1", state: "found" }] },
          ],
        },
        {
          title: "cols = (2,0,3,1): the mirror board",
          body:
            "The same check passes for the mirrored tuple - queens at (0,2), (1,0), (2,3), (3,1).\n\nNow `results` holds 2 boards, and every one of the other 254 tuples failed at least one pair.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board for (2,0,3,1)",
              rows: [
                [".", ".", "Q", "."],
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
              ],
              states: { "0,2": "found", "1,0": "found", "2,3": "found", "3,1": "found" },
            },
            { kind: "vars", items: [{ name: "results", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return both boards",
          body:
            "Brute force is correct but wasteful: it completes all 256 tuples and throws most away at the first bad pair.\n\nCan a board that is already broken be abandoned before it is finished? That is the next approach.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "The cost",
            text: "nⁿ tuples, each validated with up to n² pair checks. For n = 9 that is ~387 million tuples.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2 boards",
              sub: '[[".Q..","...Q","Q...","..Q."], ["..Q.","Q...","...Q",".Q.."]]',
            },
          ],
        },
      ],
    },
    {
      id: "backtracking-sets",
      name: "Backtracking + sets",
      tagline: "Place queens row by row and abandon a partial board the moment it is attacked - track used columns and both diagonals.",
      time: "O(n! · n)",
      space: "O(n²)",
      pseudocode: [
        "def dfs(cols, diag1, diag2):        # queens placed so far",
        "    row = len(cols)",
        "    if row == n: record board; return",
        "    for col in range(n):",
        "        if col in cols or row-col in diag1 or row+col in diag2:",
        "            continue                # attacked → next column",
        "        dfs(cols+[col], diag1+[row-col], diag2+[row+col])",
        "dfs([], [], [])",
        "return results",
      ],
      code: `def solve_n_queens(n):
    results = []
    def dfs(cols, diag1, diag2):
        row = len(cols)
        if row == n:
            results.append(["." * c + "Q" + "." * (n - 1 - c) for c in cols])
            return
        for col in range(n):
            if col in cols or row - col in diag1 or row + col in diag2:
                continue
            dfs(cols + [col], diag1 + [row - col], diag2 + [row + col])
    dfs([], [], [])
    return results`,
      steps: [
        {
          title: "Start: empty board, empty sets",
          body:
            "Backtracking places one queen per row, so a partial board is always a few rows tall. Three sets remember what is already attacked: `cols` (columns used), `diag1` (r − c, the ↘ diagonals) and `diag2` (r + c, the ↗ diagonals).\n\n`dfs([], [], [])` begins at row 0 with nothing placed.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "row=0 · cols=[] · diag1=[] · diag2=[]", state: "active" }],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
            },
            {
              kind: "hash",
              label: "attack sets",
              entries: [
                { key: "cols", value: "∅" },
                { key: "diag1", value: "∅" },
                { key: "diag2", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "Row 0, col 0: place the first queen",
          body:
            "Row 0, col 0: nothing is used yet, so `0 ∉ cols`, `0 − 0 = 0 ∉ diag1`, `0 + 0 = 0 ∉ diag2`. Place the queen, record the three ids, and recurse into row 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=1 · cols=[0] · diag1=[0] · diag2=[0]", state: "active" },
                { name: "dfs", args: "row=0 · cols=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "hash",
              label: "attack sets",
              entries: [
                { key: "cols", value: "{0}", state: "new" },
                { key: "diag1", value: "{0}", state: "new" },
                { key: "diag2", value: "{0}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 0: column already taken",
          body:
            "Row 1 tries col 0 first. The test is `col in cols` → `0 in {0}` → yes, so `continue` moves to the next column. No deeper call is made.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=1 · cols=[0] · diag1=[0] · diag2=[0]", state: "active" },
                { name: "dfs", args: "row=0 · cols=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,0": "compare" },
            },
            {
              kind: "hash",
              label: "attack sets",
              entries: [
                { key: "cols", value: "{0}", state: "active" },
                { key: "diag1", value: "{0}" },
                { key: "diag2", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 1: same ↘ diagonal",
          body:
            "Col 1 is not in `cols`. Next test: `row − col = 1 − 1 = 0`, and `0` is already in `diag1` - queen (0,0) owns that diagonal.\n\nCompute the diagonal id first, then look it up: 0 is taken → skip.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=1 · cols=[0] · diag1=[0] · diag2=[0]", state: "active" },
                { name: "dfs", args: "row=0 · cols=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,1": "compare" },
            },
            {
              kind: "calc",
              label: "diag1 id = row − col",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "0 already in diag1 → attacked",
            },
            {
              kind: "hash",
              label: "attack sets",
              entries: [
                { key: "cols", value: "{0}" },
                { key: "diag1", value: "{0}", state: "found" },
                { key: "diag2", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 2: all checks pass → place",
          body:
            "Col 2: `2 ∉ cols = {0}`; `row − col = −1 ∉ diag1 = {0}`; `row + col = 3 ∉ diag2 = {0}`. All clear - place the queen at (1,2), add the three ids and recurse into row 2.\n\nColumns 0 and 1 in this row are now dead ends.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=2 · cols=[0, 2] · diag1=[0, -1] · diag2=[0, 3]", state: "active" },
                { name: "dfs", args: "row=1 · cols=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · cols=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,0": "out", "1,1": "out", "1,2": "found" },
            },
            {
              kind: "calc",
              label: "diagonal ids for col 2",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "−1 and 3 are both free → place",
            },
            {
              kind: "hash",
              label: "attack sets",
              entries: [
                { key: "cols", value: "{0, 2}", state: "new" },
                { key: "diag1", value: "{0, -1}", state: "new" },
                { key: "diag2", value: "{0, 3}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 2: every column is blocked",
          body:
            "`dfs(2)` tries all four columns:\n\n- col 0: `0 ∈ cols`\n- col 1: `2 + 1 = 3 ∈ diag2`\n- col 2: `2 ∈ cols`\n- col 3: `2 − 3 = −1 ∈ diag1`\n\nAll fail, the loop ends and the call returns without placing anything - a dead end.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=2 · cols=[0, 2] · diag1=[0, -1] · diag2=[0, 3]", state: "active" },
                { name: "dfs", args: "row=1 · cols=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · cols=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: {
                "0,0": "found",
                "1,2": "found",
                "2,0": "out",
                "2,1": "out",
                "2,2": "out",
                "2,3": "out",
              },
            },
            {
              kind: "calc",
              label: "diag2 id for col 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "diag2 already holds 3 → blocked",
            },
          ],
        },
        {
          title: "Backtrack: row 1 moves to col 3",
          body:
            "Since row 2 placed nothing, the queen at (1,2) is popped and the sets shrink back. Row 1 then tries col 3: `3 ∉ cols`, `1 − 3 = −2 ∉ diag1`, `1 + 3 = 4 ∉ diag2` → place it and recurse.\n\nThis is the essence of backtracking: undo one choice, keep everything else, try the next.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=2 · cols=[0, 3] · diag1=[0, -2] · diag2=[0, 4]", state: "active" },
                { name: "dfs", args: "row=1 · cols=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · cols=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,2": "muted", "1,3": "found" },
            },
            {
              kind: "calc",
              label: "diagonal ids for col 3",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "match",
              verdictText: "−2 and 4 are both free → place",
            },
            {
              kind: "hash",
              label: "attack sets",
              entries: [
                { key: "cols", value: "{0, 3}" },
                { key: "diag1", value: "{0, -2}" },
                { key: "diag2", value: "{0, 4}" },
              ],
            },
          ],
        },
        {
          title: "Row 2, col 1: place",
          body:
            "Row 2: col 0 is in `cols`, but col 1 passes - `2 − 1 = 1 ∉ diag1`, `2 + 1 = 3 ∉ diag2` - so place at (2,1).\n\nPartial board: (0,0), (1,3), (2,1).",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=3 · cols=[0, 3, 1] · diag1=[0, -2, 1] · diag2=[0, 4, 3]", state: "active" },
                { name: "dfs", args: "row=2 · cols=[0, 3]", state: "waiting" },
                { name: "dfs", args: "row=1 · cols=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · cols=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,3": "found", "2,1": "found" },
            },
            {
              kind: "calc",
              label: "diagonal ids for col 1",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 and 3 are both free → place",
            },
            {
              kind: "hash",
              label: "attack sets",
              entries: [
                { key: "cols", value: "{0, 3, 1}" },
                { key: "diag1", value: "{0, -2, 1}" },
                { key: "diag2", value: "{0, 4, 3}" },
              ],
            },
          ],
        },
        {
          title: "Row 3: dead end → unwind",
          body:
            "Row 3 has no free column: cols 0 and 1 are taken; col 2 gives `3 + 2 = 5` (free) but `3 − 2 = 1 ∈ diag1`; col 3 is taken.\n\nSo pop (2,1), then row 2 runs out of columns and pops (1,3), and row 1 finishes. Control returns to row 0, whose col 0 branch is exhausted - it will try col 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=3 · cols=[0, 3, 1]", state: "active" },
                { name: "dfs", args: "row=2 · cols=[0, 3]", state: "waiting" },
                { name: "dfs", args: "row=1 · cols=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · cols=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
                [".", ".", ".", "."],
              ],
              states: {
                "0,0": "found",
                "1,3": "found",
                "2,1": "found",
                "3,0": "out",
                "3,1": "out",
                "3,2": "out",
                "3,3": "out",
              },
            },
            {
              kind: "calc",
              label: "diag1 id for col 2",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdictText: "diag1 already holds 1 → blocked",
            },
          ],
        },
        {
          title: "First board: row == n",
          body:
            "The search continues through other branches until `cols = [1, 3, 0, 2]` - queens at (0,1), (1,3), (2,0), (3,2). Now `row == 4 == n`, so the board is rendered and appended to `results`.\n\nNotice it does not stop: the call returns and the search keeps going for more boards.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "row=4 · cols=[1, 3, 0, 2]", state: "returning" }],
            },
            {
              kind: "matrix",
              label: "board #1",
              rows: [
                [".", "Q", ".", "."],
                [".", ".", ".", "Q"],
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
              ],
              states: { "0,1": "found", "1,3": "found", "2,0": "found", "3,2": "found" },
            },
            { kind: "vars", items: [{ name: "results", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Second board, then return",
          body:
            "The mirrored board `[2, 0, 3, 1]` is found next and every branch is finally exhausted.\n\nWhole subtrees were abandoned at the first attacked cell instead of being completed and checked - that is the power of pruning.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board #2",
              rows: [
                [".", ".", "Q", "."],
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
              ],
              states: { "0,2": "found", "1,0": "found", "2,3": "found", "3,1": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2 boards",
              sub: '[[".Q..","...Q","Q...","..Q."], ["..Q.","Q...","...Q",".Q.."]]',
            },
          ],
        },
      ],
    },
    {
      id: "backtracking-arrays",
      name: "Backtracking + boolean arrays",
      tagline: "Same search, but three boolean arrays give O(1) attack checks - and every placement is undone in place.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "cols = [False]*n; diag_sum = [False]*(2n-1); diag_diff = [False]*(2n-1)",
        "def dfs(row):",
        "    if row == n: record board; return",
        "    for col in range(n):",
        "        if cols[col] or diag_sum[row+col] or diag_diff[row-col+n-1]:",
        "            continue",
        "        mark the three flags True; curr.append(col)",
        "        dfs(row + 1)",
        "        curr.pop(); mark the three flags False",
        "dfs(0)",
        "return results",
      ],
      code: `def solve_n_queens(n):
    results, curr = [], []
    cols = [False] * n
    diag_sum = [False] * (2 * n - 1)
    diag_diff = [False] * (2 * n - 1)
    def dfs(row):
        if row == n:
            results.append(["." * c + "Q" + "." * (n - 1 - c) for c in curr])
            return
        for col in range(n):
            if cols[col] or diag_sum[row + col] or diag_diff[row - col + n - 1]:
                continue
            cols[col] = diag_sum[row + col] = diag_diff[row - col + n - 1] = True
            curr.append(col)
            dfs(row + 1)
            curr.pop()
            cols[col] = diag_sum[row + col] = diag_diff[row - col + n - 1] = False
    dfs(0)
    return results`,
      steps: [
        {
          title: "Diagonal ids: r + c in every cell",
          body:
            "A queen attacks along its row, column and both diagonals. Rows are handled by placing one queen per row, so only three things need tracking.\n\nThe grid shows `r + c` for every cell: each ↗ diagonal repeats one number, so `diag_sum[r + c]` is a single boolean per ↗ diagonal. Likewise `diag_diff[r − c + n − 1]` covers the ↘ diagonals, shifted so the index is never negative.\n\nThree boolean arrays replace the three sets - and every check becomes one index lookup.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "r + c per cell",
              rows: [
                [0, 1, 2, 3],
                [1, 2, 3, 4],
                [2, 3, 4, 5],
                [3, 4, 5, 6],
              ],
              states: { "0,3": "active", "1,2": "active", "2,1": "active", "3,0": "active" },
              caption: "highlighted: the ↗ diagonal where r + c = 3",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "array sizes", value: "4 · 7 · 7" }] },
          ],
        },
        {
          title: "Row 0, col 0: place the queen",
          body:
            "`dfs(0)` starts with `curr = []` and every flag False. For `col = 0`: `cols[0]`, `diag_sum[0 + 0]` and `diag_diff[0 − 0 + 3] = diag_diff[3]` are all False.\n\nMark the three True, append 0 to `curr`, and recurse into row 1.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "row=0 · curr=[]", state: "active" }],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "hash",
              label: "flags set to True",
              entries: [
                { key: "cols", value: "{0}", state: "new" },
                { key: "diag_sum", value: "{0}", state: "new" },
                { key: "diag_diff", value: "{3}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 1: diag_diff 3 is taken",
          body:
            "`dfs(1)`: col 0 is blocked by `cols[0]`. For col 1, `cols[1]` and `diag_sum[1 + 1 = 2]` are clear - but `diag_diff[1 − 1 + 3] = diag_diff[3]` is already True: queen (0,0) sits on that ↘ diagonal.\n\nThe index is computed first (`1 − 1 + 3 = 3`), then read once.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=1 · curr=[0]", state: "active" },
                { name: "dfs", args: "row=0 · curr=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "r − c + 3 per cell",
              rows: [
                [3, 2, 1, 0],
                [4, 3, 2, 1],
                [5, 4, 3, 2],
                [6, 5, 4, 3],
              ],
              states: { "0,0": "found", "1,1": "compare" },
              caption: "both (0,0) and (1,1) map to index 3",
            },
            {
              kind: "calc",
              label: "diag_diff id = row − col + n − 1",
              left: "1 − 1",
              op: "+",
              right: "3",
              result: "3",
              verdictText: "diag_diff[3] is True → attacked",
            },
          ],
        },
        {
          title: "Row 1, col 2: all clear → place",
          body:
            "Col 2: `cols[2]` is False, `diag_sum[1 + 2 = 3]` is False and `diag_diff[1 − 2 + 3 = 2]` is False. Place at (1,2): `curr = [0, 2]` and the three flags are set.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=2 · curr=[0, 2]", state: "active" },
                { name: "dfs", args: "row=1 · curr=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · curr=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,1": "out", "1,2": "found" },
            },
            {
              kind: "calc",
              label: "ids for col 2",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "diag_sum[3] and diag_diff[2] are free → place",
            },
            {
              kind: "hash",
              label: "flags set to True",
              entries: [
                { key: "cols", value: "{0, 2}", state: "new" },
                { key: "diag_sum", value: "{0, 3}", state: "new" },
                { key: "diag_diff", value: "{3, 2}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 2: every column is blocked",
          body:
            "`dfs(2)`, `curr = [0, 2]`:\n\n- col 0: `cols[0]` is True\n- col 1: `diag_sum[2 + 1 = 3]` is True\n- col 2: `cols[2]` is True\n- col 3: `diag_diff[2 − 3 + 3 = 2]` is True\n\nAll four fail, so the loop ends and the call returns - nothing is placed in row 2.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=2 · curr=[0, 2]", state: "active" },
                { name: "dfs", args: "row=1 · curr=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · curr=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: {
                "0,0": "found",
                "1,2": "found",
                "2,0": "out",
                "2,1": "out",
                "2,2": "out",
                "2,3": "out",
              },
            },
            {
              kind: "calc",
              label: "diag_sum id for col 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "diag_sum[3] is True → blocked",
            },
            {
              kind: "hash",
              label: "flags set to True",
              entries: [
                { key: "cols", value: "{0, 2}" },
                { key: "diag_sum", value: "{0, 3}", state: "found" },
                { key: "diag_diff", value: "{3, 2}" },
              ],
            },
          ],
        },
        {
          title: "Undo in place: (1,2) is released",
          body:
            "Back in `dfs(1)` after the failed child, the lines after the recursive call run: `curr.pop()` removes 2, and the flags for col 2, `r + c = 3`, `r − c + 3 = 2` are set back to False.\n\nNo lists are copied - the arrays are mutated and restored in place. That is why this version needs only O(n) memory.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=1 · curr=[0]", state: "active" },
                { name: "dfs", args: "row=0 · curr=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,2": "muted" },
            },
            {
              kind: "hash",
              label: "flags set to True",
              entries: [
                { key: "cols", value: "{0}" },
                { key: "diag_sum", value: "{0}" },
                { key: "diag_diff", value: "{3}" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 3 → row 2, col 1",
          body:
            "Col 3 passes every check: `cols[3]`, `diag_sum[1 + 3 = 4]` and `diag_diff[1 − 3 + 3 = 1]` are all False - place (1,3).\n\nThen row 2: col 0 is taken, col 1 is clear (`diag_sum[3]`, `diag_diff[4]`) → place (2,1). `curr = [0, 3, 1]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=3 · curr=[0, 3, 1]", state: "active" },
                { name: "dfs", args: "row=2 · curr=[0, 3]", state: "waiting" },
                { name: "dfs", args: "row=1 · curr=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · curr=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,3": "found", "2,1": "found" },
            },
            {
              kind: "calc",
              label: "ids for col 3",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "match",
              verdictText: "col 3 passes → place (1,3); then (2,1) passes too",
            },
            {
              kind: "hash",
              label: "flags set to True",
              entries: [
                { key: "cols", value: "{0, 3, 1}" },
                { key: "diag_sum", value: "{0, 4, 3}" },
                { key: "diag_diff", value: "{3, 1, 4}" },
              ],
            },
          ],
        },
        {
          title: "Row 3: dead end → unwind",
          body:
            "Row 3: cols 0 and 1 are taken; col 2 fails because `diag_diff[3 − 2 + 3 = 4]` is True; col 3 is taken.\n\nThe call returns, (2,1) is popped, row 2 runs out of columns and pops (1,3), and row 1 moves on. Backtracking undoes one frame at a time.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "row=3 · curr=[0, 3, 1]", state: "active" },
                { name: "dfs", args: "row=2 · curr=[0, 3]", state: "waiting" },
                { name: "dfs", args: "row=1 · curr=[0]", state: "waiting" },
                { name: "dfs", args: "row=0 · curr=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
                [".", ".", ".", "."],
              ],
              states: {
                "0,0": "found",
                "1,3": "found",
                "2,1": "found",
                "3,0": "out",
                "3,1": "out",
                "3,2": "out",
                "3,3": "out",
              },
            },
            {
              kind: "calc",
              label: "diag_diff id for col 2",
              left: "3 − 2",
              op: "+",
              right: "3",
              result: "4",
              verdictText: "diag_diff[4] is True → blocked",
            },
          ],
        },
        {
          title: "First board: row == n",
          body:
            "Later the search reaches `curr = [1, 3, 0, 2]` - queens at (0,1), (1,3), (2,0), (3,2) - and `row == 4 == n`, so the board is rendered and appended.\n\nThe recursion does not stop: it returns and keeps exploring for more boards.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "row=4 · curr=[1, 3, 0, 2]", state: "returning" }],
            },
            {
              kind: "matrix",
              label: "board #1",
              rows: [
                [".", "Q", ".", "."],
                [".", ".", ".", "Q"],
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
              ],
              states: { "0,1": "found", "1,3": "found", "2,0": "found", "3,2": "found" },
            },
            { kind: "vars", items: [{ name: "results", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Second board, then return",
          body:
            "The mirrored board `[2, 0, 3, 1]` is found next and the search exhausts. Two boards, O(n) extra memory, and O(1) work per attack check.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board #2",
              rows: [
                [".", ".", "Q", "."],
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
              ],
              states: { "0,2": "found", "1,0": "found", "2,3": "found", "3,1": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2 boards",
              sub: "O(n! · n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
