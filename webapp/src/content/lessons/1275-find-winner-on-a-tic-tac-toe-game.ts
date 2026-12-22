import type { Lesson } from "../../lib/types";

export const findWinnerOnATicTacToeGame: Lesson = {
  question: 1275,
  statement:
    "Two players fill a 3×3 tic-tac-toe board: A moves first, then B, alternating. `moves[i] = [row, col]` is the i-th move. Return `'A'` or `'B'` if that player got three marks in a row (horizontal, vertical or diagonal), `'Draw'` if all 9 squares are filled with no winner, or `'Pending'` if the game is not finished.",
  example: {
    input: "moves = [[0,0],[2,0],[1,1],[2,1],[2,2]]",
    output: '"A"',
    explanation: "A's moves are (0,0), (1,1) and (2,2) - the main diagonal - so A wins on move 5.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "fill-and-scan",
      name: "Fill, then scan 8 lines",
      tagline: "Replay the game onto a board, then check every row, column and diagonal once at the end.",
      time: "O(n) · n ≤ 9",
      space: "O(1)",
      pseudocode: [
        "board = 3x3 of empty",
        'for i, (r, c) in enumerate(moves):',
        '    board[r][c] = "A" if i % 2 == 0 else "B"',
        "lines = rows + columns + 2 diagonals",
        "for line in lines:",
        "    if line[0] != empty and all(cell == line[0] for cell in line):",
        "        return line[0]",
        'return "Draw" if len(moves) == 9 else "Pending"',
      ],
      code: `def tictactoe(moves):
    board = [[""] * 3 for _ in range(3)]
    for i, (r, c) in enumerate(moves):
        board[r][c] = "A" if i % 2 == 0 else "B"
    lines = board + [[board[r][c] for r in range(3)] for c in range(3)]
    lines += [[board[i][i] for i in range(3)],
              [board[i][2 - i] for i in range(3)]]
    for line in lines:
        if line[0] and line[0] == line[1] == line[2]:
            return line[0]
    return "Draw" if len(moves) == 9 else "Pending"`,
      steps: [
        {
          title: "Replay all five moves",
          body:
            "Walk `moves` with the index `i`: even `i` plays `A`, odd `i` plays `B`. Five moves fill five squares: `A` on (0,0), (1,1), (2,2) and `B` on (2,0), (2,1).\n\nThe board is only a record - nothing has been checked yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "0,0": "active", "1,1": "active", "2,2": "active", "2,0": "active", "2,1": "active" },
              caption: "· = empty square",
            },
            {
              kind: "vars",
              items: [
                { name: "moves played", value: "5" },
                { name: "next", value: "B", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Collect the 8 winning lines",
          body:
            "There are exactly 8 lines that win: 3 rows, 3 columns and 2 diagonals. Building them all up front turns “did anyone win?” into a single loop.\n\nThe main diagonal already reads `A A A` - suspicious, but nothing is decided until the loop reaches it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "lines (8)",
              entries: [
                { key: "row 0", value: "A · ·" },
                { key: "row 1", value: "· A ·" },
                { key: "row 2", value: "B B A" },
                { key: "col 0", value: "A · B" },
                { key: "col 1", value: "· A B" },
                { key: "col 2", value: "· · A" },
                { key: "main diag", value: "A A A" },
                { key: "anti diag", value: "· A B" },
              ],
            },
          ],
        },
        {
          title: "Scan the rows: no three equal",
          body:
            "Row 0 is `A · ·` - one A, two empties. Row 1 is `· A ·` - same. Row 2 is `B B A` - the longest run is two Bs, because the third cell is A.\n\nNo row has 3 equal non-empty cells, so the loop moves on.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "0,0": "compare", "1,1": "compare", "2,0": "compare", "2,1": "compare" },
              caption: "every row is checked in turn",
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "A · · → 1 equal" },
                { name: "row 1", value: "· A · → 1 equal" },
                { name: "row 2", value: "B B A → 2 equal" },
                { name: "three in a row?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Scan the columns: no three equal",
          body:
            "Column 0 is `A · B`, column 1 is `· A B`, column 2 is `· · A`. Each one has at most one equal pair - no column wins either.\n\nThe same test - first cell non-empty, then all three equal - is applied unchanged.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "0,1": "visited", "1,1": "visited", "2,1": "visited", "0,2": "visited", "1,2": "visited", "2,2": "visited" },
              caption: "every column is checked in turn",
            },
            {
              kind: "vars",
              items: [
                { name: "col 0", value: "A · B → 1 equal" },
                { name: "col 1", value: "· A B → 1 equal" },
                { name: "col 2", value: "· · A → 1 equal" },
                { name: "three in a column?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Diagonals: the main one has three A",
          body:
            "Main diagonal (0,0), (1,1), (2,2) = `A A A`: three equal non-empty cells. Anti-diagonal (0,2), (1,1), (2,0) = `· A B` - not equal.\n\nThis is the first line to survive the test, and the count is right there: 3 out of 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found", "0,2": "compare", "2,0": "compare" },
              caption: "main diagonal highlighted, anti-diagonal checked",
            },
            {
              kind: "vars",
              items: [
                { name: "main diag", value: "A A A → 3 equal", state: "found" },
                { name: "anti diag", value: "· A B → 1 equal", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the line's player: A",
          body:
            "The condition holds, so `return line[0]` returns `A`. (If no line had matched, line 11 would decide: `Draw` when 9 squares are filled, otherwise `Pending`.)\n\nThe scan never looked at *who* moved when - only at the final board.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Draw or Pending?",
            text: "A full board with no winning line is a Draw; a board with empty squares and no winner is Pending. len(moves) == 9 is exactly “board full”, since every move fills a new square.",
          },
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: '"A"', sub: "main diagonal · 8 lines scanned once" },
          ],
        },
      ],
    },
    {
      id: "check-after-each-move",
      name: "Check after every move",
      tagline: "Only the lines through the newest mark can change - test them immediately and stop early.",
      time: "O(n) · n ≤ 9",
      space: "O(1)",
      pseudocode: [
        "board = 3x3 of empty",
        "for i, (r, c) in enumerate(moves):",
        '    p = "A" if i % 2 == 0 else "B"',
        "    board[r][c] = p",
        "    lines = [row r, column c]",
        "    if r == c: append main diagonal",
        "    if r + c == 2: append anti diagonal",
        "    if any line is all p:",
        "        return p",
        'return "Draw" if len(moves) == 9 else "Pending"',
      ],
      code: `def tictactoe(moves):
    board = [[""] * 3 for _ in range(3)]
    for i, (r, c) in enumerate(moves):
        p = "A" if i % 2 == 0 else "B"
        board[r][c] = p
        lines = [board[r], [board[j][c] for j in range(3)]]
        if r == c:
            lines.append([board[j][j] for j in range(3)])
        if r + c == 2:
            lines.append([board[j][2 - j] for j in range(3)])
        if any(all(cell == p for cell in line) for line in lines):
            return p
    return "Draw" if len(moves) == 9 else "Pending"`,
      steps: [
        {
          title: "Move 1: A at (0, 0)",
          body:
            "`p = \"A\"`, then the mark is placed. The lines that pass through (0,0) are row 0, column 0 and - since `0 == 0` - the main diagonal. Each reads `A · ·`: one A, not three.\n\n`any(...)` is False, so the game continues.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "lines through (0,0)",
              entries: [
                { key: "row 0", value: "A · ·" },
                { key: "col 0", value: "A · ·" },
                { key: "main diag", value: "A · ·" },
              ],
            },
            { kind: "vars", items: [{ name: "all A?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Move 2: B at (2, 0)",
          body:
            "`p = \"B\"`. Row 2, column 0 and the anti-diagonal pass through (2,0) because `2 + 0 == 2`. They read `B · ·`, `A · B` and `· · B` - no line is all B.\n\nNote column 0 mixes A and B: a line only wins for marks of one player.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "·", "·"],
                ["B", "·", "·"],
              ],
              states: { "2,0": "active" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "lines through (2,0)",
              entries: [
                { key: "row 2", value: "B · ·" },
                { key: "col 0", value: "A · B" },
                { key: "anti diag", value: "· · B" },
              ],
            },
            { kind: "vars", items: [{ name: "all B?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Move 3: A at (1, 1)",
          body:
            "Center square: row 1, column 1, both diagonals. Each line is `· A ·` or `A A ·` - the main diagonal now has two As, but still no complete line.\n\nChecking only these four lines is enough: any other line is untouched by this move.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "·", "·"],
              ],
              states: { "1,1": "active" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "lines through (1,1)",
              entries: [
                { key: "row 1", value: "· A ·" },
                { key: "col 1", value: "· A ·" },
                { key: "main diag", value: "A A ·" },
                { key: "anti diag", value: "· A ·" },
              ],
            },
            { kind: "vars", items: [{ name: "all A?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Move 4: B at (2, 1)",
          body:
            "Row 2 becomes `B B ·` - two Bs. Column 1 is `· A B`, mixed. Neither is complete, so the game stays alive.\n\nThis is the first time a line reaches a count of two for B.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "·"],
              ],
              states: { "2,1": "active" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "lines through (2,1)",
              entries: [
                { key: "row 2", value: "B B ·", state: "active" },
                { key: "col 1", value: "· A B" },
              ],
            },
            { kind: "vars", items: [{ name: "all B?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Move 5: A at (2, 2) · count the diagonal",
          body:
            "`p = \"A\"`. Row 2 is `B B A`, column 2 is `· · A`, and the main diagonal is `A A A`.\n\nCount the diagonal before deciding: it holds three marks and all of them are A.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "2,2": "active", "0,0": "compare", "1,1": "compare" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "lines through (2,2)",
              entries: [
                { key: "row 2", value: "B B A" },
                { key: "col 2", value: "· · A" },
                { key: "main diag", value: "A A A", state: "active" },
              ],
            },
            { kind: "calc", label: "A marks on the diagonal", left: "A", op: "×", right: "3", result: "A A A", verdict: "match", verdictText: "three in a line" },
          ],
        },
        {
          title: "All A → return A",
          body:
            "`all(cell == A ...)` is True for the diagonal, so `any(...)` is True and the function returns `p = A` - the game stops being examined, later moves would never be read.\n\nSame result as scanning at the end, but this version can quit the moment a line completes.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: '"A"', sub: "early exit on move 5" },
          ],
        },
      ],
    },
    {
      id: "row-col-diag-counters",
      name: "Count rows, columns, diagonals",
      tagline: "Keep one counter per line per player; a move bumps at most four counters and 3 means a win.",
      time: "O(n) · n ≤ 9",
      space: "O(1)",
      pseudocode: [
        "row = [[0] * 3 for _ in range(2)]    # per player",
        "col = [[0] * 3 for _ in range(2)]",
        "diag, anti = [0, 0], [0, 0]",
        "for i, (r, c) in enumerate(moves):",
        "    p = i % 2",
        "    row[p][r] += 1",
        "    col[p][c] += 1",
        "    diag[p] += r == c",
        "    anti[p] += r + c == 2",
        "    if 3 in (row[p][r], col[p][c], diag[p], anti[p]):",
        '        return "AB"[p]',
        'return "Draw" if len(moves) == 9 else "Pending"',
      ],
      code: `def tictactoe(moves):
    row = [[0] * 3 for _ in range(2)]
    col = [[0] * 3 for _ in range(2)]
    diag, anti = [0, 0], [0, 0]
    for i, (r, c) in enumerate(moves):
        p = i % 2
        row[p][r] += 1
        col[p][c] += 1
        diag[p] += r == c
        anti[p] += r + c == 2
        if 3 in (row[p][r], col[p][c], diag[p], anti[p]):
            return "AB"[p]
    return "Draw" if len(moves) == 9 else "Pending"`,
      steps: [
        {
          title: "Start with sixteen counters",
          body:
            "Each player owns 3 row counters, 3 column counters, 1 diagonal counter and 1 anti-diagonal counter: 8 per player. All start at 0.\n\n`p = i % 2` names the player of move `i`: 0 is A, 1 is B.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "counters",
              entries: [
                { key: "row A", value: "[0, 0, 0]" },
                { key: "col A", value: "[0, 0, 0]" },
                { key: "diag A", value: "0" },
                { key: "anti A", value: "0" },
                { key: "row B", value: "[0, 0, 0]" },
                { key: "col B", value: "[0, 0, 0]" },
                { key: "diag B", value: "0" },
                { key: "anti B", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Move 1: A at (0, 0)",
          body:
            "`p = 0` (A). The move bumps exactly the counters of its lines: `row[A][0]`, `col[A][0]`, and `diag[A]` because `0 == 0`. `anti[A]` stays 0 - (0,0) is not on the anti-diagonal (`0 + 0 != 2`).\n\nThe test tuple is `(1, 1, 1, 0)`: no 3 yet.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "active" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "counters",
              entries: [
                { key: "row A", value: "[1, 0, 0]", state: "new" },
                { key: "col A", value: "[1, 0, 0]", state: "new" },
                { key: "diag A", value: "1", state: "new" },
                { key: "anti A", value: "0" },
                { key: "row B", value: "[0, 0, 0]" },
                { key: "col B", value: "[0, 0, 0]" },
                { key: "diag B", value: "0" },
                { key: "anti B", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "tested", value: "(1, 1, 1, 0)" }, { name: "3 inside?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Move 2: B at (2, 0)",
          body:
            "`p = 1` (B): `row[B][2]`, `col[B][0]` and `anti[B]` (because `2 + 0 == 2`) each become 1. `diag[B]` stays 0.\n\nTested tuple `(1, 1, 0, 1)` - still no 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "·", "·"],
                ["B", "·", "·"],
              ],
              states: { "2,0": "active" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "counters",
              entries: [
                { key: "row A", value: "[1, 0, 0]" },
                { key: "col A", value: "[1, 0, 0]" },
                { key: "diag A", value: "1" },
                { key: "anti A", value: "0" },
                { key: "row B", value: "[0, 0, 1]", state: "new" },
                { key: "col B", value: "[1, 0, 0]", state: "new" },
                { key: "diag B", value: "0" },
                { key: "anti B", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "tested", value: "(1, 1, 0, 1)" }, { name: "3 inside?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Move 3: A at (1, 1)",
          body:
            "The center belongs to `row[A][1]`, `col[A][1]`, both diagonals. `diag[A]` becomes 2 and `anti[A]` becomes 1.\n\nTested tuple `(1, 1, 2, 1)` - the maximum is 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "·", "·"],
              ],
              states: { "1,1": "active" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "counters",
              entries: [
                { key: "row A", value: "[1, 1, 0]" },
                { key: "col A", value: "[1, 1, 0]" },
                { key: "diag A", value: "2", state: "new" },
                { key: "anti A", value: "1", state: "new" },
                { key: "row B", value: "[0, 0, 1]" },
                { key: "col B", value: "[1, 0, 0]" },
                { key: "diag B", value: "0" },
                { key: "anti B", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "tested", value: "(1, 1, 2, 1)" }, { name: "3 inside?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Move 4: B at (2, 1)",
          body:
            "`row[B][2]` becomes 2 - B is building row 2 - while `col[B][1]` becomes 1. (2,1) touches neither diagonal.\n\nTested tuple `(2, 1, 0, 1)` - close, but no 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "·"],
              ],
              states: { "2,1": "active" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "counters",
              entries: [
                { key: "row A", value: "[1, 1, 0]" },
                { key: "col A", value: "[1, 1, 0]" },
                { key: "diag A", value: "2" },
                { key: "anti A", value: "1" },
                { key: "row B", value: "[0, 0, 2]", state: "new" },
                { key: "col B", value: "[1, 1, 0]", state: "new" },
                { key: "diag B", value: "0" },
                { key: "anti B", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "tested", value: "(2, 1, 0, 1)" }, { name: "3 inside?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Move 5: A at (2, 2) · diag becomes 3",
          body:
            "`diag[A]` was 2, and (2,2) is on the main diagonal (`2 == 2`), so it increments by 1 - compute it first: `2 + 1 = 3`.\n\nThe full tuple is `(row[A][2], col[A][2], diag[A], anti[A]) = (1, 1, 3, 1)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "2,2": "active", "0,0": "compare", "1,1": "compare" },
              caption: "· = empty square",
            },
            {
              kind: "hash",
              label: "counters",
              entries: [
                { key: "row A", value: "[1, 1, 1]", state: "new" },
                { key: "col A", value: "[1, 1, 1]", state: "new" },
                { key: "diag A", value: "3", state: "found" },
                { key: "anti A", value: "1" },
                { key: "row B", value: "[0, 0, 2]" },
                { key: "col B", value: "[1, 1, 0]" },
                { key: "diag B", value: "0" },
                { key: "anti B", value: "1" },
              ],
            },
            { kind: "calc", label: "diag[A]", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Test 3 ∈ (1, 1, 3, 1) → yes",
          body:
            "The four counters of A's newest lines are `1, 1, 3, 1`. Checking membership is one comparison per counter - and `3` is in there, so the `if` succeeds.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              label: "the four counters",
              items: [
                { name: "row[A][2]", value: "1" },
                { name: "col[A][2]", value: "1" },
                { name: "diag[A]", value: "3", state: "found" },
                { name: "anti[A]", value: "1" },
                { name: "3 inside?", value: "yes", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return AB[0] = A",
          body:
            "`\"AB\"[p]` with `p = 0` is `\"A\"`. The counters proved that A owns a complete line - the board itself was never rescanned.\n\nEach move touches 4 counters, so the whole game is 4·n updates: O(1) with at most 9 moves.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["A", "·", "·"],
                ["·", "A", "·"],
                ["B", "B", "A"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: '"A"', sub: '"AB"[0] · diag counter reached 3' },
          ],
        },
      ],
    },
  ],
};
