import type { Lesson } from "../../lib/types";

const BOARD: (string | number)[][] = [
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", "p", ".", ".", ".", "."],
  [".", ".", ".", "R", ".", ".", ".", "p"],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", "p", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
];

export const availableCapturesForRook: Lesson = {
  question: 999,
  statement:
    "On an 8 x 8 chessboard there is exactly one white rook `'R'`, some white bishops `'B'`, black pawns `'p'` and empty squares `'.'`. The rook picks one of the four directions and slides until it leaves the board, captures a black pawn, or is blocked by a bishop. Return how many pawns the rook can capture.",
  example: {
    input:
      'board = ["........", "...p....", "...R...p", "........", "........", "...p....", "........", "........"]',
    output: "3",
    explanation:
      "From (2, 3): a pawn above at (1, 3), a pawn to the right at (2, 7), a pawn below at (5, 3). The left ray is empty.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "ray-walk",
      name: "Walk each ray",
      tagline: "From the rook, step one cell at a time in each direction until you see a piece.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "find (r, c) where board[r][c] == 'R'",
        "count = 0",
        "for dr, dc in [(0, 1), (1, 0), (0, -1), (-1, 0)]:",
        "    nr, nc = r + dr, c + dc",
        "    while 0 <= nr < 8 and 0 <= nc < 8:",
        "        if board[nr][nc] != '.':",
        "            if board[nr][nc] == 'p': count += 1",
        "            break          # pawn or bishop ends the ray",
        "        nr, nc = nr + dr, nc + dc",
        "return count",
      ],
      code: `def num_rook_captures(board):
    r, c = next((i, j) for i in range(8) for j in range(8)
                if board[i][j] == 'R')
    count = 0
    for dr, dc in [(0, 1), (1, 0), (0, -1), (-1, 0)]:
        nr, nc = r + dr, c + dc
        while 0 <= nr < 8 and 0 <= nc < 8:
            if board[nr][nc] != '.':
                if board[nr][nc] == 'p':
                    count += 1
                break
            nr, nc = nr + dr, nc + dc
    return count`,
      steps: [
        {
          title: "Find the rook",
          body:
            "The board has exactly one rook, so scan row by row until `board[i][j] == 'R'`. Here it sits at row 2, column 3.\n\nEverything starts from `(r, c) = (2, 3)` - the four rays are walked from this cell.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "found" },
              caption: "rows 0-7 top to bottom, columns 0-7 left to right",
            },
            { kind: "vars", items: [{ name: "r", value: "2" }, { name: "c", value: "3" }] },
          ],
        },
        {
          title: "Up: first cell is (1, 3)",
          body:
            "For the up direction `(dr, dc) = (-1, 0)`, so the first cell is `(2 + (-1), 3 + 0) = (1, 3)`. Compute the coordinates first - then look.\n\n`board[1][3]` holds `'p'`, so this ray is about to hit a pawn.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "1,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "dr, dc", value: "(-1, 0)" },
                { name: "nr, nc", value: "(1, 3)" },
                { name: "board[1][3]", value: "'p'", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pawn → count 0 + 1 = 1",
          body:
            "The cell is not `'.'`, and it is exactly `'p'` - a capturable pawn. `count` goes from 0 to 1.\n\nThen `break` ends this ray: a pawn stops the rook just like a bishop would, so nothing behind it is reachable.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "2,3": "muted", "1,3": "found" } },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "up ray: one pawn",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Right: slide to (2, 7)",
          body:
            "Now `(dr, dc) = (0, 1)`. Cells (2, 4), (2, 5) and (2, 6) are `'.'`, so the while loop keeps stepping `nr, nc = nr + dr, nc + dc`.\n\nThe first non-empty cell is (2, 7) - and it holds `'p'`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "2,4": "visited", "2,5": "visited", "2,6": "visited", "2,7": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "nr, nc", value: "(2, 7)" },
                { name: "board[2][7]", value: "'p'", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pawn → count 1 + 1 = 2",
          body:
            "Same rule as above: `'p'` at (2, 7) → capture. `count` becomes 2, then `break` ends the right ray.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "2,4": "visited", "2,5": "visited", "2,6": "visited", "2,7": "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "right ray: one more pawn",
            },
          ],
        },
        {
          title: "Down: slide to (5, 3)",
          body:
            "`(dr, dc) = (1, 0)`: (3, 3) and (4, 3) are empty, so the walk continues to (5, 3), which holds `'p'`.\n\nIf either empty cell had been a bishop, the ray would have stopped there and the pawn would never be reached.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "3,3": "visited", "4,3": "visited", "5,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "nr, nc", value: "(5, 3)" },
                { name: "board[5][3]", value: "'p'", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pawn → count 2 + 1 = 3",
          body: "Capture at (5, 3): `count` becomes 3 and the down ray breaks.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "3,3": "visited", "4,3": "visited", "5,3": "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "down ray: one more pawn",
            },
          ],
        },
        {
          title: "Left: empty to the edge",
          body:
            "`(dr, dc) = (0, -1)`: (2, 2), (2, 1) and (2, 0) are all `'.'`. After moving past (2, 0) the next cell is (2, -1) - outside the board.\n\nThe `while` condition `0 <= nc < 8` fails, so this ray ends without a capture. `count` stays 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "2,2": "visited", "2,1": "visited", "2,0": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "nc", value: "0 → -1" },
                { name: "inside board", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "All rays done → 3",
          body: "Up, right and down each captured one pawn; left captured none. Return `count = 3`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "active", "1,3": "found", "2,7": "found", "5,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "three pawns on the rook's lines" },
          ],
        },
      ],
    },
    {
      id: "row-column-slices",
      name: "Row and column slices",
      tagline: "Cut the board into four lists, nearest cell first, and keep the first piece of each.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "find (r, c) where board[r][c] == 'R'",
        "left  = row left of the rook, reversed     # nearest cell first",
        "right = row right of the rook",
        "up    = column above the rook, bottom-up",
        "down  = column below the rook, top-down",
        "first_piece(cells):",
        "    for cell in cells:",
        "        if cell != '.': return cell",
        "    return '.'",
        "return number of rays whose first piece is 'p'",
      ],
      code: `def num_rook_captures(board):
    r, c = next((i, j) for i in range(8) for j in range(8)
                if board[i][j] == 'R')

    def first_piece(cells):
        for cell in cells:
            if cell != '.':
                return cell
        return '.'

    left  = board[r][:c][::-1]                     # nearest cell first
    right = board[r][c + 1:]
    up    = [board[i][c] for i in range(r - 1, -1, -1)]
    down  = [board[i][c] for i in range(r + 1, 8)]
    return sum(first_piece(ray) == 'p' for ray in (left, right, up, down))`,
      steps: [
        {
          title: "Rook at (2, 3)",
          body:
            "Instead of stepping cell by cell, cut the board into four rays as lists, nearest cell first: the row before the rook (reversed), the row after it, the column above (bottom-up) and the column below (top-down).\n\nThen each ray answers one question: what is the first piece in it?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "found" },
              caption: "the four rays start at the rook",
            },
            { kind: "vars", items: [{ name: "r", value: "2" }, { name: "c", value: "3" }] },
          ],
        },
        {
          title: "Left ray: ['.', '.', '.']",
          body:
            "`board[2][:3]` takes columns 0, 1, 2 of row 2. The rook is at column 3, so reversing (`[::-1]`) puts the **nearest** cell at index 0: (2, 2) first, then (2, 1), then (2, 0).\n\nAll three cells are empty.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "2,2": "compare", "2,1": "compare", "2,0": "compare" },
            },
            {
              kind: "array",
              label: "left (nearest first)",
              chars: true,
              values: [".", ".", "."],
              indexLabels: [2, 1, 0],
              caption: "index label = board column",
            },
          ],
        },
        {
          title: "Left scan: no piece → '.'",
          body:
            "`first_piece` walks the list: every cell is `'.'`, so the loop finishes and returns the fallback `'.'` (line 9).\n\n`'.' == 'p'` is false - the left ray adds nothing.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "left (nearest first)",
              chars: true,
              values: [".", ".", "."],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "first_piece", value: "'.'" },
                { name: "captures", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Right ray: ['.', '.', '.', 'p']",
          body:
            "`board[2][4:]` - columns 4 to 7 of row 2, already nearest first. The pawn shows up at the far end.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "2,4": "compare", "2,5": "compare", "2,6": "compare", "2,7": "active" },
            },
            {
              kind: "array",
              label: "right (nearest first)",
              chars: true,
              values: [".", ".", ".", "p"],
              indexLabels: [4, 5, 6, 7],
            },
          ],
        },
        {
          title: "Right ray gives 'p' → 1",
          body:
            "`first_piece` checks (2, 4), (2, 5), (2, 6) - all dots - then hits `'p'` at (2, 7) and returns it immediately.\n\nThe first piece is a pawn, so this ray counts: `captures = 1`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "right (nearest first)",
              chars: true,
              values: [".", ".", ".", "p"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "first_piece", value: "'p'", state: "found" },
                { name: "captures", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Up ray: ['p', '.']",
          body:
            "`[board[i][3] for i in range(1, -1, -1)]` visits rows 1 then 0 in column 3. The first entry is the pawn at (1, 3); the empty (0, 3) comes after it.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "1,3": "active", "0,3": "compare" },
            },
            {
              kind: "array",
              label: "up (nearest first)",
              chars: true,
              values: ["p", "."],
              indexLabels: [1, 0],
            },
          ],
        },
        {
          title: "Up ray gives 'p' → 2",
          body:
            "The very first cell is a pawn, so `first_piece` returns at once - the dot behind it is never even looked at. `captures = 2`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "up (nearest first)",
              chars: true,
              values: ["p", "."],
              states: { 0: "found", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "first_piece", value: "'p'", state: "found" },
                { name: "captures", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Down ray: ['.', 'p', '.', '.']",
          body:
            "`[board[i][3] for i in range(4, 8)]` - rows 4 to 7 in column 3, nearest first. One empty cell, then the pawn at (5, 3).",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "muted", "4,3": "compare", "5,3": "active", "6,3": "compare", "7,3": "compare" },
            },
            {
              kind: "array",
              label: "down (nearest first)",
              chars: true,
              values: [".", "p", ".", "."],
              indexLabels: [4, 5, 6, 7],
            },
          ],
        },
        {
          title: "Down ray gives 'p' → 3",
          body: "Skip the empty (4, 3), return the pawn at (5, 3). `captures = 3`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "down (nearest first)",
              chars: true,
              values: [".", "p", ".", "."],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "first_piece", value: "'p'", state: "found" },
                { name: "captures", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sum the rays → 3",
          body:
            "`first_piece` gave `['.', 'p', 'p', 'p']` - three of them are `'p'`, so `sum(...) = 3`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "first piece of each ray",
              chars: true,
              values: [".", "p", "p", "p"],
              indexLabels: ["left", "right", "up", "down"],
            },
            {
              kind: "calc",
              left: "0 + 1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "three capturable pawns",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(1) time · O(1) space on a fixed 8 x 8 board" },
          ],
        },
      ],
    },
    {
      id: "pawn-line-of-sight",
      name: "Check each pawn",
      tagline: "Flip it around: a pawn counts when it shares the rook's line and nothing sits between them.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "find (r, c) where board[r][c] == 'R'",
        "count = 0",
        "for every cell (i, j) that holds a pawn:",
        "    if i != r and j != c: skip       # not in the rook's row or column",
        "    between = cells strictly between the rook and the pawn",
        "    if all of them are '.':",
        "        count += 1",
        "return count",
      ],
      code: `def num_rook_captures(board):
    r, c = next((i, j) for i in range(8) for j in range(8)
                if board[i][j] == 'R')
    count = 0
    for i in range(8):
        for j in range(8):
            if board[i][j] != 'p' or (i != r and j != c):
                continue
            if i == r:
                lo, hi = sorted((j, c))
                between = board[r][lo + 1:hi]
            else:
                lo, hi = sorted((i, r))
                between = [board[k][c] for k in range(lo + 1, hi)]
            if all(cell == '.' for cell in between):
                count += 1
    return count`,
      steps: [
        {
          title: "Think pawn-first from (2, 3)",
          body:
            "Flip the question: instead of shooting rays from the rook, visit every pawn and ask *can the rook see it?*\n\nA pawn counts only if it shares the rook's row or column **and** nothing sits between them. First locate the rook: `(r, c) = (2, 3)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "found" },
              caption: "three pawns: (1, 3), (2, 7), (5, 3)",
            },
            { kind: "vars", items: [{ name: "r", value: "2" }, { name: "c", value: "3" }] },
          ],
        },
        {
          title: "Pawn (1, 3): same column",
          body:
            "The first pawn is at row 1, column 3 - column 3 is the rook's column, so it is on a line. Now collect the cells **strictly between** rows 1 and 2: `range(2, 2)` is empty.\n\nAdjacent squares have nothing in between.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "2,3": "active", "1,3": "compare" } },
            {
              kind: "vars",
              items: [
                { name: "lo, hi", value: "1, 2" },
                { name: "between", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Nothing blocks → count = 1",
          body:
            "`all(cell == '.' for cell in [])` is `True` - an empty list has no counter-example (vacuous truth). So this pawn is visible: `count` becomes 1.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "2,3": "active", "1,3": "found" } },
            { kind: "vars", items: [{ name: "all(...)", value: "True", state: "found" }] },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "first visible pawn",
            },
          ],
        },
        {
          title: "Pawn (2, 7): same row",
          body: "Row 2 is the rook's row. Between columns 3 and 7 lie columns 4, 5, 6: `board[2][4:7]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "active", "2,4": "compare", "2,5": "compare", "2,6": "compare", "2,7": "compare" },
            },
            {
              kind: "array",
              label: "between",
              chars: true,
              values: [".", ".", "."],
              indexLabels: [4, 5, 6],
            },
          ],
        },
        {
          title: "All dots → count = 2",
          body: "Every cell between is `'.'`, so nothing blocks this pawn either: `count` becomes 2.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "active", "2,4": "visited", "2,5": "visited", "2,6": "visited", "2,7": "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "second visible pawn",
            },
          ],
        },
        {
          title: "Pawn (5, 3): same column",
          body: "Between rows 2 and 5 are rows 3 and 4 - both empty.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "active", "3,3": "compare", "4,3": "compare", "5,3": "compare" },
            },
            {
              kind: "array",
              label: "between",
              chars: true,
              values: [".", "."],
              indexLabels: [3, 4],
            },
          ],
        },
        {
          title: "All dots → count = 3",
          body: "Clear line again: `count` becomes 3. No other pawn exists, so the double loop ends.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "2,3": "active", "5,3": "found" } },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "third visible pawn",
            },
          ],
        },
        {
          title: "Return count = 3",
          body:
            "One pawn per direction was visible, exactly as the ray walk found. The difference: this version decides visibility per pawn, so a bishop anywhere in `between` would simply make `all(...)` false.\n\nStill O(1) - the board is always 8 x 8.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,3": "active", "1,3": "found", "2,7": "found", "5,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "same answer, pawn-first reasoning" },
          ],
        },
      ],
    },
  ],
};
