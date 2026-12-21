import type { Lesson } from "../../lib/types";

export const designTicTacToe: Lesson = {
  question: 348,
  statement:
    "Design a Tic-Tac-Toe game on an `n × n` board. `TicTacToe(n)` creates the empty board, and `move(row, col, player)` places player `1` or `2` at `(row, col)`, returning the winner (`1` or `2`) if that move completes a full row, column or diagonal - otherwise `0`.",
  example: {
    input: "n = 3, moves = [[0,0,1],[0,1,2],[1,1,1],[2,0,2],[2,2,1]]",
    output: "1",
    explanation:
      "Player 1 is X, player 2 is O. X takes (0,0), (1,1) and (2,2) - the main diagonal - and wins on the fifth move.",
  },
  tags: ["Design", "Matrix", "Counting"],
  approaches: [
    {
      id: "board-full-scan",
      name: "Board + full scan",
      tagline: "Store the grid, then re-check every row, column and diagonal after each move.",
      time: "O(n²) per move",
      space: "O(n²)",
      pseudocode: [
        "init(n): board = n x n grid of 0",
        "",
        "move(row, col, player):",
        "    board[row][col] = player",
        "    for i in 0..n-1:",
        "        if row i is all player: return player",
        "        if column i is all player: return player",
        "    if main diagonal is all player: return player",
        "    if anti diagonal is all player: return player",
        "    return 0",
      ],
      code: `class TicTacToe:
    def __init__(self, n):
        self.n = n
        self.board = [[0] * n for _ in range(n)]

    def move(self, row, col, player):
        self.board[row][col] = player
        for i in range(self.n):
            if all(self.board[i][j] == player for j in range(self.n)):
                return player        # row i is full
            if all(self.board[j][i] == player for j in range(self.n)):
                return player        # column i is full
        if all(self.board[i][i] == player for i in range(self.n)):
            return player            # main diagonal
        if all(self.board[i][self.n - 1 - i] == player for i in range(self.n)):
            return player            # anti diagonal
        return 0`,
      steps: [
        {
          title: "An empty n × n board",
          body:
            "The literal design: keep the grid and re-check it after every move. `board[r][c]` holds `0` for empty, `1` for X and `2` for O - the widget shows X, O and `·`.\n\nWith n = 3 a line wins when it holds 3 marks of one player.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "nothing played yet",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "marks to win", value: "3" },
              ],
            },
          ],
        },
        {
          title: "X plays (0,0): row 0 has 1 of 3",
          body:
            "Write the mark first: `board[0][0] = 1`. Only lines through the new mark can change, so count those: row 0 holds one X, column 0 one X, the main diagonal one, the anti diagonal none.\n\nEvery count is below n = 3, so no line is complete - the method returns nothing yet and the game continues.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "active",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "2,0": "visited",
              },
              caption: "row 0 and column 0 are counted cell by cell",
            },
            {
              kind: "vars",
              label: "X marks per line",
              items: [
                { name: "row 0", value: "1 / 3" },
                { name: "col 0", value: "1 / 3" },
                { name: "diag", value: "1 / 3" },
                { name: "anti", value: "0 / 3" },
              ],
            },
          ],
        },
        {
          title: "O plays (0,1): no line reaches 3",
          body:
            "`board[0][1] = 2`. Counting O marks: row 0 has one, column 1 has one, and neither diagonal passes through (0,1) - both stay at 0.\n\nNotice row 0 now holds one X and one O. It is not empty, but it is already dead for both players: nobody can ever fill it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,1": "active",
                "0,0": "visited",
                "0,2": "visited",
                "1,1": "visited",
                "2,1": "visited",
              },
              caption: "row 0 and column 1 are counted",
            },
            {
              kind: "vars",
              label: "O marks per line",
              items: [
                { name: "row 0", value: "1 / 3" },
                { name: "col 1", value: "1 / 3" },
                { name: "diag", value: "0 / 3" },
                { name: "anti", value: "0 / 3" },
              ],
            },
          ],
        },
        {
          title: "X plays (1,1): the diagonal hits 2",
          body:
            "`board[1][1] = 1`. The centre lies on both diagonals, so X's counts are: row 1 → 1, column 1 → 1, main diagonal → 2, anti diagonal → 1.\n\nThe main diagonal is now the closest line, 2 of 3. One more X there wins - but one is still missing.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "1,1": "active",
                "0,0": "visited",
                "2,2": "visited",
                "0,2": "visited",
                "2,0": "visited",
              },
              caption: "both diagonals pass through the centre",
            },
            {
              kind: "vars",
              label: "X marks per line",
              items: [
                { name: "row 1", value: "1 / 3" },
                { name: "col 1", value: "1 / 3" },
                { name: "diag", value: "2 / 3", state: "active" },
                { name: "anti", value: "1 / 3" },
              ],
            },
            {
              kind: "calc",
              label: "main diagonal",
              left: "2",
              op: "==",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "one X short",
            },
          ],
        },
        {
          title: "O plays (2,0): still nothing complete",
          body:
            "`board[2][0] = 2`. O's counts: row 2 → 1, column 0 → 1, anti diagonal → 1 (the (2,0) corner sits on it), main diagonal → 0.\n\nAll counts are 1 or 0 against n = 3 - no win, keep playing.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "·"],
              ],
              states: {
                "2,0": "active",
                "2,1": "visited",
                "2,2": "visited",
                "0,0": "visited",
                "1,0": "visited",
                "0,2": "visited",
                "1,1": "visited",
              },
              caption: "row 2, column 0 and the anti diagonal are counted",
            },
            {
              kind: "vars",
              label: "O marks per line",
              items: [
                { name: "row 2", value: "1 / 3" },
                { name: "col 0", value: "1 / 3" },
                { name: "diag", value: "0 / 3" },
                { name: "anti", value: "1 / 3" },
              ],
            },
          ],
        },
        {
          title: "X plays (2,2): diagonal is 3 of 3",
          body:
            "`board[2][2] = 1`. The main diagonal now reads (0,0) = X, (1,1) = X, (2,2) = X - three X marks, exactly n.\n\nThe count is complete; the next step turns it into the return value.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "X"],
              ],
              states: {
                "2,2": "active",
                "0,0": "visited",
                "1,1": "visited",
                "2,0": "visited",
                "0,2": "visited",
              },
              caption: "the main diagonal is full of X",
            },
            {
              kind: "vars",
              label: "X marks per line",
              items: [
                { name: "row 2", value: "1 / 3" },
                { name: "col 2", value: "1 / 3" },
                { name: "diag", value: "3 / 3", state: "found" },
                { name: "anti", value: "1 / 3" },
              ],
            },
          ],
        },
        {
          title: "One full line → return 1",
          body:
            "The diagonal check succeeds, so `move` returns `player` = 1. One completed line is enough - nothing else matters.\n\nThis is the whole cost of the scan design: after every move it recounted up to 2n + 2 lines of n cells each.",
          pseudoLine: 8,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "O(n²) per move",
            text: "The board has O(n²) cells and the scan touches them all after every single move. The counter approach later answers the same question in O(1).",
          },
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "X"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
              caption: "X wins on the main diagonal",
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "main diagonal complete",
            },
            { kind: "answer", label: "return", value: "1", sub: "player 1 (X) wins" },
          ],
        },
      ],
    },
    {
      id: "board-touched-lines",
      name: "Board + lines through the move",
      tagline: "Same board, but only check the row, column and diagonals the new mark actually touches.",
      time: "O(n) per move",
      space: "O(n²)",
      pseudocode: [
        "init(n): board = n x n grid of 0",
        "",
        "move(row, col, player):",
        "    board[row][col] = player",
        "    if row is all player: return player",
        "    if column is all player: return player",
        "    if row == col and main diagonal is all player: return player",
        "    if row + col == n-1 and anti diagonal is all player: return player",
        "    return 0",
      ],
      code: `class TicTacToe:
    def __init__(self, n):
        self.n = n
        self.board = [[0] * n for _ in range(n)]

    def move(self, row, col, player):
        n, board = self.n, self.board
        board[row][col] = player
        if all(board[row][j] == player for j in range(n)):
            return player                # whole row
        if all(board[i][col] == player for i in range(n)):
            return player                # whole column
        if row == col and all(board[i][i] == player for i in range(n)):
            return player                # main diagonal
        if row + col == n - 1 and all(board[i][n - 1 - i] == player for i in range(n)):
            return player                # anti diagonal
        return 0`,
      steps: [
        {
          title: "Check only what the move can change",
          body:
            "A mark at `(row, col)` can only complete four lines: its row, its column, and - if the cell lies on one - a diagonal. Every other line is unchanged since the last move, so a player who did not win before still cannot win on them.\n\nThe board stays n × n, but each move now scans at most four lines instead of all 2n + 2.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "The invariant",
            text: "Lines unrelated to the new mark have the same contents as one move ago. Re-checking them can never produce a new winner.",
          },
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "same grid, smaller scan",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "lines checked", value: "≤ 4" },
              ],
            },
          ],
        },
        {
          title: "X plays (0,0): three lines checked",
          body:
            "`board[0][0] = 1`. The corner lies on row 0, column 0 and the main diagonal - all three hold 1 X. The anti diagonal is skipped because the guard `row + col == n - 1` is `0 == 2`, false.\n\nNo count reaches 3, so play continues.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "active",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "1,1": "visited",
                "2,2": "visited",
              },
              caption: "row 0, column 0 and the main diagonal",
            },
            {
              kind: "vars",
              label: "X marks per checked line",
              items: [
                { name: "row 0", value: "1 / 3" },
                { name: "col 0", value: "1 / 3" },
                { name: "diag", value: "1 / 3" },
                { name: "anti", value: "skipped" },
              ],
            },
          ],
        },
        {
          title: "O plays (0,1): only two lines",
          body:
            "`board[0][1] = 2`. Row 0 has 1 O and column 1 has 1 O. The diagonals are both skipped: `row == col` is false, and `row + col = 1` is not `n - 1 = 2`.\n\nThis is the win over the full scan - the edge cell only needs two lines measured.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,1": "active",
                "0,0": "visited",
                "0,2": "visited",
                "1,1": "visited",
                "2,1": "visited",
              },
              caption: "row 0 and column 1 only",
            },
            {
              kind: "vars",
              label: "O marks per checked line",
              items: [
                { name: "row 0", value: "1 / 3" },
                { name: "col 1", value: "1 / 3" },
                { name: "diag", value: "skipped" },
                { name: "anti", value: "skipped" },
              ],
            },
          ],
        },
        {
          title: "X plays (1,1): the diagonal hits 2",
          body:
            "`board[1][1] = 1`. The centre is on both diagonals, so all four lines are checked: row 1 → 1, column 1 → 1, main diagonal → 2, anti diagonal → 1.\n\nThe main diagonal is one mark short of 3.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "1,1": "active",
                "0,0": "visited",
                "2,2": "visited",
                "0,2": "visited",
                "2,0": "visited",
              },
              caption: "the centre is on both diagonals",
            },
            {
              kind: "vars",
              label: "X marks per checked line",
              items: [
                { name: "row 1", value: "1 / 3" },
                { name: "col 1", value: "1 / 3" },
                { name: "diag", value: "2 / 3", state: "active" },
                { name: "anti", value: "1 / 3" },
              ],
            },
            {
              kind: "calc",
              label: "main diagonal",
              left: "2",
              op: "==",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "one X short",
            },
          ],
        },
        {
          title: "O plays (2,0): anti diagonal checked",
          body:
            "`board[2][0] = 2`. Row 2 → 1 O, column 0 → 1 O. The corner satisfies `row + col = 2 = n - 1`, so the anti diagonal is checked too: 1 O. The main diagonal is skipped (`2 ≠ 0`).\n\nNothing equals 3.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "·"],
              ],
              states: {
                "2,0": "active",
                "2,1": "visited",
                "2,2": "visited",
                "0,0": "visited",
                "1,0": "visited",
                "0,2": "visited",
                "1,1": "visited",
              },
              caption: "row 2, column 0 and the anti diagonal",
            },
            {
              kind: "vars",
              label: "O marks per checked line",
              items: [
                { name: "row 2", value: "1 / 3" },
                { name: "col 0", value: "1 / 3" },
                { name: "diag", value: "skipped" },
                { name: "anti", value: "1 / 3" },
              ],
            },
          ],
        },
        {
          title: "X plays (2,2): diagonal is 3 of 3",
          body:
            "`board[2][2] = 1`. Row 2 → 1 X, column 2 → 1 X, and the main diagonal → (0,0), (1,1), (2,2) all X = 3.\n\nThe anti diagonal is skipped again (`2 + 2 = 4 ≠ 2`). One line is complete - next step returns.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "X"],
              ],
              states: {
                "2,2": "active",
                "0,0": "visited",
                "1,1": "visited",
                "2,0": "visited",
                "0,2": "visited",
              },
              caption: "the main diagonal is full of X",
            },
            {
              kind: "vars",
              label: "X marks per checked line",
              items: [
                { name: "row 2", value: "1 / 3" },
                { name: "col 2", value: "1 / 3" },
                { name: "diag", value: "3 / 3", state: "found" },
                { name: "anti", value: "skipped" },
              ],
            },
          ],
        },
        {
          title: "Diagonal complete → return 1",
          body:
            "`row == col` was true and the diagonal holds n X marks, so `move` returns 1.\n\nEach move now costs O(n) instead of O(n²) - but the board still takes O(n²) memory, and we still scan a whole line. Can a line be evaluated without looking at its cells?",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "X"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
              caption: "X wins on the main diagonal",
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "main diagonal complete",
            },
            { kind: "answer", label: "return", value: "1", sub: "player 1 (X) wins" },
          ],
        },
      ],
    },
    {
      id: "signed-line-counters",
      name: "Signed line counters",
      tagline: "One number per line: +1 for X, -1 for O. A line is won exactly when its absolute value reaches n.",
      time: "O(1) per move",
      space: "O(n)",
      pseudocode: [
        "init(n): rows = cols = [0]*n; diag = anti = 0",
        "",
        "move(row, col, player):",
        "    delta = +1 if player == 1 else -1",
        "    rows[row] += delta",
        "    cols[col] += delta",
        "    if row == col: diag += delta",
        "    if row + col == n-1: anti += delta",
        "    lines = (|rows[row]|, |cols[col]|, |diag|, |anti|)",
        "    if max(lines) == n: return player",
        "    return 0",
      ],
      code: `class TicTacToe:
    def __init__(self, n):
        self.n = n
        self.rows = [0] * n
        self.cols = [0] * n
        self.diag = 0
        self.anti = 0

    def move(self, row, col, player):
        delta = 1 if player == 1 else -1
        self.rows[row] += delta
        self.cols[col] += delta
        if row == col:
            self.diag += delta
        if row + col == self.n - 1:
            self.anti += delta
        lines = (abs(self.rows[row]), abs(self.cols[col]),
                 abs(self.diag), abs(self.anti))
        if max(lines) == self.n:
            return player
        return 0`,
      steps: [
        {
          title: "Four counters, all zero",
          body:
            "Instead of cells, keep a score per line: `rows[r]`, `cols[c]`, `diag` and `anti`. X adds **+1**, O adds **-1**.\n\nA line filled by X sums to +n, a line filled by O sums to -n, and any mixed or incomplete line has a smaller absolute value. So `abs(counter) == n` is exactly the win test.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why ±1 works",
            text: "The counter equals (#X − #O) on that line. It can only reach ±n when all n cells belong to one player.",
          },
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "the board is only for display now",
            },
            {
              kind: "vars",
              label: "counters",
              items: [
                { name: "rows", value: "[0, 0, 0]" },
                { name: "cols", value: "[0, 0, 0]" },
                { name: "diag", value: "0" },
                { name: "anti", value: "0" },
              ],
            },
          ],
        },
        {
          title: "X plays (0,0): +1 on three lines",
          body:
            "`delta = +1` for player 1. The mark updates row 0, column 0, and - since `row == col` - the main diagonal: each goes from 0 to 1. The anti diagonal is untouched (`0 + 0 ≠ 2`).\n\nThe largest absolute counter is 1, far from n = 3.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active", "0,1": "visited", "0,2": "visited", "1,0": "visited", "2,0": "visited", "1,1": "visited", "2,2": "visited" },
              caption: "row 0, column 0 and the main diagonal each gain +1",
            },
            {
              kind: "vars",
              label: "counters after the move",
              items: [
                { name: "delta", value: "+1" },
                { name: "rows", value: "[1, 0, 0]" },
                { name: "cols", value: "[1, 0, 0]" },
                { name: "diag", value: "1" },
                { name: "anti", value: "0" },
              ],
            },
          ],
        },
        {
          title: "O plays (0,1): row 0 cancels to 0",
          body:
            "`delta = -1` for player 2. Row 0 was 1, now `1 - 1 = 0`; column 1 becomes -1. Neither diagonal is touched.\n\nRow 0 summing to 0 after X and O both played there means it is dead: reaching ±3 would need all three cells from one player.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,1": "active", "0,0": "visited", "0,2": "visited", "1,1": "visited", "2,1": "visited" },
              caption: "row 0 mixes X and O, so its counter cancels",
            },
            {
              kind: "vars",
              label: "counters after the move",
              items: [
                { name: "delta", value: "-1" },
                { name: "rows", value: "[0, 0, 0]" },
                { name: "cols", value: "[0, -1, 0]" },
                { name: "diag", value: "1" },
                { name: "anti", value: "0" },
              ],
            },
          ],
        },
        {
          title: "X plays (1,1): diag climbs to 2",
          body:
            "`delta = +1`. Row 1 → 1, column 1 → `-1 + 1 = 0`, main diagonal → 2, anti diagonal → 1 (the centre is on it too).\n\nThe largest absolute value is 2 - close, but `2 ≠ 3`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["·", "·", "·"],
              ],
              states: { "1,1": "active", "0,0": "visited", "2,2": "visited", "0,2": "visited", "2,0": "visited" },
              caption: "the centre touches both diagonals",
            },
            {
              kind: "vars",
              label: "counters after the move",
              items: [
                { name: "delta", value: "+1" },
                { name: "rows", value: "[0, 1, 0]" },
                { name: "cols", value: "[0, 0, 0]" },
                { name: "diag", value: "2", state: "active" },
                { name: "anti", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "closest line",
              left: "2",
              op: "==",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "one mark short",
            },
          ],
        },
        {
          title: "O plays (2,0): anti goes negative",
          body:
            "`delta = -1`. Row 2 → -1, column 0 → `1 - 1 = 0`, anti diagonal → -1 (the corner is on it). The main diagonal keeps its 2.\n\nNegative is fine: O would win with -3. The test uses `abs`, so both signs count.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "·"],
              ],
              states: { "2,0": "active", "2,1": "visited", "2,2": "visited", "0,0": "visited", "1,0": "visited", "0,2": "visited", "1,1": "visited" },
              caption: "row 2, column 0 and the anti diagonal each gain -1",
            },
            {
              kind: "vars",
              label: "counters after the move",
              items: [
                { name: "delta", value: "-1" },
                { name: "rows", value: "[0, 1, -1]" },
                { name: "cols", value: "[0, 0, 0]" },
                { name: "diag", value: "2" },
                { name: "anti", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "X plays (2,2): diag reaches 3",
          body:
            "`delta = +1`. Row 2 → 0, column 2 → 1, and the main diagonal → `2 + 1 = 3`. Collect the absolute values: `lines = (0, 1, 3, 1)`.\n\n`max(lines) = 3` equals n - the diagonal is complete.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "X"],
              ],
              states: { "2,2": "active", "0,0": "visited", "1,1": "visited", "2,0": "visited", "0,2": "visited" },
              caption: "the main diagonal now sums to 3",
            },
            {
              kind: "vars",
              label: "counters after the move",
              items: [
                { name: "delta", value: "+1" },
                { name: "rows", value: "[0, 1, 0]" },
                { name: "cols", value: "[0, 0, 1]" },
                { name: "diag", value: "3", state: "found" },
                { name: "anti", value: "1" },
                { name: "lines", value: "(0, 1, 3, 1)" },
              ],
            },
          ],
        },
        {
          title: "max = 3 = n → return 1",
          body:
            "`max(lines) == n` is true, so `move` returns the player: 1.\n\nEvery move did a constant amount of arithmetic - four counter updates and one max - no matter how large the board is. That is O(1) per move, the expected interview answer.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "·"],
                ["·", "X", "·"],
                ["O", "·", "X"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
              caption: "X wins on the main diagonal",
            },
            {
              kind: "calc",
              left: "max(0, 1, 3, 1)",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "main diagonal complete → player 1",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(1) per move · O(n) space" },
          ],
        },
      ],
    },
  ],
};
